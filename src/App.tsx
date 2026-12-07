import { useEffect, useRef } from "react";
import { AccessibilityToolbar } from "@/components/AccessibilityToolbar";
import { AnnouncementBar, Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileBar } from "@/components/MobileBar";
import { useRoute } from "@/lib/router";
import { SettingsProvider, useSettings } from "@/lib/settings";
import { applySeo } from "@/lib/seo";
import { trackCallClick } from "@/lib/track";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Services from "@/pages/Services";
import Register from "@/pages/Register";
import Contact from "@/pages/Contact";
import AccessibilityStatement from "@/pages/Accessibility";

const PAGES: Record<string, () => React.ReactElement> = {
  "/": Home,
  "/about": About,
  "/services": Services,
  "/register": Register,
  "/contact": Contact,
  "/accessibility": AccessibilityStatement,
};

function Shell() {
  const route = useRoute();
  const { settings } = useSettings();
  const first = useRef(true);
  const Page = PAGES[route.path] ?? Home;
  const pageKey = PAGES[route.path] ? route.path : "/";

  // Track every click on a phone link, anywhere on the site.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href^="tel:"]');
      if (a) trackCallClick();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // New page: update title/description, then scroll and move focus so everyone knows the page changed.
  useEffect(() => {
    applySeo(pageKey);
    const smooth = !settings.reduceMotion;
    const t = window.setTimeout(() => {
      const wasFirst = first.current;
      first.current = false;
      if (route.section) {
        const el = document.getElementById(route.section);
        if (el) {
          el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
          const target = el.querySelector<HTMLElement>("h1, h2") ?? el;
          target.setAttribute("tabindex", "-1");
          target.focus({ preventScroll: true });
          return;
        }
      }
      if (wasFirst) return; // keep the skip link as the first Tab stop on first load
      window.scrollTo({ top: 0, behavior: "auto" });
      const h1 = document.querySelector<HTMLElement>("main h1");
      if (h1) {
        h1.setAttribute("tabindex", "-1");
        h1.focus({ preventScroll: true });
      }
    }, 0);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [route.key]);

  const skip = (e: React.MouseEvent) => {
    e.preventDefault();
    const main = document.getElementById("main-content");
    main?.focus();
    main?.scrollIntoView({ behavior: "auto" });
  };

  return (
    <>
      <a
        href="#main-content"
        onClick={skip}
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-6 focus:py-4 focus:text-xl focus:font-bold focus:text-brand"
      >
        Skip to main content
      </a>
      <AccessibilityToolbar />
      <AnnouncementBar />
      <Header />
      <main id="main-content" tabIndex={-1}>
        <Page />
      </main>
      <Footer />
      <MobileBar />
    </>
  );
}

export default function App() {
  return (
    <SettingsProvider>
      <Shell />
    </SettingsProvider>
  );
}
