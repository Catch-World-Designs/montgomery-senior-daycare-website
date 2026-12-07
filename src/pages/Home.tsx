import type { ReactNode } from "react";
import { CallButton } from "@/components/Contact";
import { Blob, Leaf, Wave } from "@/components/Decor";
import { Icon, type IconName } from "@/components/Icon";
import { InterestForm } from "@/components/InterestForm";
import { CtaBanner, OpenHouseBanner, PricingCards } from "@/components/Sections";
import { Link } from "@/lib/router";
import heroWide from "@/assets/hero-wide.jpg";
import together from "@/assets/together.jpg";
import activities from "@/assets/activities.jpg";

function Benefit({ icon, title, children }: { icon: IconName; title: string; children: ReactNode }) {
  return (
    <li className="flex items-start gap-5">
      <span className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand" aria-hidden="true">
        <Icon name={icon} className="h-10 w-10" />
      </span>
      <div>
        <h3 className="text-2xl font-bold text-brand">{title}</h3>
        <p className="mt-1 text-lg text-muted">{children}</p>
      </div>
    </li>
  );
}

function PhotoFrame({ src, alt, tilt }: { src: string; alt: string; tilt: "left" | "right" }) {
  return (
    <div className="relative">
      <div className={`decor absolute -inset-3 rounded-[2.5rem] bg-brand-100 ${tilt === "left" ? "-rotate-2" : "rotate-2"}`} aria-hidden="true" />
      <img src={src} width={1200} height={800} loading="lazy" alt={alt} className="relative aspect-[4/3] w-full rounded-[2rem] object-cover shadow-xl" />
    </div>
  );
}

const STEPS = [
  { title: "Contact Us or Visit", text: "Call us, send the short form above, or stop by our Open House to see the center." },
  { title: "Choose Your Care Hours", text: "Pick a 4, 8, or 12 hour day. We are open daily, 7 AM – 7 PM." },
  { title: "Your Loved One Enjoys the Day", text: "Activities, meals, and friendly company for them. Peace of mind for you." },
];

