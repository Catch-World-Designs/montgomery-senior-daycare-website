import { EmailLine } from "@/components/Contact";
import { CallButton } from "@/components/Contact";
import { ErrorSummary, FormResult, Honeypot, TextAreaField, TextField } from "@/components/forms";
import { Icon, type IconName } from "@/components/Icon";
import { OpenHouseCard } from "@/components/Sections";
import { BUSINESS } from "@/config";
import { isEmail, isPhone, str, useLeadForm } from "@/lib/useLeadForm";

const LABELS = { name: "Name", phone: "Phone", email: "Email", message: "Message" };
const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.mapQuery)}`;

function InfoRow({ icon, title, children }: { icon: IconName; title: string; children: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4">
      <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand" aria-hidden="true">
        <Icon name={icon} className="h-6 w-6" />
      </span>
      <div>
        <h3 className="text-xl font-bold text-brand">{title}</h3>
        <div className="text-lg">{children}</div>
      </div>
    </div>
  );
}

export default function Contact() {
  const f = useLeadForm("Contact Message", (v) => {
    const e: Record<string, string> = {};
    if (!str(v.name)) e.name = "Please type your name.";
    if (!str(v.phone) && !str(v.email)) {
      e.phone = "Please type a phone number or an email so we can reply.";
    } else {
      if (str(v.phone) && !isPhone(str(v.phone))) e.phone = "Please check your phone number. Include the area code, like 505-235-3135.";
      if (str(v.email) && !isEmail(str(v.email))) e.email = "Please check your email. It should look like name@example.com.";
    }
    if (!str(v.message)) e.message = "Please type your message.";
    return e;
  });

  return (
    <>
      <section aria-labelledby="contact-title" className="bg-cream">
        <div className="wrap py-10 md:py-14">
          <h1 id="contact-title" className="h1">
            Contact &amp; Visit Us
          </h1>
          <p className="lead mt-4 max-w-3xl">We would love to hear from you. Call, write, or stop by.</p>
        </div>
      </section>

      <section aria-labelledby="find-title" className="section bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div>
            <h2 id="find-title" className="h2">
              How to Reach Us
            </h2>
            <div className="mt-6 space-y-6">
              <InfoRow icon="pin" title="Address">
                <address className="not-italic">
                  {BUSINESS.streetAddress}
                  <br />
                  {BUSINESS.cityStateZip}
                </address>
                <a href={mapLink} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center font-bold">
                  Get directions in Google Maps<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </InfoRow>
              <InfoRow icon="phone" title="Phone">
                <a href={BUSINESS.phoneTel} className="inline-flex min-h-12 items-center text-2xl font-bold">
                  {BUSINESS.phoneDisplay}
                </a>
              </InfoRow>
              <InfoRow icon="mail" title="Email">
                <EmailLine />
              </InfoRow>
              <InfoRow icon="clock" title="Hours">
                <p>{BUSINESS.hours}</p>
              </InfoRow>
            </div>
            <div className="mt-8">
              <CallButton />
            </div>
          </div>

          <div>
            <iframe
              title="Map showing Montgomery Senior Daycare at 6921 Montgomery Boulevard Northeast, Albuquerque, NM"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-80 w-full rounded-2xl border-2 border-brand shadow-md lg:h-full lg:min-h-96"
              allowFullScreen
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="message-title" className="section bg-cream">
        <div className="wrap max-w-3xl">
          <h2 id="message-title" className="h2 text-center">
            Send Us a Message
          </h2>
          <div className="mt-8">
            {f.status === "success" ? (
              <FormResult
                status="success"
                resultRef={f.resultRef}
                success={
                  <>
                    Thank you! We received your message and will reply soon. Need us sooner? Call <a href={BUSINESS.phoneTel}>{BUSINESS.phoneDisplay}</a>.
                  </>
                }
              />
            ) : (
              <form ref={f.formRef} onSubmit={f.onSubmit} noValidate className="card space-y-6" aria-label="Contact form">
                <p className="text-base text-muted">Questions marked “(required)” must be filled in.</p>
                <FormResult status={f.status} resultRef={f.resultRef} success={null} />
                <ErrorSummary errors={f.errors} labels={LABELS} summaryRef={f.summaryRef} focusField={f.focusField} />
                <Honeypot />
                <TextField name="name" label="Name" required autoComplete="name" error={f.errors.name} />
                <TextField name="phone" label="Phone" type="tel" inputMode="tel" autoComplete="tel" hint="Please give a phone number or an email." error={f.errors.phone} />
                <TextField name="email" label="Email" type="email" inputMode="email" autoComplete="email" error={f.errors.email} />
                <TextAreaField name="message" label="Message" required rows={6} error={f.errors.message} />
                <button type="submit" className="btn btn-primary w-full text-xl md:w-auto md:min-w-64" disabled={f.status === "sending"} style={{ color: "#fff" }}>
                  {f.status === "sending" ? "Sending…" : "Send Message"}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      <section aria-label="Open House reminder" className="section bg-white">
        <div className="wrap">
          <OpenHouseCard compact />
        </div>
      </section>
    </>
  );
}
