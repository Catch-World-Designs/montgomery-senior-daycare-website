/**
 * Interest form delivery.
 *
 * PRODUCTION: set VITE_INTEREST_FORM_ENDPOINT at build time to a secure HTTPS
 * endpoint (your own API, a serverless function, or a form-to-email service).
 * The endpoint receives a JSON POST and must return a 2xx response. Only then
 * does the form show the "we have received your information" confirmation.
 *
 * WITHOUT AN ENDPOINT (preview/demo): submissions are placed in a local browser
 * outbox so nothing is falsely reported as delivered. The visitor is told that
 * online delivery is not connected and is given the phone number to call.
 * See README.md for the launch checklist.
 */

export type InterestPayload = {
  fullName: string;
  phone: string;
  bestTimeToCall: string;
  preferredTime: string;
  thisIsFor: string;
  interestedIn: string[];
  hoursNeeded: string[];
  pointsOfInterest: string[];
  message: string;
  submittedAt: string;
  source: string;
};

export type SubmissionResult =
  | { status: "delivered"; reference: string }
  | { status: "stored-locally"; reference: string }
  | { status: "failed"; message: string };

const OUTBOX_KEY = "msdc_interest_outbox_v1";
const DEDUPE_KEY = "msdc_last_interest_v1";
const DEDUPE_WINDOW_MS = 10 * 60 * 1000;

export function isDeliveryConnected(): boolean {
  return Boolean(import.meta.env.VITE_INTEREST_FORM_ENDPOINT?.trim());
}

function makeReference(): string {
  const now = new Date();
  const random = Math.random().toString(36).slice(2, 7).toUpperCase();
  return `MSDC-${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(
    now.getDate()
  ).padStart(2, "0")}-${random}`;
}

function fingerprint(payload: InterestPayload): string {
  return JSON.stringify({
    fullName: payload.fullName.trim().toLowerCase(),
    phone: payload.phone.replace(/\D/g, ""),
    interestedIn: payload.interestedIn,
    hoursNeeded: payload.hoursNeeded,
    pointsOfInterest: payload.pointsOfInterest,
    message: payload.message.trim().toLowerCase(),
  });
}

export function isRecentDuplicate(payload: InterestPayload): boolean {
  try {
    const raw = sessionStorage.getItem(DEDUPE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw) as { hash: string; time: number };
    return (
      saved.hash === fingerprint(payload) && Date.now() - saved.time < DEDUPE_WINDOW_MS
    );
  } catch {
    return false;
  }
}

export function rememberSubmission(payload: InterestPayload): void {
  try {
    sessionStorage.setItem(
      DEDUPE_KEY,
      JSON.stringify({ hash: fingerprint(payload), time: Date.now() })
    );
  } catch {
    /* Storage may be unavailable in private browsing; ignore. */
  }
}

function storeLocally(payload: InterestPayload, reference: string): boolean {
  try {
    const raw = localStorage.getItem(OUTBOX_KEY);
    const list: unknown = raw ? JSON.parse(raw) : [];
    const entries = Array.isArray(list) ? list : [];
    entries.push({ reference, ...payload });
    localStorage.setItem(OUTBOX_KEY, JSON.stringify(entries.slice(-50)));
    return true;
  } catch {
    return false;
  }
}

export async function submitInterest(
  payload: InterestPayload
): Promise<SubmissionResult> {
  const endpoint = import.meta.env.VITE_INTEREST_FORM_ENDPOINT?.trim();
  const reference = makeReference();

  if (!endpoint) {
    const saved = storeLocally(payload, reference);
    return saved
      ? { status: "stored-locally", reference }
      : {
          status: "failed",
          message:
            "We could not save your information on this device. Please call us at (505) 235-3135 so we can help you.",
        };
  }

  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({ reference, ...payload }),
      signal: controller.signal,
    });

    if (!response.ok) {
      throw new Error(`The form service returned status ${response.status}.`);
    }

    // Some form services answer with HTTP 200 but {"success":"false"}.
    const text = await response.text();
    if (text) {
      try {
        const body = JSON.parse(text) as { success?: unknown; message?: string };
        if (body.success === false || body.success === "false") {
          throw new Error(body.message || "The form service did not accept the submission.");
        }
      } catch (error) {
        if (error instanceof SyntaxError) {
          // A plain text/HTML 2xx response is a valid successful delivery.
        } else {
          throw error;
        }
      }
    }

    rememberSubmission(payload);
    return { status: "delivered", reference };
  } catch (error) {
    const reason =
      error instanceof DOMException && error.name === "AbortError"
        ? "The request timed out."
        : error instanceof Error
          ? error.message
          : "An unknown error occurred.";
    return {
      status: "failed",
      message: `Your information was not sent because ${reason} Please try again or call us at (505) 235-3135.`,
    };
  } finally {
    window.clearTimeout(timeout);
  }
}
