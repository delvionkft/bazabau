import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { META_PIXEL_ID } from "@/config";

// Marketing cookies (Meta Pixel) load only after explicit consent (GDPR / ePrivacy).
// The choice is stored in localStorage and can be changed any time from the footer.

const STORAGE_KEY = "bb_cookie_consent_v1";
const OPEN_EVENT = "bb:open-cookie-settings";

const readConsent = () => {
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
};

const writeConsent = (value) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, value);
  } catch {
    // Storage unavailable (private mode, sandbox): the choice lasts for this visit only.
  }
};

const loadMetaPixel = () => {
  if (!META_PIXEL_ID || typeof window === "undefined") return;
  if (window.fbq) {
    window.fbq("consent", "grant");
    return;
  }
  const fbq = function (...args) {
    if (fbq.callMethod) {
      fbq.callMethod(...args);
    } else {
      fbq.queue.push(args);
    }
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  if (!window._fbq) window._fbq = fbq;

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  // Only PageView and Lead are sent: no automatic button-click/page-metadata events,
  // which keeps what the cookie policy says true.
  window.fbq("set", "autoConfig", false, META_PIXEL_ID);
  window.fbq("init", META_PIXEL_ID);
  window.fbq("track", "PageView");
};

const revokeMetaPixel = () => {
  if (window.fbq) window.fbq("consent", "revoke");
  const host = window.location.hostname;
  ["_fbp", "_fbc"].forEach((name) => {
    document.cookie = `${name}=; Max-Age=0; path=/`;
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${host.replace(/^www\./, "")}`;
  });
};

/** Report a submitted quote request as a Meta "Lead" conversion (only if consent was given). */
export const trackLead = () => {
  if (window.fbq && readConsent() === "all") window.fbq("track", "Lead");
};

/** Re-open the banner, e.g. from the footer. */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));

export const cookieBannerEnabled = Boolean(META_PIXEL_ID);

const CookieConsent = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!cookieBannerEnabled) return undefined;
    const stored = readConsent();
    if (stored === "all") loadMetaPixel();
    else if (stored !== "necessary") setOpen(true);

    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    return () => window.removeEventListener(OPEN_EVENT, reopen);
  }, []);

  if (!cookieBannerEnabled || !open) return null;

  const choose = (value) => {
    writeConsent(value);
    if (value === "all") loadMetaPixel();
    else revokeMetaPixel();
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Süti beállítások"
      className="fixed inset-x-0 bottom-0 z-[70] p-3 sm:p-4"
      data-testid="cookie-banner"
    >
      <div className="mx-auto max-w-3xl rounded-2xl border border-cyan-100 bg-white p-5 shadow-2xl sm:flex sm:items-center sm:gap-6">
        <p className="text-sm leading-relaxed text-gray-600">
          Sütiket használunk a hirdetéseink méréséhez (Meta Pixel). Ezek csak az Ön hozzájárulásával
          töltődnek be.{" "}
          <Link to="/cookie-szabalyzat" className="font-semibold text-cyan-700 underline underline-offset-2">
            Cookie szabályzat
          </Link>
        </p>
        <div className="mt-4 flex shrink-0 flex-col gap-2 sm:mt-0 sm:flex-row">
          <button
            type="button"
            onClick={() => choose("necessary")}
            className="rounded-full border-2 border-cyan-200 px-5 py-2.5 text-sm font-semibold text-cyan-800 transition-colors hover:border-cyan-400"
            data-testid="cookie-necessary"
          >
            Csak a szükségesek
          </button>
          <button
            type="button"
            onClick={() => choose("all")}
            className="rounded-full bg-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cyan-700"
            data-testid="cookie-accept"
          >
            Elfogadom
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
