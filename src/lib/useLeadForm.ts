import { useEffect, useRef, useState, type FormEvent } from "react";
import { formToObject, submitLead, type FormValues } from "@/lib/submit";

export type Errors = Record<string, string>;
export type Status = "idle" | "sending" | "success" | "failed";

export function useLeadForm(formName: string, validate: (v: FormValues) => Errors) {
  const formRef = useRef<HTMLFormElement>(null);
  const summaryRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [attempt, setAttempt] = useState(0);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const values = formToObject(e.currentTarget);
    const errs = validate(values);
    setErrors(errs);
    setAttempt((a) => a + 1);
    if (Object.keys(errs).length > 0) return;
    setStatus("sending");
    const ok = await submitLead(formName, values);
    setStatus(ok ? "success" : "failed");
  };

  // Move focus to the error list (or the result message) so keyboard and screen reader users notice it.
  useEffect(() => {
    if (attempt > 0 && Object.keys(errors).length > 0) summaryRef.current?.focus();
  }, [attempt, errors]);
  useEffect(() => {
    if (status === "success" || status === "failed") resultRef.current?.focus();
  }, [status]);

  /** Show a list of problems found outside of a normal submit (for example on "Next"). */
  const showErrors = (errs: Errors) => {
    setErrors(errs);
    setAttempt((a) => a + 1);
  };

  const focusField = (name: string) => {
    const el = formRef.current?.querySelector<HTMLElement>(`[name="${name}"]`);
    el?.focus();
    el?.scrollIntoView({ block: "center" });
  };

  return { formRef, summaryRef, resultRef, errors, status, onSubmit, focusField, setStatus, showErrors };
}

// ---------- Simple validators ----------
export const isPhone = (v: string) => v.replace(/\D/g, "").length >= 10;
export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
export const str = (v: string | string[] | undefined) => (Array.isArray(v) ? v.join(", ") : (v ?? "")).trim();
