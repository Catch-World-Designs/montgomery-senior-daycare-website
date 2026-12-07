import { Faq } from "@/components/Faq";
import { CallButton } from "@/components/Contact";
import { Icon, type IconName } from "@/components/Icon";
import { CtaBanner, IconCard, PlaceholderNote } from "@/components/Sections";
import { Link } from "@/lib/router";
import { PACKAGES } from "@/config";
import meals from "@/assets/meals.jpg";

const SERVICES: { icon: IconName; title: string; text: string }[] = [
  { icon: "users", title: "Social Activities", text: "Games, crafts, and group time with new friends." },
  { icon: "music", title: "Music & Cultural Arts", text: "Singing, music, art, and local culture to enjoy." },
  { icon: "utensils", title: "Nutritious Meals & Snacks", text: "Healthy food, made with care and served on time." },
  { icon: "sparkles", title: "Spa Days", text: "Relaxing hand care and pampering for a special treat." },
  { icon: "clock", title: "Flexible Daytime Options", text: "Choose 4, 8, or 12 hours to fit your day." },
  { icon: "hand", title: "Personal Care Support", text: "Gentle help with daily needs, with dignity and respect." },
  { icon: "bus", title: "Transportation To & From", text: "Ride options to and from our center. Ask us for details." },
  { icon: "heart", title: "Companionship", text: "Friendly conversation and company all day." },
  { icon: "clipboard", title: "Care Coordination", text: "We work with your family to plan the right care." },
  { icon: "shield", title: "Safe & Comfortable Environment", text: "A clean, calm space that feels like home." },
];

const SCHEDULE = [
  ["7:00 AM", "Welcome and coffee"],
  ["9:00 AM", "Morning activity: games, crafts, or gentle movement"],
  ["10:30 AM", "Healthy snack and conversation"],
  ["12:00 PM", "Lunch together"],
  ["1:00 PM", "Quiet time: rest, reading, or TV"],
  ["2:30 PM", "Music, art, or a special event"],
  ["4:00 PM", "Afternoon snack"],
  ["5:00 PM", "Relaxing activities and a calm evening"],
  ["7:00 PM", "Goodbye until next time"],
];

const FAQS = [
  { q: "What should I bring?", a: "Please bring any daily medicines in their original bottles, a light sweater, comfortable shoes, and any glasses or hearing aids. [Placeholder answer – the client will confirm.]" },
  { q: "Do you provide meals?", a: "Yes. We plan to serve nutritious meals and snacks during the day. Please tell us about any food allergies or special diets. [Placeholder answer – the client will confirm.]" },
  { q: "Do you offer transportation?", a: "We offer transportation to and from our center. Please call us to ask about rides and costs. [Placeholder answer – the client will confirm.]" },
  { q: "How do I register?", a: "Fill out the Register form on this website, or call us. Our team will call you to confirm your spot. [Placeholder answer – the client will confirm.]" },
  { q: "What are your hours?", a: "We are open every day from 7:00 AM to 7:00 PM. You can choose a 4, 8, or 12 hour day." },
];

export default function Services() {
  return (
    <>
      <section aria-labelledby="services-title" className="bg-cream">
        <div className="wrap py-10 md:py-14">
          <h1 id="services-title" className="h1">
            Services &amp; Pricing
          </h1>
          <p className="lead mt-4 max-w-3xl">Simple daily prices. Caring support. Open every day.</p>
        </div>
      </section>

      <section aria-labelledby="our-services-title" className="section bg-white">
        <div className="wrap">
          <h2 id="our-services-title" className="h2 text-center">
            Our Services
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <IconCard key={s.title} icon={s.icon} title={s.title}>
                {s.text}
              </IconCard>
            ))}
          </ul>
          <PlaceholderNote>Service descriptions are short placeholders. The client will confirm the details.</PlaceholderNote>
        </div>
      </section>

      <section aria-labelledby="day-title" className="section bg-cream">
        <div className="wrap grid items-start gap-10 lg:grid-cols-2">
          <div>
            <h2 id="day-title" className="h2">
              A Day at Montgomery Senior Daycare
            </h2>
            <p className="mt-3 text-lg text-muted">Here is a sample day. Your schedule may be different.</p>
            <ol className="mt-6 space-y-3">
              {SCHEDULE.map(([time, what]) => (
                <li key={time} className="card flex flex-col gap-1 !p-4 sm:flex-row sm:items-center sm:gap-5">
                  <span className="min-w-28 text-xl font-bold text-brand">{time}</span>
                  <span className="text-lg">{what}</span>
                </li>
              ))}
            </ol>
            <PlaceholderNote>This schedule is a sample. The client will replace it.</PlaceholderNote>
          </div>
          {/* PLACEHOLDER PHOTO: replace src/assets/meals.jpg with a real photo */}
          <img
            src={meals}
            width={1200}
            height={800}
            loading="lazy"
            alt="A caring staff member sharing a healthy lunch with a smiling senior woman"
            className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lg lg:sticky lg:top-32"
          />
        </div>
      </section>

      <section aria-labelledby="pricing-title" className="section bg-white">
        <div className="wrap max-w-4xl">
          <h2 id="pricing-title" className="h2 text-center">
            Pricing
          </h2>
          <div className="mt-8 overflow-x-auto rounded-2xl border-2 border-brand">
            <table className="w-full text-left text-lg">
              <caption className="bg-brand px-5 py-3 text-left text-lg font-bold text-white">Daily care packages. Open daily 7:00 AM – 7:00 PM.</caption>
              <thead>
                <tr className="bg-brand-50">
                  <th scope="col" className="px-5 py-3 text-xl">
                    Package
                  </th>
                  <th scope="col" className="px-5 py-3 text-xl">
                    Hours of care
                  </th>
                  <th scope="col" className="px-5 py-3 text-xl">
                    Price per day
                  </th>
                </tr>
              </thead>
              <tbody>
                {PACKAGES.map((p) => (
                  <tr key={p.hours} className="border-t border-black/20">
                    <th scope="row" className="px-5 py-4 text-xl text-brand">
                      {p.label}
                    </th>
                    <td className="px-5 py-4">{p.hours} hours</td>
                    <td className="px-5 py-4 text-2xl font-bold">${p.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-5 flex items-center justify-center gap-2 text-center text-xl font-bold text-brand">
            <Icon name="clock" className="h-6 w-6" />
            Hours of operation: Open daily 7:00 AM – 7:00 PM.
          </p>
          <div className="mt-6 flex flex-col justify-center gap-4 sm:flex-row">
            <Link to="/register" className="btn btn-primary no-underline" style={{ color: "#fff" }}>
              Reserve a Spot
            </Link>
            <CallButton />
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-title" className="section bg-cream">
        <div className="wrap max-w-4xl">
          <h2 id="faq-title" className="h2 text-center">
            Questions Families Ask
          </h2>
          <div className="mt-8">
            <Faq items={FAQS} />
          </div>
        </div>
      </section>

      <CtaBanner title="Have questions? We're happy to help." text="Call us any day between 7 AM and 7 PM." />
    </>
  );
}
