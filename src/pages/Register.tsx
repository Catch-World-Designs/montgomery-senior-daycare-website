import { ChoiceGroup, ErrorSummary, FormResult, FormSection, Honeypot, SelectField, TextAreaField, TextField } from "@/components/forms";
import { Icon } from "@/components/Icon";
import { BUSINESS, PACKAGES } from "@/config";
import { isEmail, isPhone, str, useLeadForm } from "@/lib/useLeadForm";

function arrivalTimes() {
  const out: string[] = [];
  for (let m = 7 * 60; m <= 19 * 60; m += 30) {
    const h24 = Math.floor(m / 60);
    const min = m % 60;
    const h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    out.push(`${h12}:${min === 0 ? "00" : min} ${h24 < 12 ? "AM" : "PM"}`);
  }
  return out;
}
const TIMES = arrivalTimes();

const LABELS: Record<string, string> = {
  preferred_date: "Preferred date",
  package: "Package",
  arrival_time: "Preferred arrival time",
  senior_name: "Senior's full name",
  senior_age: "Senior's age",
  contact_name: "Contact person's name",
  relationship: "Relationship to senior",
  contact_phone: "Contact phone",
  contact_email: "Contact email",
  emergency_name: "Emergency contact name",
  emergency_phone: "Emergency contact phone",
};

function todayISO() {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export default function Register() {
  const today = todayISO();
  const f = useLeadForm("Registration Request", (v) => {
    const e: Record<string, string> = {};
    if (!str(v.preferred_date)) e.preferred_date = "Please choose a date.";
    else if (str(v.preferred_date) < today) e.preferred_date = "Please choose today or a day in the future.";
    if (!str(v.package)) e.package = "Please choose one package.";
    if (!str(v.arrival_time)) e.arrival_time = "Please choose an arrival time.";
    if (!str(v.senior_name)) e.senior_name = "Please type the senior's full name.";
    const age = Number(str(v.senior_age));
    if (!str(v.senior_age)) e.senior_age = "Please type the senior's age.";
    else if (!Number.isFinite(age) || age < 18 || age > 120) e.senior_age = "Please type an age using numbers, like 78.";
    if (!str(v.contact_name)) e.contact_name = "Please type the contact person's name.";
    if (!str(v.relationship)) e.relationship = "Please tell us how you know the senior, like daughter or friend.";
    if (!str(v.contact_phone)) e.contact_phone = "Please type a phone number so we can call you.";
    else if (!isPhone(str(v.contact_phone))) e.contact_phone = "Please check the phone number. Include the area code, like 505-235-3135.";
    if (str(v.contact_email) && !isEmail(str(v.contact_email))) e.contact_email = "Please check the email. It should look like name@example.com.";
    if (!str(v.emergency_name)) e.emergency_name = "Please type an emergency contact name.";
    if (!str(v.emergency_phone)) e.emergency_phone = "Please type an emergency contact phone number.";
    else if (!isPhone(str(v.emergency_phone))) e.emergency_phone = "Please check the phone number. Include the area code.";
    return e;
  });

  return (
    <>
      <section aria-labelledby="register-title" className="bg-cream">
        <div className="wrap py-10 md:py-14">
          <h1 id="register-title" className="h1">
            Reserve a Spot
          </h1>
          <p className="lead mt-4 max-w-3xl">Tell us about your loved one and when you would like to start.</p>
        </div>
      </section>

      <section aria-label="Registration request form" className="section bg-white">
        <div className="wrap max-w-4xl">
          <div className="mb-8 flex items-start gap-3 rounded-xl border-2 border-accent bg-accent-50 p-5 text-lg">
            <Icon name="alert" className="mt-1 h-6 w-6 text-accent" />
            <p>
              <strong>Please note:</strong> Submitting this form is a request. Our team will call you to confirm availability.
            </p>
          </div>

          {f.status === "success" ? (
            <FormResult
              status="success"
              resultRef={f.resultRef}
              success={<>Thank you! Your request has been received. We will contact you to confirm your spot.</>}
            />
          ) : (
            <form ref={f.formRef} onSubmit={f.onSubmit} noValidate className="space-y-6" aria-label="Registration request">
              <p className="text-base text-muted">Questions marked “(required)” must be filled in.</p>
              <FormResult status={f.status} resultRef={f.resultRef} success={null} />
              <ErrorSummary errors={f.errors} labels={LABELS} summaryRef={f.summaryRef} focusField={f.focusField} />
              <Honeypot />

              <FormSection title="Visit Details">
                <TextField
                  name="preferred_date"
                  label="Preferred date"
                  type="date"
                  required
                  min={today}
                  hint="Choose a date from the calendar, or type it. We are open every day."
                  error={f.errors.preferred_date}
                />
                <ChoiceGroup
                  name="package"
                  legend="Package"
                  type="radio"
                  required
                  small
                  options={PACKAGES.map((p) => ({ value: p.value }))}
                  error={f.errors.package}
                />
                <SelectField
                  name="arrival_time"
                  label="Preferred arrival time"
                  required
                  options={TIMES}
                  hint={`We are open ${BUSINESS.hoursShort}.`}
                  error={f.errors.arrival_time}
                />
              </FormSection>

              <FormSection title="About the Senior">
                <TextField name="senior_name" label="Senior's full name" required autoComplete="off" error={f.errors.senior_name} />
                <TextField name="senior_age" label="Senior's age" type="number" inputMode="numeric" min={18} max={120} required autoComplete="off" error={f.errors.senior_age} />
              </FormSection>

              <FormSection title="Contact Person">
                <TextField name="contact_name" label="Your name" required autoComplete="name" error={f.errors.contact_name} />
                <TextField name="relationship" label="Relationship to the senior" hint="For example: daughter, son, friend, or myself." required autoComplete="off" error={f.errors.relationship} />
                <TextField name="contact_phone" label="Phone" type="tel" inputMode="tel" required autoComplete="tel" error={f.errors.contact_phone} />
                <TextField name="contact_email" label="Email" type="email" inputMode="email" optional autoComplete="email" error={f.errors.contact_email} />
              </FormSection>

              <FormSection title="Emergency Contact">
                <TextField name="emergency_name" label="Emergency contact name" required autoComplete="off" error={f.errors.emergency_name} />
                <TextField name="emergency_phone" label="Emergency contact phone" type="tel" inputMode="tel" required autoComplete="off" error={f.errors.emergency_phone} />
              </FormSection>

              <FormSection title="Special Needs and Notes">
                <TextAreaField
                  name="special_notes"
                  label="Special needs, mobility, dietary, or medical notes"
                  optional
                  hint="For example: uses a walker, has a food allergy, or needs help with medicine."
                  rows={6}
                />
              </FormSection>

              <button type="submit" className="btn btn-primary w-full text-xl md:w-auto md:min-w-64" disabled={f.status === "sending"} style={{ color: "#fff" }}>
                {f.status === "sending" ? "Sending…" : "Send Registration Request"}
              </button>
              <p className="text-base text-muted">
                Need help filling this out? Call <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>.
              </p>
            </form>
          )}
        </div>
      </section>
    </>
  );
}