export default function Home() {
  return (
    <>
      {/* 1. HERO */}
      <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-brand-deep">
        {/* PLACEHOLDER PHOTO: replace src/assets/hero-wide.jpg with a real, wide photo of the facility */}
        <img
          src={heroWide}
          width={1920}
          height={820}
          alt="A group of happy seniors laughing together in a bright, sunny room with plants"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-[70%_center]"
          fetchPriority="high"
        />
        <div className="hero-overlay absolute inset-0 -z-10" aria-hidden="true" />
        <div className="wrap flex min-h-[36rem] items-center py-16 lg:min-h-[41rem] lg:py-24">
          <div className="max-w-3xl">
            <h1 id="hero-title" className="text-4xl leading-[1.15] font-bold !text-white sm:text-5xl lg:text-[3.2rem]">
              A Safe, Caring Place for Seniors to Connect, Enjoy, and Feel at Home
            </h1>
            <p className="mt-6 max-w-xl text-xl text-white md:text-2xl">Flexible daytime care in Albuquerque, open 7 AM – 7 PM.</p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link to="/?section=interest-form" className="btn btn-light px-8 text-xl no-underline">
                Tell Us What Interests You
              </Link>
              <CallButton className="px-8 text-xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Trust strip */}
      <section aria-label="At a glance" className="relative z-10 bg-white shadow-md">
        <ul className="wrap flex flex-col items-center justify-center gap-x-6 gap-y-1 py-5 text-center text-lg font-bold text-brand md:flex-row">
          <li className="flex items-center gap-2">
            <Icon name="clock" className="h-6 w-6" />
            Open 7 AM – 7 PM daily
          </li>
          <li aria-hidden="true" className="hidden text-accent md:block">
            ·
          </li>
          <li className="flex items-center gap-2">
            <Icon name="heart" className="h-6 w-6" />
            Flexible 4, 8 &amp; 12-hour care
          </li>
          <li aria-hidden="true" className="hidden text-accent md:block">
            ·
          </li>
          <li className="flex items-center gap-2">
            <Icon name="pin" className="h-6 w-6" />
            Albuquerque, NM
          </li>
        </ul>
      </section>

      {/* 2. OPEN HOUSE */}
      <OpenHouseBanner />

      {/* 3. FORM */}
      <InterestForm />

      {/* 4. HOW IT WORKS */}
      <section aria-labelledby="how-title" className="relative overflow-hidden bg-white py-20 md:py-28">
        <Leaf className="top-10 -left-8 h-40 w-40 -rotate-[20deg] text-brand opacity-[0.07]" />
        <div className="wrap relative">
          <h2 id="how-title" className="h2 text-center md:!text-5xl">
            How It Works
          </h2>
          <p className="lead mx-auto mt-4 max-w-2xl text-center">Getting started is simple.</p>
          <ol className="relative mt-16 grid gap-14 md:grid-cols-3 md:gap-8" role="list">
            <span className="decor pointer-events-none absolute top-12 right-[17%] left-[17%] hidden border-t-4 border-dashed border-brand-100 md:block" aria-hidden="true" />
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative flex flex-col items-center text-center">
                <span className="flex h-24 w-24 items-center justify-center rounded-full border-4 border-white bg-brand text-5xl font-bold text-white shadow-lg" aria-hidden="true">
                  {i + 1}
                </span>
                <h3 className="mt-6 text-2xl font-bold text-brand">
                  <span className="sr-only">Step {i + 1}: </span>
                  {s.title}
                </h3>
                <p className="mt-3 max-w-xs text-lg text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 5. PACKAGES */}
      <section aria-labelledby="packages-title" className="relative overflow-hidden bg-cream pt-24 pb-24 md:pt-32 md:pb-32">
        <Wave className="text-white" />
        <Blob className="-top-20 -right-28 h-96 w-96 text-brand opacity-[0.06]" />
        <Leaf className="bottom-8 -left-10 h-48 w-48 rotate-[40deg] text-accent opacity-[0.06]" />
        <div className="wrap relative">
          <h2 id="packages-title" className="h2 text-center md:!text-5xl">
            Daily Care Packages
          </h2>
          <p className="lead mx-auto mt-4 mb-16 max-w-2xl text-center">Pick the number of hours that fits your day.</p>
          <PricingCards />
        </div>
      </section>

      {/* 6. WHY FAMILIES CHOOSE US */}
      <section aria-labelledby="why-title" className="relative overflow-hidden bg-brand-50 pt-24 pb-20 md:pt-32 md:pb-28">
        <Wave className="text-cream" />
        <div className="wrap relative">
          <h2 id="why-title" className="h2 text-center md:!text-5xl">
            Why Families Choose Us
          </h2>

          <div className="mt-16 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            {/* PLACEHOLDER PHOTO */}
            <PhotoFrame src={together} tilt="left" alt="A kind caregiver gently holding the hands of a smiling senior man" />
            <ul className="space-y-8">
              <Benefit icon="heart" title="Companionship">
                Friendly faces and good conversation every day.
              </Benefit>
              <Benefit icon="users" title="Social Activities">
                Games, crafts, and group time to enjoy with others.
              </Benefit>
              <Benefit icon="utensils" title="Nutritious Meals">
                Healthy meals and snacks, served with care.
              </Benefit>
            </ul>
          </div>

          <div className="mt-20 grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
            <ul className="space-y-8 lg:order-1">
              <Benefit icon="hand" title="Personal Care Support">
                Kind, patient help with daily needs.
              </Benefit>
              <Benefit icon="shield" title="Safe Environment">
                A comfortable, welcoming space that feels like home.
              </Benefit>
              <Benefit icon="clock" title="Flexible Hours">
                Open every day, 7 AM – 7 PM. Choose 4, 8, or 12 hours.
              </Benefit>
            </ul>
            <div className="lg:order-2">
              <PhotoFrame src={activities} tilt="right" alt="A smiling senior man and woman enjoying live music together" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <CtaBanner title="Have questions? We're happy to help." text="Call us any day between 7 AM and 7 PM." />
    </>
  );
}
