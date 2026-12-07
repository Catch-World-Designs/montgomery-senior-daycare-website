import { CtaBanner, IconCard, PlaceholderNote, TourButton } from "@/components/Sections";
import { Icon } from "@/components/Icon";
import { CallButton } from "@/components/Contact";
import activities from "@/assets/activities.jpg";

export default function About() {
  return (
    <>
      <section aria-labelledby="about-title" className="bg-cream">
        <div className="wrap py-10 md:py-14">
          <h1 id="about-title" className="h1">
            About Montgomery Senior Daycare
          </h1>
          <p className="lead mt-4 max-w-3xl">A new adult day center in Albuquerque, built around kindness, comfort, and community.</p>
        </div>
      </section>

      <section aria-labelledby="story-title" className="section bg-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 id="story-title" className="h2">
              Our Story and Mission
            </h2>
            <p className="mt-4 text-lg">
              Montgomery Senior Daycare is a new senior day center on Montgomery Boulevard in Albuquerque. We want every senior who visits to feel welcome, safe, and
              valued.
            </p>
            <p className="text-lg">Our mission is to give seniors a happy day and give families peace of mind.</p>
            <PlaceholderNote>The client will replace the story and mission above with their own words.</PlaceholderNote>
          </div>
          {/* PLACEHOLDER PHOTO: replace src/assets/activities.jpg with a real photo */}
          <img
            src={activities}
            width={1200}
            height={800}
            loading="lazy"
            alt="A smiling senior man and woman enjoying live music together in a bright living room"
            className="aspect-[3/2] w-full rounded-3xl object-cover shadow-lg"
          />
        </div>
      </section>

      <section aria-labelledby="values-title" className="section bg-cream">
        <div className="wrap">
          <h2 id="values-title" className="h2 text-center">
            Our Values
          </h2>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <IconCard icon="hand" title="Care">
              We give kind, patient help every day.
            </IconCard>
            <IconCard icon="heart" title="Companionship">
              No one should feel alone. We make time for friendship.
            </IconCard>
            <IconCard icon="badge" title="Dignity">
              We treat each person with respect and listen first.
            </IconCard>
            <IconCard icon="shield" title="Peace of Mind">
              Families can relax knowing their loved one is safe.
            </IconCard>
          </ul>
        </div>
      </section>

      <section aria-labelledby="team-title" className="section bg-white">
        <div className="wrap">
          <h2 id="team-title" className="h2 text-center">
            Meet Our Team
          </h2>
          <ul className="mt-10 grid gap-6 md:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <li key={n} className="card text-center">
                <span className="mx-auto flex h-28 w-28 items-center justify-center rounded-full bg-brand-50 text-brand" aria-hidden="true">
                  <Icon name="user" className="h-14 w-14" />
                </span>
                <h3 className="h3 mt-4">[Team member name]</h3>
                <p className="mt-1 text-lg font-bold text-ink">[Job title]</p>
                <p className="mt-2 text-lg text-muted">[Short bio goes here. Photo coming soon.]</p>
              </li>
            ))}
          </ul>
          <PlaceholderNote>Team names, photos, and bios will be added by the client. We do not show any staff until they are confirmed.</PlaceholderNote>
        </div>
      </section>

      <section aria-labelledby="license-title" className="section bg-cream">
        <div className="wrap max-w-4xl">
          <h2 id="license-title" className="h2 text-center">
            Licensing and Certifications
          </h2>
          <div className="card mt-8">
            <div className="flex items-start gap-4">
              <Icon name="badge" className="mt-1 h-10 w-10 text-brand" />
              <div>
                <p className="text-lg font-bold">[License type and number – to be confirmed by the client]</p>
                <p className="mt-2 text-lg">[Certifications and training – to be confirmed by the client]</p>
              </div>
            </div>
            <PlaceholderNote>
              No license or certification is claimed on this site yet. The client will add the real details once confirmed.
            </PlaceholderNote>
          </div>
        </div>
      </section>

      <CtaBanner title="Schedule a Tour" text="Come see our space and meet our team. We would love to meet you and your loved one.">
        <TourButton label="Schedule a Tour" variant="light" />
        <CallButton variant="accent" />
      </CtaBanner>
    </>
  );
}
