import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, MessageSquare, Phone, ShieldCheck } from "lucide-react";
import {
  isDeliveryConnected,
  isRecentDuplicate,
  rememberSubmission,
  submitInterest,
  type InterestPayload,
} from "../lib/interestSubmission";

const INTEREST_OPTIONS = [
  "Enrolling",
  "Scheduling a Tour",
  "Open House (December 15 – January 1)",
];
const HOUR_OPTIONS = ["4 Hours", "8 Hours", "12 Hours"];
const POINT_OPTIONS = [
  "Social Activities",
  "Music & Cultural Arts",
  "Nutritious Meals & Snacks",
  "Spa Days",
  "Flexible Daytime Options",
  "Personal Care Support",
  "Transportation To & From",
  "Companionship",
  "Care Coordination",
  "Safe & Comfortable Environment",
];

type FormState = {
  fullName: string;
  phone: string;
  bestTime: string;
  preferredTime: string;
  thisIsFor: string;
  interestedIn: string[];
  hoursNeeded: string[];
  pointsOfInterest: string[];
  message: string;
  website: string;
};

const EMPTY_FORM: FormState = {
  fullName: "",
  phone: "",
  bestTime: "",
  preferredTime: "",
  thisIsFor: "Myself",
  interestedIn: [],
  hoursNeeded: [],
  pointsOfInterest: [],
  message: "",
  website: "",
};

