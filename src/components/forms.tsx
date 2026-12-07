import { useId, type ReactNode, type RefObject } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { BUSINESS } from "@/config";
import type { Errors, Status } from "@/lib/useLeadForm";

/* ---------- Error text (icon + words, never color alone) ---------- */
export function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="error-text">
      <Icon name="alert" className="mt-1 h-5 w-5" />
      <span>
        <span className="sr-only">Error: </span>
        {message}
      </span>
    </p>
  );
}

type FieldProps = {
  name: string;
  label: string;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
};

function LabelText({ label, required, optional }: Pick<FieldProps, "label" | "required" | "optional">) {
  return (
    <>
      {label}
      {required && <span className="font-normal text-muted"> (required)</span>}
      {optional && <span className="font-normal text-muted"> (optional)</span>}
    </>
  );
}

function describedBy(id: string, hint?: string, error?: string) {
  return [hint ? `${id}-hint` : "", error ? `${id}-error` : ""].filter(Boolean).join(" ") || undefined;
}

export function TextField({
  name,
  label,
  required,
  optional,
  hint,
  error,
  type = "text",
  autoComplete,
  inputMode,
  min,
  max,
}: FieldProps & { type?: string; autoComplete?: string; inputMode?: "text" | "tel" | "email" | "numeric"; min?: string | number; max?: string | number }) {
  const uid = useId();
  const id = `${uid}-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label">
        <LabelText label={label} required={required} optional={optional} />
      </label>
      {hint && (
        <p id={`${id}-hint`} className="hint">
          {hint}
        </p>
      )}
      <input
        id={id}
        name={name}
        type={type}
        className="input"
        autoComplete={autoComplete}
        inputMode={inputMode}
        min={min}
        max={max}
        required={required}
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
        // We show our own plain-language messages instead of the browser's pop-ups.
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function SelectField({
  name,
  label,
  required,
  optional,
  hint,
  error,
  options,
  placeholder = "Please choose",
}: FieldProps & { options: string[]; placeholder?: string }) {
  const uid = useId();
  const id = `${uid}-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label">
        <LabelText label={label} required={required} optional={optional} />
      </label>
      {hint && (
        <p id={`${id}-hint`} className="hint">
          {hint}
        </p>
      )}
      <select
        id={id}
        name={name}
        className="input"
        defaultValue=""
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      >
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

export function TextAreaField({ name, label, required, optional, hint, error, rows = 6 }: FieldProps & { rows?: number }) {
  const uid = useId();
  const id = `${uid}-${name}`;
  return (
    <div>
      <label htmlFor={id} className="label">
        <LabelText label={label} required={required} optional={optional} />
      </label>
      {hint && (
        <p id={`${id}-hint`} className="hint">
          {hint}
        </p>
      )}
      <textarea
        id={id}
        name={name}
        rows={rows}
        className="input"
        aria-required={required || undefined}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(id, hint, error)}
      />
      <FieldError id={`${id}-error`} message={error} />
    </div>
  );
}

/** Radio or checkbox group with big clickable rows. */
export function ChoiceGroup({
  name,
  legend,
  type,
  options,
  columns = 1,
  required,
  optional,
  hint,
  error,
  small,
}: {
  name: string;
  legend: string;
  type: "radio" | "checkbox";
  options: { value: string; label?: string }[];
  columns?: 1 | 2 | 3;
  required?: boolean;
  optional?: boolean;
  hint?: string;
  error?: string;
  small?: boolean;
}) {
  const uid = useId();
  const id = `${uid}-${name}`;
  const cols = columns === 3 ? "md:grid-cols-3" : columns === 2 ? "md:grid-cols-2" : "";
  return (
    <fieldset aria-describedby={describedBy(id, hint, error)} className="min-w-0">
      <legend className={small ? "label" : "label text-xl"}>
        <LabelText label={legend} required={required} optional={optional} />
      </legend>
      {hint && (
        <p id={`${id}-hint`} className="hint">
          {hint}
        </p>
      )}
      <div className={`grid grid-cols-1 gap-3 ${cols}`}>
        {options.map((o, i) => (
          <label key={o.value} className="choice">
            <input type={type} name={name} value={o.value} aria-invalid={error ? true : undefined} id={`${id}-${i}`} />
            <span>{o.label ?? o.value}</span>
          </label>
        ))}
      </div>
      <FieldError id={`${id}-error`} message={error} />
    </fieldset>
  );
}

