import { CallButton } from "@/components/Contact";
import { CtaBanner } from "@/components/Sections";

export default function AccessibilityStatement() {
  return (
    <>
      <section aria-labelledby="a11y-title" className="bg-cream">
        <div className="wrap py-10 md:py-14">
          <h1 id="a11y-title" className="h1">
            Accessibility Statement
          </h1>
          <p className="lead mt-4 max-w-3xl">Everyone should be able to use our website.</p>
        </div>
      </section>

      <section aria-label="Our accessibility commitment" className="section bg-white">
        <div className="wrap max-w-3xl">
          <h2 className="h2">Our Promise</h2>
          <p className="mt-4 text-lg">
            Montgomery Senior Daycare wants this website to be easy to read and use. We aim to follow the Web Content Accessibility Guidelines (WCAG) 2.1, Level AA.
          </p>
          <h2 className="h2 mt-10">What We Offer</h2>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-lg">
            <li>Text size buttons (A, A+, A++) at the top of every page.</li>
            <li>A high contrast mode with a black background.</li>
            <li>A button that reads the page aloud.</li>
            <li>A reduce motion switch and a highlight links switch.</li>
            <li>Full keyboard use with a clear focus outline, and a “Skip to main content” link.</li>
            <li>Large buttons and form fields, with plain-language error messages.</li>
          </ul>
          <p className="mt-4 text-lg">Your choices are saved on your device for your next visit.</p>
          <h2 className="h2 mt-10">Need Help or Found a Problem?</h2>
          <p className="mt-4 text-lg">
            If anything on this website is hard to use, please call us. We will help you by phone, and we will work to fix the problem.
          </p>
          <div className="mt-6">
            <CallButton />
          </div>
        </div>
      </section>

      <CtaBanner title="Have questions? We're happy to help." text="Call us any day between 7 AM and 7 PM." />
    </>
  );
}
