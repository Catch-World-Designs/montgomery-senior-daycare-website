export type PageMeta = { title: string; description: string; h1Hint?: string };

export const PAGE_META: Record<string, PageMeta> = {
  "/": {
    title: "Senior Day Care Albuquerque | Montgomery Senior Daycare",
    description:
      "Montgomery Senior Daycare is a safe, caring adult day care in Albuquerque, NM. Flexible daytime care for seniors, meals, activities. Open daily 7 AM – 7 PM. Call 505-235-3135.",
  },
  "/about": {
    title: "About Us | Adult Day Care Albuquerque | Montgomery Senior Daycare",
    description:
      "Learn about Montgomery Senior Daycare, a new senior daycare near you in Albuquerque. Our story, our values of care, companionship, dignity, and peace of mind.",
  },
  "/services": {
    title: "Services & Pricing | Senior Daycare Near Me | Albuquerque",
    description:
      "Adult day care services and prices in Albuquerque: 4 hours $50, 8 hours $80, 12 hours $100. Meals, activities, personal care, and more. Open daily 7 AM – 7 PM.",
  },
  "/register": {
    title: "Reserve a Spot | Senior Day Care Albuquerque | Montgomery Senior Daycare",
    description:
      "Send a registration request for adult day care in Albuquerque. Choose a date and a 4, 8, or 12 hour package. Our team will call you to confirm.",
  },
  "/contact": {
    title: "Contact & Visit Us | Adult Day Care on Montgomery Blvd Albuquerque",
    description:
      "Visit Montgomery Senior Daycare at 6921 Montgomery Blvd NE, Albuquerque, NM 87109. Open daily 7 AM – 7 PM. Call 505-235-3135 or request a tour.",
  },
  "/accessibility": {
    title: "Accessibility Statement | Montgomery Senior Daycare",
    description:
      "Our accessibility statement. Montgomery Senior Daycare works to make this website easy to use for everyone. Call 505-235-3135 for help.",
  },
};

export function applySeo(path: string) {
  const meta = PAGE_META[path] ?? PAGE_META["/"];
  document.title = meta.title;
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", "description");
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", meta.description);
  const set = (prop: string, value: string) => {
    document.querySelector(`meta[property="${prop}"]`)?.setAttribute("content", value);
  };
  set("og:title", meta.title);
  set("og:description", meta.description);
}
