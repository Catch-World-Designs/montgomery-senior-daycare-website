import { useEffect, useState, type ComponentType } from "react";
import {
  ArrowRight,
  Bus,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Heart,
  HeartHandshake,
  MapPin,
  Menu,
  Music,
  Phone,
  ShieldCheck,
  Utensils,
  Users,
  X,
} from "lucide-react";
import AccessibilityToolbar from "./components/AccessibilityToolbar";
import InterestForm from "./components/InterestForm";
import PrivacyDialog from "./components/PrivacyDialog";

const PHONE = "(505) 235-3135";
const PHONE_LINK = "tel:+15052353135";
const ADDRESS = "6921 Montgomery Blvd NE, Albuquerque, NM 87109";
const MAPS_DIRECTIONS =
  "https://www.google.com/maps/dir/?api=1&destination=6921+Montgomery+Blvd+NE+Albuquerque+NM+87109";
const MAP_EMBED =
  "https://www.google.com/maps?q=6921+Montgomery+Blvd+NE,+Albuquerque,+NM+87109&output=embed";

const IMAGES = {
  hero: "https://images.pexels.com/photos/8088245/pexels-photo-8088245.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  about:
    "https://images.pexels.com/photos/36883131/pexels-photo-36883131.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
  meal: "https://images.pexels.com/photos/7243879/pexels-photo-7243879.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=800",
  activity:
    "https://images.pexels.com/photos/8791158/pexels-photo-8791158.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=900&w=1200",
};

const NAV = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Our Services", href: "#services" },
  { label: "Daily Care Packages", href: "#packages" },
  { label: "Interest Form", href: "#interest" },
  { label: "Contact Us", href: "#contact" },
];

type Service = {
  title: string;
  description: string;
  icon: ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean | "true" | "false" }>;
};

const SERVICES: Service[] = [
  {
    title: "Social Activities",
    description: "Opportunities to connect, participate, and enjoy time with others.",
    icon: Users,
  },
  {
    title: "Music & Cultural Arts",
    description: "Enjoyable activities that encourage creativity and engagement.",
    icon: Music,
  },
  {
    title: "Nutritious Meals & Snacks",
    description: "Meal and snack options throughout the day.",
    icon: Utensils,
  },
  {
    title: "Personal Care Support",
    description: "Assistance and support based on individual needs.",
    icon: HeartHandshake,
  },
  {
    title: "Flexible Daytime Options",
    description: "Flexible attendance options for families.",
    icon: CalendarClock,
  },
  {
    title: "Transportation To & From",
    description: "Ask us about transportation information and arrangements.",
    icon: Bus,
  },
  {
    title: "Care Coordination",
    description: "Support with coordinating care needs.",
    icon: ClipboardList,
  },
  {
    title: "Safe & Comfortable Environment",
    description: "A welcoming place where seniors can feel comfortable.",
    icon: ShieldCheck,
  },
];

const PACKAGES = [
  { title: "4-Hour Package", price: "$50", length: "4 hours of daytime care" },
  { title: "8-Hour Package", price: "$80", length: "8 hours of daytime care" },
  { title: "12-Hour Package", price: "$100", length: "12 hours of daytime care" },
];

const ABOUT_POINTS = [
  "Social connection and companionship",
  "Comfortable daytime care",
  "Engaging activities",
  "Personal care support",
  "A safe and welcoming environment",
];

