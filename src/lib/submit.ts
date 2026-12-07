import { BUSINESS, FORM_ENDPOINT } from "@/config";
import { trackFormConversion } from "@/lib/track";

export type FormValues = Record<string, string | string[]>;

export function formToObject(form: HTMLFormElement): FormValues {
  const fd = new FormData(form);
  const out: FormValues = {};
  for (const key of new Set(fd.keys())) {
    const all = fd.getAll(key).map(String);
    out[key] = all.length > 1 ? all : all[0];
  }
  return out;
}

/** Returns true when the form was accepted. */
export async function submitLead(formName: string, data: FormValues): Promise<boolean> {
  // Spam protection: bots fill the hidden field. Pretend it worked, send nothing.
  if (data.website_url) return true;
  const { website_url: _ignored, ...clean } = data;
  void _ignored;

  const payload = {
    ...clean,
    form_name: formName,
    _subject: `New "${formName}" from the ${BUSINESS.name} website`,
    _captcha: "false",
    _template: "table",
  };

  if (!FORM_ENDPOINT) {
    // Never claim success when nothing can be delivered: the visitor sees the "call us" message instead.
    console.warn("[Montgomery Senior Daycare] FORM_ENDPOINT is empty in src/config.ts, so this form was NOT sent.");
    return false;
  }

  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    if (!res.ok) return false;
    trackFormConversion(formName);
    return true;
  } catch {
    return false;
  }
}