/** Big selectable tiles with icons. Still real checkboxes underneath, so keyboard and screen readers work. */
export function ChoiceTiles({
  name,
  legend,
  hint,
  options,
}: {
  name: string;
  legend: string;
  hint?: string;
  options: { value: string; icon: IconName }[];
}) {
  const uid = useId();
  return (
    <fieldset className="min-w-0" aria-describedby={hint ? `${uid}-hint` : undefined}>
      <legend className="label text-xl">{legend}</legend>
      {hint && (
        <p id={`${uid}-hint`} className="hint">
          {hint}
        </p>
      )}
      <div className="grid grid-cols-1 gap-3 min-[430px]:grid-cols-2">
        {options.map((o) => (
          <label key={o.value} className="tile">
            <input type="checkbox" name={name} value={o.value} className="sr-only" />
            <span className="tick" aria-hidden="true">
              <Icon name="check" />
            </span>
            <span className="tile-icon" aria-hidden="true">
              <Icon name={o.icon} className="h-7 w-7" />
            </span>
            <span>{o.value}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Green section header bar + content, like the printed survey card. */
export function FormSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="form-section">
      <legend className="section-bar">{title}</legend>
      <div className="space-y-6 p-5 md:p-6">{children}</div>
    </fieldset>
  );
}

/** Hidden spam trap. People never see it or tab to it; bots fill it in. */
export function Honeypot() {
  return (
    <div aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", overflow: "hidden" }}>
      <label>
        Leave this field empty
        <input type="text" name="website_url" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

/** List of problems, shown above the form. Each item jumps to its field. */
export function ErrorSummary({
  errors,
  labels,
  summaryRef,
  focusField,
}: {
  errors: Errors;
  labels: Record<string, string>;
  summaryRef: RefObject<HTMLDivElement | null>;
  focusField: (name: string) => void;
}) {
  const names = Object.keys(errors);
  if (names.length === 0) return null;
  return (
    <div
      ref={summaryRef}
      tabIndex={-1}
      role="alert"
      className="rounded-xl border-4 border-accent bg-accent-50 p-5"
    >
      <p className="flex items-center gap-2 text-xl font-bold text-accent">
        <Icon name="alert" className="h-6 w-6" />
        <span>
          Please fix {names.length === 1 ? "1 thing" : `${names.length} things`} below, then press Send again.
        </span>
      </p>
      <ul className="mt-3 list-disc space-y-1 pl-6 text-lg">
        {names.map((n) => (
          <li key={n}>
            <button type="button" onClick={() => focusField(n)} className="min-h-12 cursor-pointer text-left font-bold text-ink underline">
              {labels[n] ?? n}: {errors[n]}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Shown after sending (success) or if sending failed. */
export function FormResult({
  status,
  resultRef,
  success,
}: {
  status: Status;
  resultRef: RefObject<HTMLDivElement | null>;
  success: ReactNode;
}) {
  if (status === "success") {
    return (
      <div ref={resultRef} tabIndex={-1} role="status" className="rounded-2xl border-4 border-brand bg-brand-50 p-6 md:p-8">
        <p className="flex items-start gap-3 text-xl font-bold text-brand md:text-2xl">
          <Icon name="check" className="mt-1 h-8 w-8" />
          <span>{success}</span>
        </p>
      </div>
    );
  }
  if (status === "failed") {
    return (
      <div ref={resultRef} tabIndex={-1} role="alert" className="rounded-xl border-4 border-accent bg-accent-50 p-5">
        <p className="flex items-start gap-2 text-lg font-bold text-accent">
          <Icon name="alert" className="mt-1 h-6 w-6" />
          <span>
            Sorry, we could not send your form. Please try again, or call{" "}
            <a href={BUSINESS.phoneTel} className="text-accent">
              {BUSINESS.phoneDisplay}
            </a>{" "}
            and we will help you.
          </span>
        </p>
      </div>
    );
  }
  return null;
}
