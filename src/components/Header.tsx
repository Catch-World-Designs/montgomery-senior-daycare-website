import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import { CallButton } from "@/components/Contact";
import { Link, useRoute } from "@/lib/router";
import { BUSINESS } from "@/config";

export const NAV: { to: string; label: string; href?: string }[] = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About Us" },
  { to: "/services", label: "Services & Pricing" },
  { to: "/register", label: "Register" },
  { to: "/contact", label: "Contact" },
  // Second homepage: a separate static page built from /home2 (see README).
  { to: "/home2", label: "Home 2", href: "./home2/" },
];

export function AnnouncementBar() {
  return (
    <div className="bg-accent text-white">
      <p className="wrap py-3 text-center text-base font-bold">
        Open House: {BUSINESS.openHouse} <span aria-hidden="true">·</span>
        <span className="sr-only">,</span> Grand Opening {BUSINESS.grandOpening} <span aria-hidden="true">·</span>
        <span className="sr-only">,</span> Come Visit Us!
      </p>
    </div>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      to="/"
      className={`flex items-center gap-3 no-underline ${light ? "text-white hover:text-white" : "text-brand hover:text-brand"}`}
      aria-label="Montgomery Senior Daycare, home page"
    >
      {/* Logo placeholder: replace this circle with the real logo image */}
      <span
        className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-full ${light ? "bg-white text-brand" : "bg-brand text-white"}`}
        aria-hidden="true"
      >
        <Icon name="heart" className="h-8 w-8" />
      </span>
      <span className="text-2xl leading-tight font-bold">Montgomery Senior Daycare</span>
    </Link>
  );
}

export function Header() {
  const { path } = useRoute();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [path]);

  return (
    <header className="border-b border-black/10 bg-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-4 py-4">
        <Logo />
        <div className="flex w-full flex-wrap items-center gap-3 sm:w-auto">
          <CallButton className="flex-1 sm:flex-none" />
          <button
            type="button"
            className="btn btn-outline md:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <Icon name={open ? "close" : "menu"} className="h-6 w-6" />
            Menu
          </button>
        </div>
      </div>

      <nav id="site-nav" aria-label="Main" className={`${open ? "block" : "hidden"} border-t border-black/10 bg-brand-50 md:block`}>
        <ul className="wrap flex flex-col gap-2 py-3 md:flex-row md:flex-wrap md:justify-center md:gap-3">
          {NAV.map((item) => {
            const current = item.to === path;
            const cls = `flex min-h-14 items-center rounded-xl px-5 text-xl font-bold no-underline md:justify-center ${
              current ? "border-b-4 border-accent bg-white text-brand shadow-sm" : "border-b-4 border-transparent text-ink hover:bg-white"
            }`;
            return (
              <li key={item.to}>
                {item.href ? (
                  <a href={item.href} className={cls}>
                    {item.label}
                  </a>
                ) : (
                  <Link to={item.to} aria-current={current ? "page" : undefined} className={cls}>
                    {item.label}
                    {current && <span className="sr-only"> (current page)</span>}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
