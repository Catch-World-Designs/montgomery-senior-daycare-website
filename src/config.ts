// Central place for business details. Edit here and every page updates.

export const BUSINESS = {
  name: "Montgomery Senior Daycare",
  phoneDisplay: "505-235-3135",
  phoneTel: "tel:+15052353135",
  streetAddress: "6921 Montgomery Boulevard Northeast",
  cityStateZip: "Albuquerque, NM 87109",
  fullAddress: "6921 Montgomery Boulevard Northeast, Albuquerque, NM 87109",
  hours: "Open daily 7:00 AM – 7:00 PM",
  hoursShort: "7 AM – 7 PM",
  // TODO: put the client's real email address here (for example "hello@yourdomain.com").
  // While this is empty, the site shows a clear placeholder instead of an email link.
  email: "",
  emailPlaceholder: "[CLIENT EMAIL]",
  openHouse: "December 15 – January 1",
  grandOpening: "January 2027",
  mapQuery: "6921 Montgomery Blvd NE, Albuquerque, NM 87109",
};

/**
 * FORM DELIVERY
 * Forms are sent to the client's email through a form service.
 * Example using FormSubmit (free):  https://formsubmit.co/ajax/YOUR-EMAIL
 * Paste the full address below once the client email is known.
 * While this is empty, forms show the success message but nothing is sent
 * (a warning is written to the browser console).
 */
export const FORM_ENDPOINT = "";

// TODO: link to the real printable PDF form once the client provides it.
export const PRINTABLE_FORM_URL = "#";

export const PACKAGES = [
  { hours: 4, price: 50, value: "4 Hours – $50", label: "4 Hours", blurb: "A short visit. Good for a morning or afternoon out." },
  { hours: 8, price: 80, value: "8 Hours – $80", label: "8 Hours", blurb: "A full day of activities, meals, and company." },
  { hours: 12, price: 100, value: "12 Hours – $100", label: "12 Hours", blurb: "Our longest day. Good for long work days and busy families." },
];

export const POINTS_OF_INTEREST = [
  "Social Activities",
  "Music & Cultural Arts",
  "Nutritious Meals & Snacks",
  "Spa Days",
  "Flexible Daytime Options",
  "Personal Care Support",
  "Transportation To & From",
  "Companionship",
  "Care Coordination",
  "Safe & Comfortable Environment",
];
