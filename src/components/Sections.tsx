import type { ReactNode } from "react";
import { Icon, type IconName } from "@/components/Icon";
import { CallButton } from "@/components/Contact";
import { Blob, Leaf } from "@/components/Decor";
import { Link } from "@/lib/router";
import { BUSINESS, PACKAGES } from "@/config";

/** Clearly marked text the client will replace. */
export function PlaceholderNote({ children }: { children: ReactNode }) {
  return (
    <p className="mt-4 rounded-xl border-2 border-dashed border-[#595959] bg-white px-4 py-3 text-base text-muted">
      <strong className="text-ink">Placeholder:</strong> {children}
    </p>
  );
}

const PACKAGE_ICONS: IconName[] = ["sun", "heart", "moon"];

export function PricingCards() {
  return (
    <div>
      <ul className="grid items-stretch gap-8 md:grid-cols-3 md:gap-6 lg:gap-10">
        {PACKAGES.map((p, i) => {
          const popular = p.hours === 8;
          return (
            <li
              key={p.hours}
              className={`lift relative flex flex-col items-center rounded-3xl bg-white text-center shadow-md ${
                popular
                  ? "border-4 border-brand px-6 pt-12 pb-10 shadow-xl md:-my-6 md:py-16"
                  : "border-2 border-black/10 px-6 py-10"
              }`}
            >
              {popular && (
                <span className="absolute -top-5 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-accent px-5 py-2 text-base font-bold whitespace-nowrap text-white shadow-md">
                  <Icon name="star" className="h-5 w-5" />
                  Most Popular
                </span>
              )}
              <span className="flex h-20 w-20 items-center justify-center rounded-full bg-brand-100 text-brand" aria-hidden="true">
                <Icon name={PACKAGE_ICONS[i]} className="h-10 w-10" />
              </span>
              <h3 className="mt-5 text-3xl font-bold text-brand">{p.label}</h3>
              <p className={`mt-3 font-bold text-ink ${popular ? "text-8xl" : "text-7xl"}`}>
                <span aria-hidden="true">${p.price}</span>
                <span className="sr-only">{p.price} dollars</span>
              </p>
              <p className="mt-1 text-lg font-bold text-muted">per day</p>
              <p className="mt-4 mb-8 text-lg text-muted">{p.blurb}</p>
              <Link
                to="/register"
                className={`btn mt-auto w-full text-xl no-underline ${popular ? "btn-primary" : "btn-outline"}`}
                style={popular ? { color: "#fff" } : undefined}
                aria-label={`Reserve a Spot, ${p.label} for $${p.price}${popular ? ", most popular" : ""}`}
              >
                Reserve a Spot
              </Link>
            </li>
          );
        })}
      </ul>
      <p className="mt-14 flex items-center justify-center gap-2 text-center text-xl font-bold text-brand md:mt-16">
        <Icon name="clock" className="h-6 w-6" />
        Open daily 7 AM – 7 PM.
      </p>
    </div>
  );
}

export function CtaBanner({ title, text, children }: { title: string; text?: string; children?: ReactNode }) {
  return (
    <section aria-labelledby="cta-title" className="relative overflow-hidden bg-brand py-16 text-center text-white md:py-20">
      <Leaf className="-top-6 -left-6 h-40 w-40 rotate-[25deg] text-white opacity-10" />
      <Leaf className="-right-8 -bottom-10 h-56 w-56 -rotate-[30deg] text-white opacity-10" />
      <div className="wrap relative">
        <h2 id="cta-title" className="h2 !text-white">
          {title}
        </h2>
        {text && <p className="mx-auto mt-4 max-w-2xl text-xl">{text}</p>}
        <div className="mt-8 flex flex-col items-stretch justify-center gap-4 sm:flex-row sm:items-center">
          {children ?? <CallButton variant="light" />}
        </div>
      </div>
    </section>
  );
}

export function TourButton({ label = "Request a Tour", variant = "accent" }: { label?: string; variant?: "accent" | "primary" | "light" | "outline" }) {
  return (
    <Link to="/?section=interest-form" className={`btn btn-${variant} no-underline`} style={variant === "light" ? undefined : { color: variant === "outline" ? undefined : "#fff" }}>
      {label}
    </Link>
  );
}

/** Compact open house card (used on the Contact page). */
export function OpenHouseCard({ compact = false }: { compact?: boolean }) {
  return (
    <div className="card flex flex-col gap-5 border-l-8 border-l-accent md:flex-row md:items-center md:justify-between">
      <div className="flex items-start gap-4">
        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent" aria-hidden="true">
          <Icon name="calendar" className="h-8 w-8" />
        </span>
        <div>
          <h2 className="text-2xl font-bold text-accent md:text-3xl">
            {compact ? "Open House Reminder" : "Join Our Open House – December 15 to January 1"}
          </h2>
          <p className="mt-1 text-lg text-muted">
            {compact
              ? `Our Open House runs ${BUSINESS.openHouse}. Come see our space and meet our team. Our Grand Opening is ${BUSINESS.grandOpening}.`
              : `Come see our space and meet our team. Our Grand Opening is ${BUSINESS.grandOpening}.`}
          </p>
        </div>
      </div>
      <TourButton />
    </div>
  );
}

/** Big burgundy "invitation" banner for the homepage. */
export function OpenHouseBanner() {
  return (
    <section aria-labelledby="open-house-title" className="bg-cream py-12 md:py-16">
      <div className="wrap">
        <div className="relative overflow-hidden rounded-[2rem] bg-accent px-6 py-10 text-white shadow-2xl md:px-12 md:py-14">
          <Blob className="-top-24 -right-16 h-80 w-80 text-white opacity-10" />
          <Leaf className="-bottom-10 left-1/3 h-44 w-44 rotate-[20deg] text-white opacity-10" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
            <div className="mx-auto flex w-full max-w-60 flex-col items-center rounded-3xl bg-white px-6 py-6 text-center text-accent shadow-lg lg:mx-0" aria-hidden="true">
              <Icon name="calendar" className="h-24 w-24" />
              <span className="mt-2 text-2xl font-bold">Dec 15 – Jan 1</span>
            </div>
            <div className="text-center lg:text-left">
              <p className="text-base font-bold tracking-[0.2em] uppercase">You’re invited</p>
              <h2 id="open-house-title" className="mt-2 text-3xl font-bold !text-white md:text-5xl">
                Join Our Open House – December 15 to January 1
              </h2>
              <p className="mt-4 text-xl">Come see our space and meet our team. Our Grand Opening is {BUSINESS.grandOpening}.</p>
            </div>
            <Link to="/?section=interest-form" className="btn btn-light px-10 text-xl no-underline">
              Request a Tour
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export function IconCard({ icon, title, children }: { icon: IconName; title: string; children?: ReactNode }) {
  return (
    <li className="card lift">
      <span className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-brand-100 text-brand" aria-hidden="true">
        <Icon name={icon} className="h-9 w-9" />
      </span>
      <h3 className="h3 text-brand">{title}</h3>
      {children && <p className="mt-2 text-lg text-muted">{children}</p>}
    </li>
  );
}
