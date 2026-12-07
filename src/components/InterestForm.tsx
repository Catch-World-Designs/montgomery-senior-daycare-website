import { useEffect, useRef, useState, type FormEvent } from "react";
import { ChoiceGroup, ChoiceTiles, ErrorSummary, FormResult, Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms";
import { Blob, Leaf, Wave } from "@/components/Decor";
import { Icon, type IconName } from "@/components/Icon";
import { BUSINESS, POINTS_OF_INTEREST, PRINTABLE_FORM_URL } from "@/config";
import { formToObject, type FormValues } from "@/lib/submit";
import { isEmail, isPhone, str, useLeadForm } from "@/lib/useLeadForm";
import welcome from "@/assets/welcome.jpg";

const LABELS = { name: "Name", phone: "Phone", email: "Email" };
const STEP_TITLES = ["About You", "What You're Interested In", "Anything Else?"];

const POINT_ICONS: Record<string, IconName> = {
  "Social Activities": "users",
  "Music & Cultural Arts": "music",
  "Nutritious Meals & Snacks": "utensils",
  "Spa Days": "sparkles",
  "Flexible Daytime Options": "clock",
  "Personal Care Support": "hand",
  "Transportation To & From": "bus",
  Companionship: "heart",
  "Care Coordination": "clipboard",
  "Safe & Comfortable Environment": "shield",
};

function validateStep1(v: FormValues) {
  const e: Record<string, string> = {};
  if (!str(v.name)) e.name = "Please type your name.";
  if (!str(v.phone)) e.phone = "Please type a phone number so we can call you.";
  else if (!isPhone(str(v.phone))) e.phone = "Please check your phone number. Include the area code, like 505-235-3135.";
  if (str(v.email) && !isEmail(str(v.email))) e.email = "Please check your email. It should look like name@example.com.";
  return e;
}

export function InterestForm() {
  const [step, setStep] = useState(1);
  const mounted = useRef(false);
  const f = useLeadForm("Tell Us What Interests You", validateStep1);

  // When the step changes, move focus to the new step title so everyone knows where they are.
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    document.getElementById(`interest-step-${step}`)?.focus();
  }, [step]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const values = formToObject(e.currentTarget);
    const errs = validateStep1(values);
    if (Object.keys(errs).length > 0) {
      e.preventDefault();
      f.showErrors(errs);
      setStep(1);
      return;
    }
    if (step < 3) {
      e.preventDefault();
      f.showErrors({});
      setStep(step + 1);
      return;
    }
    void f.onSubmit(e);
  };

  return (
    <section id="interest-form" aria-labelledby="interest-title" className="relative overflow-clip bg-brand-50 pt-20 pb-16 md:pt-28 md:pb-24" tabIndex={-1}>
      <Wave className="text-cream" />
      <Leaf className="top-24 -right-10 h-48 w-48 rotate-[30deg] text-brand opacity-[0.07]" />
      <Blob className="-bottom-32 -left-24 h-96 w-96 text-brand opacity-[0.06]" />

      <div className="wrap relative grid items-start gap-10 lg:grid-cols-5 lg:gap-14">
        {/* Left: warm welcome */}
        <div className="lg:col-span-2 lg:sticky lg:top-32">
          <img
            src={welcome}
            width={900}
            height={1350}
            loading="lazy"
            alt="A smiling caregiver and a laughing senior woman sharing tea at a sunny table"
            className="mb-8 aspect-[4/3] w-full rounded-3xl object-cover object-[50%_25%] shadow-xl"
          />
          <h2 id="interest-title" className="h2">
            Tell Us What Interests You!
          </h2>
          <p className="lead mt-4">Tell us a little about you and your loved one. It only takes a few minutes. A friendly member of our team will call you.</p>
          <div className="mt-6 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-md">
            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand" aria-hidden="true">
              <Icon name="phone" className="h-7 w-7" />
            </span>
            <p className="text-lg">
              <span className="block text-base text-muted">Prefer to talk? Call us:</span>
              <a href={BUSINESS.phoneTel} className="text-2xl font-bold">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
          </div>
        </div>

        {/* Right: the form card */}
        <div className="lg:col-span-3">
          <div className="rounded-[2rem] border border-black/5 bg-white p-6 shadow-2xl md:p-10">
            {f.status === "success" ? (
              <FormResult
                status="success"
                resultRef={f.resultRef}
                success={
                  <>
                    Thank you! We received your information and will call you soon. Questions? Call{" "}
                    <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>.
                  </>
                }
              />
            ) : (
              <form ref={f.formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-label="Tell us what interests you">
                {/* Progress */}
                <div>
                  <p className="flex flex-wrap items-baseline justify-between gap-x-4 text-lg font-bold">
                    <span className="text-brand">Step {step} of 3</span>
                    <span className="text-ink">{STEP_TITLES[step - 1]}</span>
                  </p>
                  <div
                    role="progressbar"
                    aria-label="Form progress"
                    aria-valuemin={1}
                    aria-valuemax={3}
                    aria-valuenow={step}
                    aria-valuetext={`Step ${step} of 3: ${STEP_TITLES[step - 1]}`}
                    className="progress-track mt-2 h-4 overflow-hidden rounded-full border-2 border-brand bg-brand-50"
                  >
                    <div className="progress-fill h-full rounded-full bg-brand transition-all duration-300" style={{ width: `${(step / 3) * 100}%` }} />
                  </div>
                </div>

                <FormResult status={f.status} resultRef={f.resultRef} success={null} />
                <ErrorSummary errors={f.errors} labels={LABELS} summaryRef={f.summaryRef} focusField={f.focusField} />
                <Honeypot />

                {/* Step 1. All steps stay in the page (just hidden) so nothing typed is lost. */}
                <div hidden={step !== 1} className="space-y-6">
                  <h3 id="interest-step-1" tabIndex={-1} className="text-2xl font-bold">
                    Step 1: About You
                  </h3>
                  <p className="text-base text-muted">Questions marked “(required)” must be filled in.</p>
                  <TextField name="name" label="Name" required autoComplete="name" error={f.errors.name} />
                  <TextField name="phone" label="Phone" type="tel" inputMode="tel" required autoComplete="tel" error={f.errors.phone} />
                  <TextField name="email" label="Email" type="email" inputMode="email" optional autoComplete="email" error={f.errors.email} />
                  <SelectField name="best_time_to_call" label="Best time to call" options={["Morning", "Afternoon", "Evening", "Anytime"]} />
                  <ChoiceGroup name="this_is_for" legend="This is for" type="radio" small columns={2} options={[{ value: "Myself" }, { value: "A family member" }]} />
                </div>

                {/* Step 2 */}
                <div hidden={step !== 2} className="space-y-8">
                  <h3 id="interest-step-2" tabIndex={-1} className="text-2xl font-bold">
                    Step 2: What You’re Interested In
                  </h3>
                  <ChoiceGroup
                    name="interested_in"
                    legend="I am interested in"
                    type="checkbox"
                    small
                    hint="Check all that you like."
                    options={[{ value: "Enrolling" }, { value: "A tour" }, { value: "Open House, Dec 15 – Jan 1" }]}
                  />
                  <ChoiceGroup
                    name="hours_needed"
                    legend="Hours I need"
                    type="checkbox"
                    small
                    options={[{ value: "4 hours ($50)" }, { value: "8 hours ($80)" }, { value: "12 hours ($100)" }]}
                  />
                  <ChoiceTiles
                    name="points_of_interest"
                    legend="Points of interest – check all you like"
                    options={POINTS_OF_INTEREST.map((p) => ({ value: p, icon: POINT_ICONS[p] ?? "heart" }))}
                  />
                </div>

                {/* Step 3 */}
                <div hidden={step !== 3} className="space-y-6">
                  <h3 id="interest-step-3" tabIndex={-1} className="text-2xl font-bold">
                    Step 3: Anything Else?
                  </h3>
                  <TextAreaField name="notes" label="Anything else you would like us to know?" optional rows={7} />
                </div>

                {/* Buttons */}
                <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-between">
                  {step > 1 ? (
                    <button type="button" className="btn btn-outline text-xl sm:min-w-40" onClick={() => setStep(step - 1)}>
                      <Icon name="arrowLeft" className="h-6 w-6" />
                      Back
                    </button>
                  ) : (
                    <span />
                  )}
                  <button key={step < 3 ? "next" : "submit"} type="submit" className="btn btn-primary w-full text-xl sm:w-auto sm:min-w-48" disabled={f.status === "sending"} style={{ color: "#fff" }}>
                    {step < 3 ? (
                      <>
                        Next
                        <Icon name="arrowRight" className="h-6 w-6" />
                      </>
                    ) : f.status === "sending" ? (
                      "Sending…"
                    ) : (
                      "Submit"
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="mt-8 rounded-2xl bg-white/70 p-5 text-lg">
            <p className="font-bold text-brand">Prefer to mail it?</p>
            {PRINTABLE_FORM_URL && PRINTABLE_FORM_URL !== "#" && (
            <p className="mt-1">
              <a href={PRINTABLE_FORM_URL} className="inline-flex min-h-12 items-center gap-2 font-bold">
                <Icon name="download" className="h-5 w-5" />
                Download the printable form
              </a>
            </p>
            )}
            <p className="mt-2">Mail it to:</p>
            <address className="not-italic">
              <strong>{BUSINESS.name}</strong>, {BUSINESS.fullAddress}
            </address>
          </div>
        </div>
      </div>
    </section>
  );
}