function slug(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function buildTextMessage(payload: InterestPayload, reference: string): string {
  return [
    "Montgomery Senior Day Care interest form",
    `Reference: ${reference}`,
    `Name: ${payload.fullName}`,
    `Phone: ${payload.phone}`,
    `Best time to call: ${payload.bestTimeToCall}`,
    `This is for: ${payload.thisIsFor}`,
    `Interested in: ${payload.interestedIn.join(", ") || "Not specified"}`,
    `Hours needed: ${payload.hoursNeeded.join(", ") || "Not specified"}`,
    `Points of interest: ${payload.pointsOfInterest.join(", ") || "Not specified"}`,
    `Message: ${payload.message || "None"}`,
  ].join("\n");
}

function CheckOption({
  group,
  label,
  checked,
  onChange,
}: {
  group: string;
  label: string;
  checked: boolean;
  onChange: (label: string, checked: boolean) => void;
}) {
  const id = `${group}-${slug(label)}`;
  return (
    <label className="choice" htmlFor={id}>
      <input
        id={id}
        className="check-input"
        type="checkbox"
        name={group}
        value={label}
        checked={checked}
        onChange={(event) => onChange(label, event.target.checked)}
      />
      <span>{label}</span>
    </label>
  );
}

export default function InterestForm({
  onOpenPrivacy,
}: {
  onOpenPrivacy: () => void;
}) {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [sendError, setSendError] = useState("");
  const [outcome, setOutcome] = useState<"delivered" | "stored-locally" | null>(null);
  const [reference, setReference] = useState("");
  const [textMessage, setTextMessage] = useState("");
  const loadedAt = useRef(Date.now());
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);

  const deliveryConnected = isDeliveryConnected();

  const update = (key: keyof FormState, value: string) =>
    setForm((previous) => ({ ...previous, [key]: value }));

  const toggleList = (
    key: "interestedIn" | "hoursNeeded" | "pointsOfInterest",
    label: string,
    checked: boolean
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: checked
        ? [...previous[key], label]
        : previous[key].filter((item) => item !== label),
    }));
  };

  const buildPayload = (): InterestPayload => ({
    fullName: form.fullName.trim(),
    phone: form.phone.trim(),
    bestTimeToCall:
      form.bestTime === "Preferred time"
        ? `Preferred time: ${form.preferredTime.trim() || "not specified"}`
        : form.bestTime || "Not specified",
    preferredTime: form.preferredTime.trim(),
    thisIsFor: form.thisIsFor,
    interestedIn: form.interestedIn,
    hoursNeeded: form.hoursNeeded,
    pointsOfInterest: form.pointsOfInterest,
    message: form.message.trim(),
    submittedAt: new Date().toISOString(),
    source: "Montgomery Senior Day Care website interest form",
  });

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 10) {
      nextErrors.phone = "Please enter a phone number with at least 10 digits.";
    }
    setErrors(nextErrors);
    setSendError("");

    if (Object.keys(nextErrors).length > 0) {
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    // Spam protection: hidden honeypot and a short minimum reading/fill time.
    if (form.website.trim()) {
      setSendError("We could not process this submission. Please call us at (505) 235-3135.");
      return;
    }
    if (Date.now() - loadedAt.current < 2500) {
      setSendError("Please take a moment to review your information, then submit again.");
      return;
    }

    const payload = buildPayload();
    if (isRecentDuplicate(payload)) {
      setSendError(
        "It looks like you just sent this same request. Please call us at (505) 235-3135 if you need to add anything."
      );
      return;
    }

    setSubmitting(true);
    const result = await submitInterest(payload);
    setSubmitting(false);

    if (result.status === "failed") {
      setSendError(result.message);
      window.setTimeout(() => errorSummaryRef.current?.focus(), 0);
      return;
    }

    rememberSubmission(payload);
    setReference(result.reference);
    setTextMessage(buildTextMessage(payload, result.reference));
    setOutcome(result.status);
    window.setTimeout(() => resultRef.current?.focus(), 0);
  };

  const startAnother = () => {
    setForm(EMPTY_FORM);
    setErrors({});
    setSendError("");
    setOutcome(null);
    setReference("");
    setTextMessage("");
    loadedAt.current = Date.now();
  };

  return (
    <section id="interest" className="section-white py-16 sm:py-20" aria-labelledby="interest-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="text-soft mb-3 text-[1rem] font-extrabold tracking-[0.14em] uppercase">
            Interest Form
          </p>
          <h2 id="interest-heading" className="text-[2.1rem] font-bold sm:text-[2.7rem]">
            Tell Us What Interests You!
          </h2>
          <p className="text-soft mx-auto mt-4 max-w-2xl text-[1.12rem]">
            Fill out this short form to let us know what you&apos;re looking for. Our team will
            get in touch with you to discuss the available options.
          </p>
        </div>

        <div className="panel mx-auto max-w-4xl rounded-3xl p-5 sm:p-8 lg:p-10">
          {outcome ? (
            <div role="status" aria-live="polite" className="py-6 text-center">
              {outcome === "delivered" ? (
                <>
                  <CheckCircle2
                    aria-hidden="true"
                    size={64}
                    className="mx-auto mb-4"
                    style={{ color: "var(--success-ink)" }}
                  />
                  <h3
                    ref={resultRef}
                    tabIndex={-1}
                    className="text-[1.8rem] font-bold sm:text-[2.1rem]"
                  >
                    Thank you for your interest!
                  </h3>
                  <p className="text-soft mx-auto mt-4 max-w-2xl text-[1.18rem]">
                    Thank you for your interest in Montgomery Senior Day Care! We have received
                    your information and will be in touch with you soon.
                  </p>
                  <p className="text-soft mt-3 text-[1rem]">Reference: {reference}</p>
                </>
              ) : (
                <>
                  <AlertCircle
                    aria-hidden="true"
                    size={64}
                    className="mx-auto mb-4"
                    style={{ color: "var(--warning-ink)" }}
                  />
                  <h3
                    ref={resultRef}
                    tabIndex={-1}
                    className="text-[1.8rem] font-bold sm:text-[2.1rem]"
                  >
                    Your details are saved on this device
                  </h3>
                  <p className="text-soft mx-auto mt-4 max-w-2xl text-[1.18rem]">
                    Online delivery for this website is not connected yet, so your information
                    has <strong>not</strong> been sent to our team. To complete your request now,
                    please call us. Your saved reference is {reference}.
                  </p>
                  <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
                    <a className="btn btn-primary" href="tel:+15052353135">
                      <Phone aria-hidden="true" size={22} /> Call (505) 235-3135
                    </a>
                    <a
                      className="btn btn-outline"
                      href={`sms:+15052353135?&body=${encodeURIComponent(textMessage)}`}
                    >
                      <MessageSquare aria-hidden="true" size={22} /> Send Details by Text
                    </a>
                  </div>
                  <p className="text-soft mx-auto mt-4 max-w-xl text-[1.05rem]">
                    The text button opens your messaging app with your details filled in. Your
                    request is sent once you press Send in that app.
                  </p>
                </>
              )}
              <div className="mt-8">
                <button type="button" className="btn btn-outline" onClick={startAnother}>
                  Fill out another form
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              {(Object.keys(errors).length > 0 || sendError) && (
                <div
                  ref={errorSummaryRef}
                  tabIndex={-1}
                  role="alert"
                  className="error-box form-error mb-7 rounded-2xl p-4 text-[1.08rem]"
                >
                  <p className="flex items-start gap-2 font-extrabold">
                    <AlertCircle aria-hidden="true" size={24} className="mt-1 shrink-0" />
                    <span>
                      {Object.keys(errors).length > 0
                        ? "Please check the highlighted fields before submitting."
                        : sendError}
                    </span>
                  </p>
                  {Object.keys(errors).length > 0 && (
                    <ul className="mt-2 list-disc pl-9 font-semibold">
                      {Object.entries(errors).map(([key, message]) => (
                        <li key={key}>
                          <a href={`#field-${key}`} className="underline">
                            {message}
                          </a>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )}

              <fieldset className="mb-9 border-0 p-0">
                <legend className="mb-4 border-b-2 border-line w-full pb-2 text-[1.45rem] font-bold">
                  Your Information
                </legend>
                <div className="grid gap-5 md:grid-cols-2">
                  <div>
                    <label htmlFor="field-fullName" className="mb-2 block font-extrabold">
                      Full Name <span aria-hidden="true" className="required-mark">*</span>
                      <span className="sr-only"> (required)</span>
                    </label>
                    <input
                      id="field-fullName"
                      className="field-input"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.fullName}
                      onChange={(event) => update("fullName", event.target.value)}
                      aria-required="true"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? "error-fullName" : undefined}
                    />
                    {errors.fullName && (
                      <p id="error-fullName" className="form-error mt-2 text-[1rem]">
                        {errors.fullName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="field-phone" className="mb-2 block font-extrabold">
                      Phone Number <span aria-hidden="true" className="required-mark">*</span>
                      <span className="sr-only"> (required)</span>
                    </label>
                    <input
                      id="field-phone"
                      className="field-input"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      placeholder="(505) 555-1234"
                      required
                      value={form.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      aria-required="true"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "error-phone" : undefined}
                    />
                    {errors.phone && (
                      <p id="error-phone" className="form-error mt-2 text-[1rem]">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="best-time" className="mb-2 block font-extrabold">
                      Best Time to Call <span className="text-soft font-semibold">(optional)</span>
                    </label>
                    <select
                      id="best-time"
                      className="field-input"
                      value={form.bestTime}
                      onChange={(event) => update("bestTime", event.target.value)}
                    >
                      <option value="">Please choose a time</option>
                      <option value="Morning">Morning</option>
                      <option value="Afternoon">Afternoon</option>
                      <option value="Evening">Evening</option>
                      <option value="Preferred time">Preferred time (write below)</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="preferred-time" className="mb-2 block font-extrabold">
                      Preferred Time Details <span className="text-soft font-semibold">(optional)</span>
                    </label>
                    <input
                      id="preferred-time"
                      className="field-input"
                      type="text"
                      placeholder="For example: weekdays after 10:00 AM"
                      value={form.preferredTime}
                      onChange={(event) => update("preferredTime", event.target.value)}
                    />
                  </div>
                </div>

                <fieldset className="mt-6 border-0 p-0">
                  <legend className="mb-3 text-[1.15rem] font-extrabold">This Is For:</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {["Myself", "A Family Member"].map((option) => (
                      <label className="choice" htmlFor={`for-${slug(option)}`} key={option}>
                        <input
                          id={`for-${slug(option)}`}
                          className="radio-input"
                          type="radio"
                          name="thisIsFor"
                          value={option}
                          checked={form.thisIsFor === option}
                          onChange={() => update("thisIsFor", option)}
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              </fieldset>

              <fieldset className="mb-9 border-0 p-0">
                <legend className="mb-4 w-full border-b-2 border-line pb-2 text-[1.45rem] font-bold">
                  I Am Interested In
                </legend>
                <p className="text-soft mb-3 text-[1rem]">Check all that apply.</p>
                <div className="grid gap-3 md:grid-cols-3">
                  {INTEREST_OPTIONS.map((option) => (
                    <CheckOption
                      key={option}
                      group="interestedIn"
                      label={option}
                      checked={form.interestedIn.includes(option)}
                      onChange={(label, checked) => toggleList("interestedIn", label, checked)}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="mb-9 border-0 p-0">
                <legend className="mb-4 w-full border-b-2 border-line pb-2 text-[1.45rem] font-bold">
                  Hours I Need
                </legend>
                <p className="text-soft mb-3 text-[1rem]">Check all that apply.</p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {HOUR_OPTIONS.map((option) => (
                    <CheckOption
                      key={option}
                      group="hoursNeeded"
                      label={option}
                      checked={form.hoursNeeded.includes(option)}
                      onChange={(label, checked) => toggleList("hoursNeeded", label, checked)}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="mb-9 border-0 p-0">
                <legend className="mb-4 w-full border-b-2 border-line pb-2 text-[1.45rem] font-bold">
                  Points of Interest – Check All You Like
                </legend>
                <div className="grid gap-3 md:grid-cols-2">
                  {POINT_OPTIONS.map((option) => (
                    <CheckOption
                      key={option}
                      group="pointsOfInterest"
                      label={option}
                      checked={form.pointsOfInterest.includes(option)}
                      onChange={(label, checked) => toggleList("pointsOfInterest", label, checked)}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="mb-8 border-0 p-0">
                <legend className="mb-4 w-full border-b-2 border-line pb-2 text-[1.45rem] font-bold">
                  Anything Else You Would Like Us to Know?
                </legend>
                <label htmlFor="message" className="mb-2 block font-extrabold">
                  Your Message <span className="text-soft font-semibold">(optional)</span>
                </label>
                <textarea
                  id="message"
                  className="field-input"
                  maxLength={1500}
                  placeholder="Tell us about your needs, questions, or anything else you would like our team to know."
                  value={form.message}
                  onChange={(event) => update("message", event.target.value)}
                />
              </fieldset>

              {/* Honeypot: hidden from people and assistive technology. */}
              <div aria-hidden="true" style={{ position: "absolute", left: "-9999px" }}>
                <label htmlFor="website">Leave this field empty</label>
                <input
                  id="website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(event) => update("website", event.target.value)}
                />
              </div>

              <button
                type="submit"
                className="btn btn-gold w-full !min-h-[70px] !text-[1.25rem]"
                disabled={submitting}
              >
                {submitting ? "SENDING YOUR INFORMATION…" : "SUBMIT MY INTEREST"}
              </button>
              <p className="text-soft mt-4 flex items-start justify-center gap-2 text-center text-[1rem]">
                <ShieldCheck aria-hidden="true" size={22} className="mt-1 shrink-0" />
                <span>
                  We use this information only to respond to your request. Read our{" "}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="underline font-extrabold"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
              </p>
            </form>
          )}

          {!deliveryConnected && import.meta.env.DEV && (
            <details className="text-soft mt-8 rounded-xl border-2 border-line p-4 text-[0.98rem]">
              <summary className="cursor-pointer font-extrabold text-ink">
                Website setup note (for the site owner)
              </summary>
              <p className="mt-3">
                Online form delivery is not connected in this build. Before launch, set the
                environment variable <code>VITE_INTEREST_FORM_ENDPOINT</code> to a secure HTTPS
                form endpoint (a serverless function, database API, or business email service),
                then rebuild. The form sends a JSON POST and only shows the confirmation message
                after the endpoint returns a successful response. Until then, submissions are
                stored in this browser&apos;s local outbox and visitors are asked to call
                (505) 235-3135. See README.md for details.
              </p>
            </details>
          )}
        </div>
      </div>
    </section>
  );
}
