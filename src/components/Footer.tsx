import { Icon } from "@/components/Icon";
import { EmailLine } from "@/components/Contact";
import { Leaf } from "@/components/Decor";
import { Logo, NAV } from "@/components/Header";
import { Link } from "@/lib/router";
import { BUSINESS } from "@/config";

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(BUSINESS.mapQuery)}&output=embed`;
const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(BUSINESS.mapQuery)}`;

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-deep pb-32 text-white md:pb-0">
      <Leaf className="-top-10 -right-10 h-64 w-64 rotate-[35deg] text-white opacity-[0.05]" />
      <div className="wrap relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-4 [&_a:not(.btn)]:text-white [&_a:not(.btn):hover]:text-white">
        <div>
          <Logo light />
          <p className="mt-5 text-lg">A safe, caring place for seniors to connect, enjoy, and feel at home.</p>
          <Link to="/?section=interest-form" className="btn btn-light mt-6 no-underline">
            <Icon name="calendar" className="h-6 w-6" />
            Schedule a Tour
          </Link>
        </div>

        <div>
          <h2 className="text-2xl font-bold text-white">Visit &amp; Call</h2>
          <address className="mt-4 space-y-3 not-italic">
            <p className="flex items-start gap-3">
              <Icon name="pin" className="mt-1 h-6 w-6" />
              <span>
                {BUSINESS.streetAddress}
                <br />
                {BUSINESS.cityStateZip}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Icon name="phone" className="h-6 w-6" />
              <a href={BUSINESS.phoneTel} className="inline-flex min-h-12 items-center font-bold">
                {BUSINESS.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-3">
              <Icon name="mail" className="h-6 w-6" />
              <EmailLine />
            </p>
            <p className="flex items-center gap-3">
              <Icon name="clock" className="h-6 w-6" />
              <span>{BUSINESS.hours}</span>
            </p>
          </address>
        </div>

        <nav aria-label="Footer quick links">
          <h2 className="text-2xl font-bold text-white">Quick links</h2>
          <ul className="mt-3">
            {NAV.map((n) => (
              <li key={n.to}>
                {n.href ? (
                  <a href={n.href} className="inline-flex min-h-12 items-center text-lg">
                    {n.label}
                  </a>
                ) : (
                  <Link to={n.to} className="inline-flex min-h-12 items-center text-lg">
                    {n.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link to="/accessibility" className="inline-flex min-h-12 items-center text-lg">
                Accessibility Statement
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="text-2xl font-bold text-white">Find us</h2>
          <iframe
            title="Small map showing Montgomery Senior Daycare, 6921 Montgomery Boulevard Northeast, Albuquerque"
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="mt-4 h-44 w-full rounded-2xl border-2 border-white/40"
          />
          <a href={mapLink} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-12 items-center font-bold">
            Get directions<span className="sr-only"> in Google Maps (opens in a new tab)</span>
          </a>
        </div>
      </div>
      <div className="relative border-t border-white/25">
        <p className="wrap py-5 text-base">© 2026 {BUSINESS.name}. All rights reserved.</p>
      </div>
    </footer>
  );
}