const BENEFITS = [
  { title: "Meaningful social interaction", text: "Time spent with others in good company." },
  { title: "Flexible daytime care options", text: "Choose the daytime hours that fit your family." },
  { title: "Engaging activities", text: "Enjoyable things to do throughout the day." },
  { title: "Personal support", text: "Help and attention based on individual needs." },
  { title: "A comfortable environment", text: "A welcoming place to spend the day." },
  { title: "Peace of mind for families", text: "Reassurance while your loved one is with us." },
];

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className="flex min-w-0 items-center gap-3" aria-label="Montgomery Senior Day Care, go to homepage">
      <span
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl"
        style={{ background: "var(--gold)", color: "#123a52" }}
      >
        <Heart aria-hidden="true" size={28} strokeWidth={2.5} />
      </span>
      <span className={`flex min-w-0 flex-col leading-tight ${light ? "text-white" : "text-ink"}`}>
        <span className="truncate text-[1.22rem] font-black sm:text-[1.35rem]">Montgomery</span>
        <span className="truncate text-[0.98rem] font-extrabold tracking-wide sm:text-[1.02rem]">
          Senior Day Care
        </span>
      </span>
    </a>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to main content
      </a>

      <header className="section-white sticky top-0 z-50 border-b-2 border-line">
        <div className="section-band">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-4 py-2 text-[1.08rem] font-bold sm:px-6">
            <a className="underline" href="../">
              ← Back to main site (Home)
            </a>
            <span className="flex items-center gap-2">
              <Clock3 aria-hidden="true" size={19} /> Open 7:00 AM – 7:00 PM
            </span>
            <span className="hidden items-center gap-2 md:flex">
              <MapPin aria-hidden="true" size={19} /> {ADDRESS}
            </span>
            <a className="underline" href={PHONE_LINK}>
              Call {PHONE}
            </a>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Logo />
          <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex xl:gap-3">
            {NAV.map((item) => (
              <a key={item.href} href={item.href} className="nav-link">
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex shrink-0 items-center gap-2">
            <a className="btn btn-primary hidden !min-h-[54px] lg:inline-flex" href={PHONE_LINK}>
              <Phone aria-hidden="true" size={21} /> {PHONE}
            </a>
            <button
              type="button"
              className="btn btn-outline !min-h-[54px] lg:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              onClick={() => setMenuOpen((value) => !value)}
            >
              {menuOpen ? <X aria-hidden="true" size={24} /> : <Menu aria-hidden="true" size={24} />}
              <span>{menuOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="section-white border-t-2 border-line lg:hidden"
          >
            <div className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6">
              <a className="btn btn-primary mb-2" href={PHONE_LINK} onClick={() => setMenuOpen(false)}>
                <Phone aria-hidden="true" size={22} /> Call {PHONE}
              </a>
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-ink border-line block border-b-2 px-2 py-3 text-[1.18rem] font-extrabold"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        {/* Hero */}
        <section id="home" className="section-cream py-12 sm:py-16" aria-labelledby="hero-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <p className="text-soft mb-4 text-[1rem] font-extrabold tracking-[0.13em] uppercase">
                  Senior Day Care in Albuquerque, New Mexico
                </p>
                <h1 id="hero-heading" className="text-[2.35rem] font-bold sm:text-[3rem] lg:text-[3.35rem]">
                  A Place to Connect, Enjoy, and Feel at Home!
                </h1>
                <p className="text-gold mt-4 text-[1.2rem] font-black">
                  Care • Companionship • Peace of Mind
                </p>
                <p className="text-soft mt-5 max-w-2xl text-[1.18rem]">
                  Discover a welcoming environment where seniors can enjoy meaningful activities,
                  companionship, personal care support, and flexible daytime care options.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a className="btn btn-primary" href="#interest">
                    Register Your Interest <ArrowRight aria-hidden="true" size={22} />
                  </a>
                  <a className="btn btn-outline" href={PHONE_LINK}>
                    <Phone aria-hidden="true" size={22} /> Call Us: {PHONE}
                  </a>
                </div>
              </div>
              <div className="relative">
                <div
                  className="absolute -right-3 -bottom-3 hidden h-full w-full rounded-[26px] sm:block"
                  style={{ background: "var(--gold-soft)" }}
                  aria-hidden="true"
                />
                <img
                  className="photo-frame relative h-[320px] sm:h-[420px] lg:h-[490px]"
                  src={IMAGES.hero}
                  alt="Three smiling older women laughing together on a comfortable couch."
                  width="1200"
                  height="900"
                  loading="eager"
                  fetchPriority="high"
                />
              </div>
            </div>

            <div className="section-band mt-12 grid gap-6 rounded-3xl px-6 py-7 sm:grid-cols-3 sm:px-8">
              <div className="flex items-start gap-3">
                <Clock3 aria-hidden="true" size={28} className="mt-1 shrink-0" />
                <div>
                  <p className="text-[1.18rem] font-extrabold">Open 7:00 AM – 7:00 PM</p>
                  <p className="text-[1rem]">Daytime care to fit your schedule.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin aria-hidden="true" size={28} className="mt-1 shrink-0" />
                <div>
                  <p className="text-[1.18rem] font-extrabold">Albuquerque, NM</p>
                  <p className="text-[1rem]">6921 Montgomery Blvd NE.</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone aria-hidden="true" size={28} className="mt-1 shrink-0" />
                <div>
                  <p className="text-[1.18rem] font-extrabold">Questions? Call us</p>
                  <a href={PHONE_LINK} className="text-[1.08rem] font-extrabold underline">
                    {PHONE}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section-white py-16 sm:py-20" aria-labelledby="about-heading">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="grid gap-4">
              <img
                className="photo-frame h-[300px] sm:h-[400px]"
                src={IMAGES.about}
                alt="A group of older women enjoying a friendly indoor gathering together."
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
              />
              <img
                className="photo-frame hidden h-[190px] sm:block"
                src={IMAGES.meal}
                alt="An older couple sharing a meal and conversation at a table."
                width="800"
                height="600"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div>
              <p className="text-soft mb-3 text-[1rem] font-extrabold tracking-[0.13em] uppercase">
                About Us
              </p>
              <h2 id="about-heading" className="text-[2.1rem] font-bold sm:text-[2.65rem]">
                Care, Companionship &amp; Peace of Mind
              </h2>
              <p className="text-soft mt-5 text-[1.18rem]">
                Montgomery Senior Day Care is a welcoming daytime environment where seniors can
                spend time with others, take part in activities, and receive support throughout
                the day. We focus on making each day comfortable, friendly, and meaningful.
              </p>
              <p className="text-soft mt-4 text-[1.18rem]">
                Families can feel reassured knowing their loved one has a place to connect, enjoy
                the day, and be cared for while they are with us.
              </p>
              <ul className="mt-7 grid gap-3 sm:grid-cols-2">
                {ABOUT_POINTS.map((point) => (
                  <li key={point} className="flex items-start gap-3 font-bold">
                    <CheckCircle2
                      aria-hidden="true"
                      size={26}
                      className="mt-1 shrink-0"
                      style={{ color: "var(--outline-ink)" }}
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-outline mt-8" href="#services">
                See Our Services <ArrowRight aria-hidden="true" size={22} />
              </a>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section-cream py-16 sm:py-20" aria-labelledby="services-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="text-soft mb-3 text-[1rem] font-extrabold tracking-[0.13em] uppercase">
                Our Services
              </p>
              <h2 id="services-heading" className="text-[2.1rem] font-bold sm:text-[2.7rem]">
                A Full Day of Comfort &amp; Connection
              </h2>
              <p className="text-soft mt-4 text-[1.15rem]">
                Simple, thoughtful services that help seniors enjoy their day and help families
                feel at ease.
              </p>
            </div>
            <ul className="grid list-none gap-5 p-0 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map((service) => {
                const Icon = service.icon;
                return (
                  <li key={service.title} className="panel rounded-3xl p-6">
                    <span className="icon-circle mb-5">
                      <Icon size={32} strokeWidth={2} aria-hidden="true" />
                    </span>
                    <h3 className="text-[1.35rem] font-bold">{service.title}</h3>
                    <p className="text-soft mt-3 text-[1.12rem]">{service.description}</p>
                  </li>
                );
              })}
            </ul>
            <p className="text-soft mx-auto mt-7 max-w-3xl text-center text-[1.08rem]">
              Service arrangements may vary. Please call us at{" "}
              <a className="font-extrabold underline" href={PHONE_LINK}>
                {PHONE}
              </a>{" "}
              to confirm details and talk about what works for your family.
            </p>
          </div>
        </section>

        {/* Packages */}
        <section id="packages" className="section-white py-16 sm:py-20" aria-labelledby="packages-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mx-auto mb-10 max-w-3xl text-center">
              <p className="text-soft mb-3 text-[1rem] font-extrabold tracking-[0.13em] uppercase">
                Daily Care Packages
              </p>
              <h2 id="packages-heading" className="text-[2.1rem] font-bold sm:text-[2.7rem]">
                Simple Daytime Care Options
              </h2>
              <p className="text-soft mt-4 text-[1.15rem]">
                Choose the length of day that suits you. Operating hours are 7:00 AM – 7:00 PM.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {PACKAGES.map((pkg) => (
                <article key={pkg.title} className="panel rounded-3xl p-7 text-center sm:p-8">
                  <h3 className="text-[1.55rem] font-bold">{pkg.title}</h3>
                  <p className="text-soft mt-2 text-[1.08rem]">Starting at</p>
                  <p className="mt-1 text-[3.4rem] leading-none font-black">{pkg.price}</p>
                  <div className="border-line my-6 border-t-2" />
                  <p className="text-[1.12rem] font-bold">{pkg.length}</p>
                  <p className="text-soft mt-2 text-[1.12rem]">
                    A welcoming place to spend the day with others.
                  </p>
                  <a className="btn btn-outline mt-7 w-full" href="#interest">
                    Ask About {pkg.title.split("-")[0]} Hours
                  </a>
                </article>
              ))}
            </div>
            <div className="mt-10 text-center">
              <a className="btn btn-gold" href="#interest">
                Ask About Availability <ArrowRight aria-hidden="true" size={22} />
              </a>
              <p className="text-soft mx-auto mt-5 max-w-2xl text-[1.05rem]">
                Prices shown are starting rates for daytime care. Please contact us for current
                availability and to discuss arrangements.
              </p>
            </div>
          </div>
        </section>

        {/* Interest form */}
        <InterestForm onOpenPrivacy={() => setPrivacyOpen(true)} />

        {/* Why choose */}
        <section id="why-choose" className="section-cream py-16 sm:py-20" aria-labelledby="why-heading">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
            <div className="grid gap-4">
              <img
                className="photo-frame h-[330px] sm:h-[430px]"
                src={IMAGES.activity}
                alt="An older couple laughing together while playing a table game."
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
              />
              <div className="bg-soft-gold rounded-3xl p-6 text-center">
                <p className="text-[1.35rem] font-extrabold">Care • Companionship • Peace of Mind</p>
              </div>
            </div>
            <div>
              <p className="text-soft mb-3 text-[1rem] font-extrabold tracking-[0.13em] uppercase">
                Why Choose Us
              </p>
              <h2 id="why-heading" className="text-[2.1rem] font-bold sm:text-[2.65rem]">
                Good Days, Good Company
              </h2>
              <p className="text-soft mt-4 text-[1.18rem]">
                Daytime senior care gives older adults a chance to get out, connect with others,
                and enjoy a comfortable routine, while families have time to take care of their
                own day.
              </p>
              <ul className="mt-7 grid list-none gap-x-6 gap-y-5 p-0 sm:grid-cols-2">
                {BENEFITS.map((benefit) => (
                  <li key={benefit.title} className="flex items-start gap-3">
                    <CheckCircle2
                      aria-hidden="true"
                      size={28}
                      className="mt-1 shrink-0"
                      style={{ color: "var(--outline-ink)" }}
                    />
                    <div>
                      <p className="text-[1.13rem] font-extrabold">{benefit.title}</p>
                      <p className="text-soft text-[1.05rem]">{benefit.text}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <a className="btn btn-primary mt-8" href="#interest">
                Register Your Interest <ArrowRight aria-hidden="true" size={22} />
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section-white py-16 sm:py-20" aria-labelledby="contact-heading">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="mb-10 text-center">
              <p className="text-soft mb-3 text-[1rem] font-extrabold tracking-[0.13em] uppercase">
                Contact &amp; Location
              </p>
              <h2 id="contact-heading" className="text-[2.1rem] font-bold sm:text-[2.7rem]">
                We&apos;d Love to Hear From You!
              </h2>
              <p className="text-soft mx-auto mt-4 max-w-2xl text-[1.15rem]">
                Call us, come by for a visit, or tell us what you are looking for using our
                interest form.
              </p>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="panel rounded-3xl p-6 sm:p-8">
                <h3 className="text-[1.55rem] font-bold">Montgomery Senior Day Care</h3>
                <address className="text-soft mt-6 space-y-5 text-[1.13rem] not-italic">
                  <p className="flex items-start gap-3">
                    <Phone aria-hidden="true" size={26} className="mt-1 shrink-0" />
                    <span>
                      <span className="text-ink font-extrabold">Phone: </span>
                      <a className="font-extrabold underline" href={PHONE_LINK}>
                        {PHONE}
                      </a>
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <MapPin aria-hidden="true" size={26} className="mt-1 shrink-0" />
                    <span>
                      <span className="text-ink font-extrabold">Address: </span>
                      6921 Montgomery Blvd NE,
                      <br />
                      Albuquerque, NM 87109
                    </span>
                  </p>
                  <p className="flex items-start gap-3">
                    <Clock3 aria-hidden="true" size={26} className="mt-1 shrink-0" />
                    <span>
                      <span className="text-ink font-extrabold">Hours: </span>
                      7:00 AM – 7:00 PM
                    </span>
                  </p>
                </address>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a className="btn btn-primary" href={PHONE_LINK}>
                    <Phone aria-hidden="true" size={22} /> Call {PHONE}
                  </a>
                  <a
                    className="btn btn-outline"
                    href={MAPS_DIRECTIONS}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <MapPin aria-hidden="true" size={22} /> Get Directions
                  </a>
                </div>
                <p className="text-soft mt-7 text-[1.08rem]">
                  Prefer to write to us? Use our{" "}
                  <a className="font-extrabold underline" href="#interest">
                    interest form
                  </a>{" "}
                  and our team will follow up with you.
                </p>
              </div>
              <div className="panel overflow-hidden rounded-3xl p-2">
                <iframe
                  title="Map showing Montgomery Senior Day Care at 6921 Montgomery Blvd NE, Albuquerque, New Mexico 87109"
                  src={MAP_EMBED}
                  width="100%"
                  height="430"
                  style={{ border: 0, borderRadius: "18px", width: "100%" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <p className="text-soft px-4 py-3 text-[1.02rem]">
                  <a className="font-extrabold underline" href={MAPS_DIRECTIONS} target="_blank" rel="noopener noreferrer">
                    Open directions in Google Maps
                  </a>
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="section-footer">
        <div className="mx-auto max-w-7xl px-4 pt-14 pb-28 sm:px-6 sm:pb-20">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Logo light />
              <p className="mt-5 max-w-md text-[1.08rem]">
                A welcoming daytime place for seniors in Albuquerque to connect, enjoy
                activities, share meals, and receive friendly support — with peace of mind for
                families.
              </p>
              <p className="mt-4 text-[1.12rem] font-extrabold">
                Care • Companionship • Peace of Mind
              </p>
            </div>
            <div>
              <h2 className="text-[1.3rem] font-bold">Explore</h2>
              <ul className="mt-4 list-none space-y-2 p-0 text-[1.06rem]">
                {NAV.map((item) => (
                  <li key={item.href}>
                    <a className="underline" href={item.href}>
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-[1.3rem] font-bold">Visit or Call</h2>
              <address className="mt-4 space-y-3 text-[1.06rem] not-italic">
                <p>
                  <a className="font-extrabold underline" href={PHONE_LINK}>
                    {PHONE}
                  </a>
                </p>
                <p>
                  6921 Montgomery Blvd NE,
                  <br />
                  Albuquerque, NM 87109
                </p>
                <p>Hours: 7:00 AM – 7:00 PM</p>
              </address>
            </div>
          </div>
          <div className="border-line mt-12 flex flex-col gap-3 border-t-2 pt-6 text-[1.02rem] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} Montgomery Senior Day Care. All rights reserved.</p>
            <a className="font-extrabold underline" href="../">
              Back to main site (Home)
            </a>
            <button
              type="button"
              className="font-extrabold underline text-left"
              onClick={() => setPrivacyOpen(true)}
            >
              Privacy Policy
            </button>
          </div>
        </div>
      </footer>

      <AccessibilityToolbar />
      {privacyOpen && <PrivacyDialog onClose={() => setPrivacyOpen(false)} />}
    </>
  );
}
