import { useSyncExternalStore, type AnchorHTMLAttributes } from "react";

// A tiny hash router: "#/about", "#/?section=interest-form".
// Hash routing keeps the site working as a single static file on any host.

let renavCounter = 0;

function subscribe(cb: () => void) {
  window.addEventListener("hashchange", cb);
  window.addEventListener("app:renav", cb);
  return () => {
    window.removeEventListener("hashchange", cb);
    window.removeEventListener("app:renav", cb);
  };
}

function getSnapshot() {
  return `${window.location.hash}|${renavCounter}`;
}

export type Route = { path: string; section?: string; key: string };

export function useRoute(): Route {
  const key = useSyncExternalStore(subscribe, getSnapshot, () => "|0");
  const hash = key.split("|")[0].replace(/^#/, "") || "/";
  const [rawPath, query = ""] = hash.split("?");
  const params = new URLSearchParams(query);
  let path = rawPath || "/";
  if (!path.startsWith("/")) path = "/" + path;
  return { path, section: params.get("section") || undefined, key };
}

/** A normal link that changes the page. `to` looks like "/about" or "/?section=interest-form". */
export function Link({ to, onClick, children, ...rest }: { to: string } & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const href = "#" + to;
  return (
    <a
      {...rest}
      href={href}
      onClick={(e) => {
        onClick?.(e);
        if (e.defaultPrevented) return;
        // Clicking a link to the exact page we are on does not fire "hashchange",
        // so we ask the router to re-run (scroll to section / top).
        if (window.location.hash === href || (to === "/" && (window.location.hash === "" || window.location.hash === "#/"))) {
          e.preventDefault();
          renavCounter++;
          window.dispatchEvent(new Event("app:renav"));
        }
      }}
    >
      {children}
    </a>
  );
}
