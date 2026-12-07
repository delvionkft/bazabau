// Central site configuration. Values can be overridden with REACT_APP_* environment
// variables (Vercel → Project → Settings → Environment Variables). The defaults below
// are the live production values, so the site also works with zero configuration.
// None of these are secrets: they are all visible in the browser anyway.

const env = process.env;

// "" on Vercel, "." for the relative-path artifact build.
const PUBLIC_URL = env.PUBLIC_URL || "";

/** Prefix a /public asset path so it works both at the domain root and from a relative build. */
// In the preview build PUBLIC_URL is "." (relative). Resolve it against the page, because a relative
// url() handed to CSS through a custom property would otherwise resolve against the stylesheet's folder.
export const asset = (path) => {
  const url = `${PUBLIC_URL}${path}`;
  return url.startsWith(".") && typeof document !== "undefined" ? new URL(url, document.baseURI).href : url;
};

/** Preview mode (Claude artifact): the quote form is shown but never sends anything. */
export const DEMO_MODE = env.REACT_APP_DEMO_MODE === "true";

/** "memory" for the artifact build (no real URLs there), otherwise normal browser routing. */
export const ROUTER_MODE = env.REACT_APP_ROUTER === "memory" ? "memory" : "browser";

export const EMAILJS = {
  serviceId: env.REACT_APP_EMAILJS_SERVICE_ID || "service_bizxbg7",
  templateId: env.REACT_APP_EMAILJS_TEMPLATE_ID || "template_an3aroj",
  publicKey: env.REACT_APP_EMAILJS_PUBLIC_KEY || "6A-DsULafdeZHhGG6",
};

// An explicitly empty value ("") disables the pixel and the cookie banner.
export const META_PIXEL_ID =
  env.REACT_APP_META_PIXEL_ID !== undefined ? env.REACT_APP_META_PIXEL_ID : "922200584024837";

export const COMPANY = {
  name: "Báza-Bau Kft.",
  legalName: "BÁZA-BAU Kft.",
  phone: "+36 70 260 2689",
  phoneHref: "tel:+36702602689",
  email: "baza.bau.kft@gmail.com",
  seat: "8200 Veszprém, Tizenháromváros tér 1155 hrsz.",
  taxNumber: "29029367-2-19",
  registrationNumber: "19 09 525415",
};
