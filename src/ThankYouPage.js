import React from "react";
import { Link, useLocation } from "react-router-dom";
import { m } from "framer-motion";
import { ArrowLeft, CheckCircle, Phone, PhoneCall, MapPin, FileText } from "@phosphor-icons/react";
import { asset, COMPANY, DEMO_MODE } from "@/config";
import usePageMeta from "@/usePageMeta";

// Shown after a successful quote request (the form navigates here with a short summary in
// router state). A dedicated URL also lets ad platforms count it as a conversion page.

const NEXT_STEPS = [
  {
    icon: <PhoneCall size={26} weight="duotone" />,
    title: "Visszahívjuk",
    text: "24 órán belül felhívjuk, és átbeszéljük, pontosan mire van szüksége.",
  },
  {
    icon: <MapPin size={26} weight="duotone" />,
    title: "Helyszíni felmérés",
    text: "Egyeztetett időpontban kimegyünk, és felmérjük a munkát. Díjmentes, kötelezettség nélkül.",
  },
  {
    icon: <FileText size={26} weight="duotone" />,
    title: "Tételes árajánlat",
    text: "A felmérés alapján tételes, fix árajánlatot kap, amiből pontosan látja, mire mennyit költ.",
  },
];

const ThankYouPage = () => {
  usePageMeta("Köszönjük az ajánlatkérést! – Báza-Bau Kft.", { noindex: true });
  const { state } = useLocation();
  const firstName = state?.name ? state.name.trim().split(/\s+/).pop() : "";
  const isDemo = DEMO_MODE || state?.demo;

  return (
    <div className="min-h-screen bg-[#F8FDFF]" data-testid="thank-you-page">
      <div className="bg-gradient-to-r from-[#0C3547] to-[#155E75] pb-16 pt-8 md:pb-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <div className="mb-12 flex items-center justify-between gap-4">
            <Link to="/" className="inline-flex rounded-xl bg-white p-2 shadow-lg" aria-label="Báza-Bau Kft. – főoldal">
              <img src={asset("/img/logo.webp")} alt="Báza-Bau Kft." className="h-12 w-auto" />
            </Link>
            <a
              href={COMPANY.phoneHref}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              <Phone size={16} weight="fill" /> {COMPANY.phone}
            </a>
          </div>

          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-cyan-400/20">
              <CheckCircle size={52} weight="fill" className="text-cyan-300" />
            </div>
            <h1
              className="mb-4 text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
              style={{ fontFamily: "'Outfit', sans-serif" }}
            >
              {isDemo ? "Előnézet – az igény nem lett elküldve" : `Köszönjük${firstName ? `, ${firstName}` : ""}!`}
            </h1>
            <p className="mx-auto max-w-xl text-lg leading-relaxed text-cyan-100/90">
              {isDemo
                ? "Ez a weboldal előnézete, itt az űrlap nem küld adatot. Az éles oldalon ezen a ponton kapja meg a Báza-Bau az igényt e-mailben."
                : "Megkaptuk az igényfelmérését. Kollégánk 24 órán belül visszahívja"}
              {!isDemo && (state?.phone ? <> a <strong className="whitespace-nowrap text-white">{state.phone}</strong> telefonszámon.</> : ".")}
            </p>
            {!isDemo && state?.phone && (
              <p className="mt-3 text-sm text-cyan-200/70">
                Elírta a számot? Hívjon minket bátran: <a href={COMPANY.phoneHref} className="font-semibold text-white underline underline-offset-2">{COMPANY.phone}</a>
              </p>
            )}
          </m.div>
        </div>
      </div>

      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
        {state?.services?.length > 0 && (
          <div className="mb-10 rounded-2xl border border-cyan-100 bg-white p-5 text-sm text-gray-600 shadow-sm" data-testid="thank-you-summary">
            <span className="font-semibold text-cyan-900">Amire ajánlatot kért: </span>
            {state.services.join(", ")}
          </div>
        )}

        <h2 className="mb-6 text-2xl font-bold text-cyan-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Mi történik ezután?
        </h2>
        <ol className="space-y-4">
          {NEXT_STEPS.map((step, index) => (
            <li key={step.title} className="flex gap-4 rounded-2xl border border-cyan-100 bg-white p-5 shadow-sm">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                {step.icon}
              </div>
              <div>
                <h3 className="font-bold text-cyan-900">
                  {index + 1}. {step.title}
                </h3>
                <p className="mt-1 text-gray-600">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <a href={COMPANY.phoneHref} className="btn-green inline-flex items-center justify-center gap-2 text-center">
            <Phone size={18} weight="fill" /> Sürgős? Hívjon most
          </a>
          <Link to="/" className="btn-green-outline inline-flex items-center justify-center gap-2 text-center" data-testid="thank-you-home">
            <ArrowLeft size={18} /> Vissza a főoldalra
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ThankYouPage;
