import React, { useState, useEffect, useRef } from "react";
import "@/App.css";
import { BrowserRouter, MemoryRouter, Routes, Route, Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { m, LazyMotion, domAnimation, useScroll, useTransform, useInView, useSpring, AnimatePresence, MotionConfig } from "framer-motion";
import CookiePolicy from "./CookiePolicy";
import PrivacyPolicy from "./PrivacyPolicy";
import ThankYouPage from "./ThankYouPage";
import usePageMeta from "./usePageMeta";
import CookieConsent, { trackLead, openCookieSettings, cookieBannerEnabled } from "./CookieConsent";
import { asset, DEMO_MODE, ROUTER_MODE, EMAILJS, COMPANY } from "./config";
import {
  House,
  Wrench,
  Buildings,
  PaintBrush,
  Wall,
  Shield,
  Users,
  Clock,
  FileText,
  Trophy,
  Camera,
  Phone,
  Envelope,
  MapPin,
  List,
  X,
  ArrowRight,
  CaretRight,
  CheckCircle,
  Star,
  Ruler,
  CurrencyCircleDollar,
  CalendarCheck,
  Handshake,
  HardHat,
  Target,
  PhoneCall,
  Calculator,
  ChatCircleDots,
  CaretUp
} from "@phosphor-icons/react";

// Images (all self-hosted in /public)
const IMAGES = {
  logo: asset("/img/logo.webp"),
  hero: asset("/img/hero-1400.webp"),
  heroSmall: asset("/img/hero-800.webp"),
  portfolio1: asset("/img/ref2.webp"),
  portfolio2: asset("/img/ref1.webp"),
  portfolio3: asset("/img/ref3.webp"),
  portfolio4: asset("/img/ref5.webp")
};

// Animated Counter Component
const AnimatedCounter = ({ value, suffix = "", prefix = "" }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const spring = useSpring(0, { mass: 0.8, stiffness: 75, damping: 15 });
  const display = useTransform(spring, (current) => Math.round(current));
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      spring.set(parseInt(value));
    }
  }, [isInView, spring, value]);

  useEffect(() => {
    const unsubscribe = display.on("change", (latest) => {
      setDisplayValue(latest);
    });
    return unsubscribe;
  }, [display]);

  return (
    <span ref={ref} className="stat-number-green">
      {prefix}{displayValue}{suffix}
    </span>
  );
};

// Section Reveal Animation
const SectionReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <m.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </m.div>
  );
};

// Scroll Progress Bar
const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  
  return (
    <m.div
      className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-teal-500 to-sky-500 origin-left z-[60]"
      style={{ scaleX }}
      data-testid="scroll-progress-bar"
    />
  );
};

// Floating Action Buttons (Smart Functions)
const FloatingActions = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      {/* Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <m.button
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            onClick={scrollToTop}
            className="fixed bottom-4 right-4 z-40 w-10 h-10 md:w-12 md:h-12 bg-cyan-600 text-white rounded-full shadow-lg flex items-center justify-center hover:bg-cyan-700 transition-colors"
            aria-label="Vissza az oldal tetejére"
            data-testid="scroll-to-top"
          >
            <CaretUp size={20} weight="bold" />
          </m.button>
        )}
      </AnimatePresence>

      {/* Pulsing Call Button */}
      <a
        href="tel:+36702602689"
        className="call-btn-pulse fixed bottom-4 left-4 z-40"
        data-testid="call-button"
      >
        <span className="call-btn-ring" />
        <span className="call-btn-ring call-btn-ring-2" />
        <span className="call-btn-inner">
          <Phone size={22} weight="fill" />
        </span>
        <span className="call-btn-label">Hívjon most!</span>
      </a>

      {/* Quick Calculator Floating Button - hidden on small mobile */}
      <m.a
        href="#ajanlatkerem"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-16 md:bottom-20 left-4 z-40 w-10 h-10 md:w-14 md:h-14 bg-cyan-500 text-white rounded-full shadow-lg hidden sm:flex items-center justify-center hover:bg-cyan-600 transition-colors"
        aria-label="Ajánlatkérés"
        data-testid="quick-calculator"
      >
        <Calculator size={20} />
      </m.a>
    </>
  );
};

// Header Component
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#szolgaltatasok", label: "Szolgáltatások" },
    { href: "#rolunk", label: "Rólunk" },
    { href: "#referenciak", label: "Referenciák" },
    { href: "#folyamat", label: "Folyamat" },
    { href: "#kapcsolat", label: "Kapcsolat" },
  ];

  return (
    <>
      <m.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "glass-light shadow-lg py-3" : "bg-transparent py-5"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="container-premium flex items-center justify-between">
          <a href="#hero" className="flex items-center">
            <img src={IMAGES.logo} alt="Báza-Bau Kft." className="h-12 sm:h-16 md:h-20 lg:h-24 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link, index) => (
              <m.a
                key={link.href}
                href={link.href}
                className="nav-link-eco"
                data-testid={`nav-link-${index}`}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
              >
                {link.label}
              </m.a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a href="#ajanlatkerem" className="btn-green btn-compact inline-flex items-center justify-center gap-2 whitespace-nowrap" data-testid="nav-cta-button">
              Ajánlatkérés
              <ArrowRight weight="bold" size={18} />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-cyan-800"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Menü megnyitása"
            aria-expanded={mobileMenuOpen}
            data-testid="mobile-menu-button"
          >
            <List size={28} weight="bold" />
          </button>
        </div>
      </m.header>

      {/* Mobile Menu */}
      <div 
        className={`mobile-menu-overlay ${mobileMenuOpen ? "active" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`mobile-menu-panel ${mobileMenuOpen ? "active" : ""}`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-10">
            <img src={IMAGES.logo} alt="Báza-Bau" className="h-16" loading="lazy" decoding="async" />
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="text-cyan-800 p-2"
              aria-label="Menü bezárása"
              data-testid="close-mobile-menu"
            >
              <X size={28} weight="bold" />
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-cyan-800 text-xl font-medium border-b border-cyan-100 pb-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#ajanlatkerem"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-green mt-4 flex w-full items-center justify-center gap-2"
              data-testid="mobile-cta-button"
            >
              Ajánlatkérés
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};

// Hero Section - Eco Friendly
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);

  return (
    <section
      id="hero"
      className="hero-eco relative"
      style={{ "--hero-sm": `url('${IMAGES.heroSmall}')`, "--hero-lg": `url('${IMAGES.hero}')` }}
    >
      <m.div className="hero-bg-image-eco" style={{ y }} />
      <div className="hero-overlay-eco" />
      
      {/* Decorative elements - hidden on mobile */}
      <div className="absolute top-32 right-20 opacity-20 animate-float hidden md:block">
        <House size={80} weight="duotone" className="text-cyan-500" />
      </div>
      <div className="absolute bottom-40 left-10 opacity-15 animate-float hidden md:block" style={{ animationDelay: '1s' }}>
        <Buildings size={100} weight="duotone" className="text-cyan-600" />
      </div>
      
      <div className="container-premium relative z-10 py-24 md:py-32 lg:py-0">
        <m.div 
          className="max-w-3xl"
        >
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center gap-4 mb-6"
          >
            <div className="eco-badge">
              <HardHat size={18} weight="fill" />
              Generálkivitelezés & Felújítás
            </div>
            <div className="eco-badge">
              <MapPin size={18} weight="fill" />
              Egész Magyarországon
            </div>
          </m.div>
          
          <m.h1
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-cyan-900 mb-6 md:mb-8 leading-[1.1]"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Építünk, amiben<br />
            <span className="text-gradient-green">élni jó</span>
          </m.h1>

          <m.p
            className="text-base md:text-lg lg:text-xl text-gray-600 mb-8 md:mb-10 max-w-lg leading-relaxed"
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5, delay: 0.05 }}
          >
            Prémium kivitelezés családoknak. Házépítés, felújítás, bővítés — 
            határidőre, fix áron, kulcsrakész állapotban.
          </m.p>

          <m.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <a href="#ajanlatkerem" className="btn-green text-base inline-flex items-center justify-center gap-2 whitespace-nowrap" data-testid="hero-cta-button">
              Ingyenes Ajánlatkérés
              <ArrowRight weight="bold" size={20} />
            </a>
            <a href="#referenciak" className="btn-green-outline text-base inline-flex items-center justify-center gap-2 whitespace-nowrap" data-testid="hero-secondary-button">
              Referenciáink
            </a>
          </m.div>
          
          {/* Feature Pills */}
          <m.div
            className="flex flex-wrap gap-2 md:gap-3 mt-8 md:mt-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {[
              { icon: <Shield size={14} />, text: "5 év garancia" },
              { icon: <Clock size={14} />, text: "Kötbéres határidő" },
              { icon: <FileText size={14} />, text: "Fix áras szerződés" },
            ].map((item, idx) => (
              <span key={idx} className="flex items-center gap-1.5 text-xs md:text-sm text-cyan-700 bg-white/80 px-3 py-1.5 md:px-4 md:py-2 rounded-full border border-cyan-200">
                {item.icon}
                {item.text}
              </span>
            ))}
          </m.div>
        </m.div>

        {/* Remove floating card from here - it was overlapping with text */}
      </div>

      {/* Scroll Indicator */}
      <m.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="text-xs text-cyan-600 mb-2 tracking-widest uppercase text-center">Görgessen</div>
        <div className="scroll-indicator-line-green" />
      </m.div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    // Offer terms the company commits to (also stated in the form and the FAQ) – not past statistics.
    { value: "24", suffix: " óra", label: "Visszahívás", sublabel: "az igény beérkezésétől", icon: <PhoneCall size={28} weight="duotone" />, accent: "from-cyan-400 to-sky-400" },
    { value: "0", suffix: " Ft", label: "Felmérés és ajánlat", sublabel: "díjmentes, kötelezettség nélkül", icon: <Ruler size={28} weight="duotone" />, accent: "from-teal-400 to-cyan-400" },
    { value: "1", suffix: "", label: "Kapcsolattartó", sublabel: "a felméréstől az átadásig", icon: <Handshake size={28} weight="duotone" />, accent: "from-sky-400 to-teal-400" },
    { value: "5", suffix: " év", label: "Garancia", sublabel: "az elvégzett munkára", icon: <Shield size={28} weight="duotone" />, accent: "from-cyan-300 to-sky-500" },
  ];

  return (
    <section className="stats-section-dark relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-[0.04]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 0L40 20L20 40L0 20Z' fill='%23ffffff' fill-opacity='0.4'/%3E%3C/svg%3E")`,
        backgroundSize: '40px 40px'
      }} />
      {/* Floating glow orbs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl" />
      
      <div className="container-premium relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <SectionReveal key={index} delay={index * 0.12}>
              <m.div 
                className="stats-glass-card group"
                whileHover={{ y: -6, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                data-testid={`stat-card-${index}`}
              >
                {/* Accent top line */}
                <div className={`h-1 w-full bg-gradient-to-r ${stat.accent} rounded-t-2xl`} />
                
                <div className="p-5 md:p-7">
                  {/* Icon */}
                  <m.div 
                    className={`w-11 h-11 md:w-13 md:h-13 rounded-xl bg-gradient-to-br ${stat.accent} flex items-center justify-center text-white mb-4 shadow-lg`}
                    whileHover={{ rotate: 8, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    {stat.icon}
                  </m.div>
                  
                  {/* Number */}
                  <div className="mb-1">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  
                  {/* Label */}
                  <div className="text-white/90 font-semibold text-sm md:text-base tracking-wide" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {stat.label}
                  </div>
                  <div className="text-cyan-300/60 text-xs mt-1 tracking-wide">
                    {stat.sublabel}
                  </div>
                </div>
              </m.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// Problem/Solution Section
const ProblemSolutionSection = () => {
  const problems = [
    { icon: <CurrencyCircleDollar size={24} />, text: "Rejtett költségek és utólagos felárak" },
    { icon: <Clock size={24} />, text: "Csúszó határidők, elhúzódó felújítás" },
    { icon: <Users size={24} />, text: "Koordinálatlan alvállalkozók" },
    { icon: <Shield size={24} />, text: "Garancia nélküli, szavatossági problémák" },
  ];

  const solutions = [
    { icon: <FileText size={24} />, text: "Tételes, fix árajánlat — módosítás nélkül" },
    { icon: <CalendarCheck size={24} />, text: "Szerződéses határidő kötbérrel" },
    { icon: <HardHat size={24} />, text: "Egy felelős generálkivitelező az elejétől a végéig" },
    { icon: <Shield size={24} />, text: "5 év garancia az elvégzett munkára" },
  ];

  return (
    <section id="rolunk" className="section-green-light leaf-pattern">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="eco-badge mx-auto mb-4">
              <Target size={18} weight="fill" />
              Miért más a Báza-Bau?
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-cyan-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Az építkezés nem állíthatja meg<br />
              <span className="text-gradient-green">az otthonát</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Problems */}
          <SectionReveal delay={0.2}>
            <div className="problem-card h-full">
              <h3 className="text-xl font-bold text-red-700 mb-8 flex items-center gap-3">
                <X size={24} weight="bold" className="text-red-500" />
                Amitől minden építtető tart
              </h3>
              <div className="space-y-5">
                {problems.map((problem, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center text-red-500 flex-shrink-0">
                      {problem.icon}
                    </div>
                    <span className="text-gray-700 font-medium">{problem.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Solutions */}
          <SectionReveal delay={0.3}>
            <div className="solution-card h-full">
              <h3 className="text-xl font-bold text-cyan-700 mb-8 flex items-center gap-3">
                <CheckCircle size={24} weight="fill" className="text-cyan-600" />
                Amit a Báza-Bau garantál
              </h3>
              <div className="space-y-5">
                {solutions.map((solution, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-cyan-200 rounded-xl flex items-center justify-center text-cyan-700 flex-shrink-0">
                      {solution.icon}
                    </div>
                    <span className="text-gray-700 font-medium">{solution.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};

// Services Section - Redesigned with Bento Grid
const ServicesSection = () => {
  const [activeService, setActiveService] = useState(0);
  
  const services = [
    {
      icon: <House size={36} weight="duotone" />,
      title: "Kulcsrakész Házépítés",
      description: "Családi házak, ikerházak, sorházak tervezése és kulcsrakész kivitelezése az alapoktól a beköltözésig.",
      badge: "Kulcsrakész",
      features: ["Családi ház", "Ikerház", "Sorház"],
      image: asset("/img/szolgaltatas-1.webp"),
      color: "from-cyan-500 to-sky-600"
    },
    {
      icon: <Wrench size={36} weight="duotone" />,
      title: "Lakásfelújítás & Átalakítás",
      description: "Teljes körű lakás- és házfelújítás, térátalakítás, fürdőszoba és konyha korszerűsítés.",
      badge: "Népszerű",
      features: ["Lakásfelújítás", "Fürdőszoba", "Konyha"],
      image: asset("/img/szolgaltatas-2.webp"),
      color: "from-sky-500 to-cyan-600"
    },
    {
      icon: <Wall size={36} weight="duotone" />,
      title: "Tetőfelújítás & Tetőcsere",
      description: "Komplett tetőcsere, tetőjavítás, cserepezés, bádogos munka és tetőszigetelés.",
      badge: "Szakértő",
      features: ["Tetőcsere", "Cserepezés", "Bádogos munka"],
      image: asset("/img/szolgaltatas-3.webp"),
      color: "from-cyan-600 to-sky-500"
    },
    {
      icon: <Buildings size={36} weight="duotone" />,
      title: "Bővítés & Hozzáépítés",
      description: "Meglévő otthonok bővítése, emeletráépítés, garázs, terasz és melléképületek.",
      badge: "Teljes körű",
      features: ["Emeletráépítés", "Garázs", "Terasz"],
      image: asset("/img/szolgaltatas-4.webp"),
      color: "from-sky-600 to-cyan-500"
    },
    {
      icon: <PaintBrush size={36} weight="duotone" />,
      title: "Belsőépítészet & Burkolás",
      description: "Komplett belsőépítészet, burkolás, festés, gipszkartonozás, parkettázás — egy kivitelezőtől.",
      badge: "Komplex",
      features: ["Burkolás", "Festés", "Gipszkarton"],
      image: asset("/img/szolgaltatas-5.webp"),
      color: "from-cyan-500 to-sky-600"
    },
    {
      icon: <Shield size={36} weight="duotone" />,
      title: "Szigetelés & Energetika",
      description: "Épület-energetikai korszerűsítés, homlokzati szigetelés, nyílászáró csere.",
      badge: "Megtakarítás",
      features: ["Hőszigetelés", "Homlokzat", "Nyílászáró csere"],
      image: asset("/img/szolgaltatas-6.webp"),
      color: "from-sky-500 to-cyan-600"
    }
  ];

  return (
    <section id="szolgaltatasok" className="section-white overflow-hidden">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="eco-badge mx-auto mb-4">
              <Wrench size={18} weight="fill" />
              Szolgáltatásaink
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-cyan-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Minden építési igényre<br />
              <span className="text-gradient-green">profi megoldás</span>
            </h2>
          </div>
        </SectionReveal>

        {/* Bento Grid Layout */}
        <div className="grid lg:grid-cols-3 gap-4 md:gap-6" style={{ minWidth: 0 }}>
          {/* Left Column - Service List - horizontal scroll on mobile */}
          <div className="lg:col-span-1 order-2 lg:order-1 min-w-0 overflow-hidden">
            <div className="flex lg:flex-col gap-2 md:gap-3 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0 scrollbar-hide">
              {services.map((service, index) => (
                <m.button
                  key={index}
                  onClick={() => setActiveService(index)}
                  className={`flex-shrink-0 lg:flex-shrink lg:w-full text-left p-3 md:p-4 rounded-xl transition-all duration-300 flex items-center gap-3 md:gap-4 ${
                    activeService === index 
                      ? 'bg-cyan-600 text-white shadow-lg' 
                      : 'bg-white border border-cyan-100 text-cyan-800 hover:border-cyan-300 hover:shadow-md'
                  }`}
                  whileTap={{ scale: 0.98 }}
                  data-testid={`service-tab-${index}`}
                >
                  <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center transition-all ${
                    activeService === index 
                      ? 'bg-white/20 text-white' 
                      : 'bg-cyan-100 text-cyan-600'
                  }`}>
                    {React.cloneElement(service.icon, { size: 24 })}
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="font-semibold text-xs md:text-sm truncate">{service.title}</h3>
                    <span className={`text-xs ${activeService === index ? 'text-cyan-200' : 'text-cyan-500'} hidden md:block`}>
                      {service.badge}
                    </span>
                  </div>
                  <CaretRight 
                    size={16} 
                    weight="bold" 
                    className={`transition-transform hidden lg:block ${activeService === index ? 'rotate-90' : ''}`}
                  />
                </m.button>
              ))}
            </div>
          </div>

          {/* Right Column - Active Service Detail */}
          <div className="lg:col-span-2 order-1 lg:order-2 min-w-0 overflow-hidden">
            <AnimatePresence mode="wait">
              <m.div
                key={activeService}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-2xl md:rounded-3xl border border-cyan-100 overflow-hidden shadow-xl"
              >
                {/* Image */}
                <div className="relative h-48 md:h-64 overflow-hidden">
                  <m.img 
                    loading="lazy"
                    decoding="async"
                    src={services[activeService].image} 
                    alt={services[activeService].title}
                    className="w-full h-full object-cover"
                    initial={{ scale: 1.1 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.5 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  {/* Badge on Image */}
                  <div className="absolute top-4 left-4">
                    <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-white text-sm font-semibold bg-gradient-to-r ${services[activeService].color}`}>
                      <Star size={16} weight="fill" />
                      {services[activeService].badge}
                    </span>
                  </div>
                  
                  {/* Title on Image */}
                  <div className="absolute bottom-4 left-6 right-6">
                    <h3 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {services[activeService].title}
                    </h3>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 md:p-8">
                  <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6 line-clamp-3 md:line-clamp-none">
                    {services[activeService].description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-2 md:gap-3 mb-6">
                    {services[activeService].features.map((feature, idx) => (
                      <m.span
                        key={idx}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.1 }}
                        className="flex items-center gap-1.5 md:gap-2 bg-cyan-50 text-cyan-700 px-3 md:px-4 py-1.5 md:py-2 rounded-full text-xs md:text-sm font-medium"
                      >
                        <CheckCircle size={16} weight="fill" />
                        {feature}
                      </m.span>
                    ))}
                  </div>

                  {/* CTA */}
                  <a href="#ajanlatkerem" className="btn-green inline-flex items-center justify-center gap-2 whitespace-nowrap">
                    Ajánlatot kérek
                    <ArrowRight weight="bold" size={18} />
                  </a>
                </div>
              </m.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};

// USP Section - Interactive Smart Version
const USPSection = () => {
  const [expandedCard, setExpandedCard] = useState(null);
  const [hoveredCard, setHoveredCard] = useState(null);
  const [showSavings, setShowSavings] = useState(false);

  const usps = [
    { 
      icon: <Clock size={32} weight="duotone" />, 
      title: "Kötbéres Határidő", 
      desc: "Ha csúszunk, mi fizetünk — szerződésben",
      details: "Minden nap késésért napi kötbért vállalunk szerződésben. Egy család nem engedheti meg, hogy a költözés heteket csússzon — nálunk nem fog.",
      stat: "Kötbér",
      statLabel: "csúszás esetén",
      savings: { amount: "Tervezhető", desc: "Biztos dátum, amihez igazodhat" },
      color: "from-sky-500 to-cyan-600"
    },
    { 
      icon: <Shield size={32} weight="duotone" />, 
      title: "Lakható Marad az Otthona", 
      desc: "Dolgozunk, miközben Ön otthon van",
      details: "Lakásfelújítás, házátalakítás? Úgy szervezzük a munkát, hogy a mindennapi élete zavartalanul folytatódhasson. Szakaszolás, hétvégi munka, zajcsökkentés — megoldjuk.",
      stat: "Szakaszos",
      statLabel: "kivitelezés",
      savings: { amount: "Zavartalanabb", desc: "Egyeztetett ütemezés, szakaszolt munka" },
      color: "from-cyan-500 to-sky-600"
    },
    { 
      icon: <FileText size={32} weight="duotone" />, 
      title: "Fix Áras Szerződés", 
      desc: "Amiben megegyeztünk, annyi — rejtett költségek nélkül",
      details: "Részletes, tételes árajánlat, fix végösszeg. Nincs 'előre nem látható költség' meglepetés. Tervezhető büdzsé, átlátható számlázás — ahogy egy családnak kell.",
      stat: "0 Ft",
      statLabel: "Rejtett költség",
      savings: { amount: "Kiszámítható", desc: "Nincs utólagos felár" },
      color: "from-teal-500 to-cyan-600"
    },
    { 
      icon: <Ruler size={32} weight="duotone" />, 
      title: "Komplex Engedélyeztetés", 
      desc: "Intézzük az összes papírmunkát Ön helyett",
      details: "Építési engedély, tervrajz, statika, hatósági egyeztetés — mindet mi intézzük. Ön csak a kulcsot veszi át a kész otthonnál.",
      stat: "100%",
      statLabel: "Ügyintézés",
      savings: { amount: "Kevesebb utánajárás", desc: "Papírmunka egy kézben" },
      color: "from-cyan-600 to-teal-500"
    },
    { 
      icon: <Users size={32} weight="duotone" />, 
      title: "Dedikált Projektmenedzser", 
      desc: "Egy ember, aki mindenre válaszol",
      details: "Minden projekthez saját projektmenedzsert rendelünk, aki az Ön egyetlen kapcsolattartója. Nem kell 5 alvállalkozót hívogatnia — egy telefonhívás, és minden megoldódik.",
      stat: "1",
      statLabel: "Kapcsolattartó",
      savings: { amount: "Egyszerűbb", desc: "Kommunikáció, kevesebb stressz" },
      color: "from-sky-600 to-cyan-500"
    },
    { 
      icon: <Camera size={32} weight="duotone" />, 
      title: "Heti Fotós Riport", 
      desc: "Kövesse a projektet anélkül, hogy hazamenne a munkából",
      details: "Minden héten részletes képes beszámolót kap e-mailben. Akár a munkahelyéről, akár nyaralásról is nyomon követheti, hol tart az otthona.",
      stat: "Hetente",
      statLabel: "fotós riport",
      savings: { amount: "Átláthatóság", desc: "Teljes kontroll a távolból is" },
      color: "from-cyan-500 to-sky-500"
    }
  ];

  const toggleCard = (index) => {
    setExpandedCard(expandedCard === index ? null : index);
  };

  return (
    <section className="section-green-light overflow-hidden">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-8">
            <div className="eco-badge mx-auto mb-4">
              <Trophy size={18} weight="fill" />
              Miért válasszon minket?
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-cyan-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
              6 ok, amiért<br />
              <span className="text-gradient-green">mások vagyunk</span>
            </h2>
          </div>
        </SectionReveal>

        {/* Savings Mode Toggle */}
        <SectionReveal delay={0.15}>
          <div className="flex justify-center mb-8 md:mb-10">
            <button
              onClick={() => setShowSavings(!showSavings)}
              className={`flex items-center gap-2 px-4 py-2.5 md:px-6 md:py-3 rounded-full text-sm md:text-base font-medium transition-all duration-300 ${
                showSavings 
                  ? 'bg-cyan-600 text-white shadow-lg' 
                  : 'bg-white text-cyan-700 border-2 border-cyan-200 hover:border-cyan-400'
              }`}
              data-testid="savings-toggle"
            >
              <CurrencyCircleDollar size={18} />
              {showSavings ? 'Megtakarítások láthatóak' : 'Mutasd a megtakarításokat'}
            </button>
          </div>
        </SectionReveal>

        {/* USP Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((usp, index) => (
            <SectionReveal key={index} delay={index * 0.08}>
              <m.div 
                className={`relative bg-white rounded-2xl border-2 transition-all duration-500 cursor-pointer overflow-hidden ${
                  expandedCard === index 
                    ? 'border-cyan-400 shadow-2xl' 
                    : 'border-cyan-100 hover:border-cyan-300 hover:shadow-xl'
                }`}
                onClick={() => toggleCard(index)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    toggleCard(index);
                  }
                }}
                role="button"
                tabIndex={0}
                aria-expanded={expandedCard === index}
                onMouseEnter={() => setHoveredCard(index)}
                onMouseLeave={() => setHoveredCard(null)}
                onFocus={() => setHoveredCard(index)}
                onBlur={() => setHoveredCard(null)}
                data-testid={`usp-card-${index}`}
              >
                {/* Gradient top bar */}
                <m.div 
                  className={`h-1 bg-gradient-to-r ${usp.color}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: hoveredCard === index || expandedCard === index ? 1 : 0 }}
                  transition={{ duration: 0.3 }}
                  style={{ transformOrigin: 'left' }}
                />

                <div className="p-6">
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <m.div 
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${usp.color} flex items-center justify-center text-white shadow-lg`}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {usp.icon}
                    </m.div>
                    
                    {/* Quick Stat Badge */}
                    <m.div 
                      className="text-right"
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <div className="text-2xl font-bold text-cyan-600" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        {usp.stat}
                      </div>
                      <div className="text-xs text-gray-500">{usp.statLabel}</div>
                    </m.div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {usp.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4">{usp.desc}</p>

                  {/* Savings Badge - Always visible when toggled */}
                  <AnimatePresence>
                    {showSavings && (
                      <m.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="bg-gradient-to-r from-cyan-50 to-sky-50 border border-cyan-200 rounded-xl p-3 mb-4"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 rounded-full bg-cyan-500 flex items-center justify-center">
                            <CurrencyCircleDollar size={18} className="text-white" weight="fill" />
                          </div>
                          <div>
                            <div className="text-lg font-bold text-cyan-700" style={{ fontFamily: "'Outfit', sans-serif" }}>
                              {usp.savings.amount}
                            </div>
                            <div className="text-xs text-cyan-600">{usp.savings.desc}</div>
                          </div>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>

                  {/* Expanded Content */}
                  <AnimatePresence>
                    {expandedCard === index && (
                      <m.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 border-t border-cyan-100">
                          <p className="text-gray-600 text-sm leading-relaxed">
                            {usp.details}
                          </p>
                        </div>
                      </m.div>
                    )}
                  </AnimatePresence>

                  {/* Expand Indicator */}
                  <div className="flex items-center justify-center mt-4">
                    <m.div
                      animate={{ rotate: expandedCard === index ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-cyan-400"
                    >
                      <CaretRight size={20} weight="bold" style={{ transform: 'rotate(90deg)' }} />
                    </m.div>
                  </div>
                </div>

                {/* Hover Glow Effect */}
                <m.div
                  className={`absolute inset-0 bg-gradient-to-br ${usp.color} opacity-0 pointer-events-none`}
                  animate={{ opacity: hoveredCard === index ? 0.03 : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </m.div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// References Section – the company's own site photos. Captions describe only what the photo shows.
// TODO(Báza-Bau): add real place, size and duration per project when available.
const ReferencesSection = () => {
  const references = [
    { id: 1, image: IMAGES.portfolio2, phase: "Befejező munkák", title: "Kétszintes családi ház", text: "Elkészült szerkezet és homlokzat, folyamatban a tereprendezés." },
    { id: 2, image: IMAGES.portfolio1, phase: "Szerkezetépítés", title: "Családi ház építés közben", text: "Emeletes családi ház erkéllyel, a szerkezetépítés utáni szakaszban." },
    { id: 3, image: IMAGES.portfolio3, phase: "Alapozás", title: "Támfal és alapozás lejtős telken", text: "Vasbeton támfal és pinceszerkezet szigeteléssel, építés előtti állapotban." },
    { id: 4, image: IMAGES.portfolio4, phase: "Betonozás", title: "Alaplemez meglévő épület mellett", text: "Vasalt alaplemez betonozása betonpumpával, szűk, beépített környezetben." },
  ];

  return (
    <section id="referenciak" className="section-white">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="eco-badge mx-auto mb-4">
              <Camera size={18} weight="fill" />
              Referenciák
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-cyan-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Amit építettünk,<br />
              <span className="text-gradient-green">az áll</span>
            </h2>
            <p className="text-gray-600 mt-4">Fotók saját kivitelezéseinkről, az alapozástól az átadás előtti állapotig.</p>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 gap-6">
          {references.map((ref, index) => (
            <SectionReveal key={ref.id} delay={index * 0.1}>
              <div className="reference-card-eco h-full" data-testid={`reference-card-${index}`}>
                <div className="image-container">
                  <img src={ref.image} alt={`${ref.title} – ${ref.phase.toLowerCase()}`} loading="lazy" decoding="async" />
                  <div className="category-badge">{ref.phase}</div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                    {ref.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{ref.text}</p>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>

        <SectionReveal delay={0.2}>
          <div className="text-center mt-10">
            <a href="#ajanlatkerem" className="btn-green inline-flex items-center justify-center gap-2 whitespace-nowrap">
              Ilyen munkát szeretnék
              <ArrowRight weight="bold" size={18} />
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
};

// Process Section
const ProcessSection = () => {
  const steps = [
    { num: "01", title: "Konzultáció", desc: "Ingyenes helyszíni felmérés" },
    { num: "02", title: "Tervezés", desc: "Műszaki terv & engedélyezés" },
    { num: "03", title: "Árajánlat", desc: "Tételes, fix árajánlat" },
    { num: "04", title: "Kivitelezés", desc: "Egy felelős projektvezetővel" },
    { num: "05", title: "Átadás", desc: "5 év garanciával" },
  ];

  return (
    <section id="folyamat" className="section-green-dark text-white">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="inline-flex items-center gap-2 text-cyan-300 text-sm font-semibold uppercase tracking-wider mb-4">
              <Target size={18} weight="fill" />
              Hogyan dolgozunk?
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight" style={{ fontFamily: "'Outfit', sans-serif" }}>
              5 lépés a<br />
              <span className="text-cyan-400">kulcsrakész átadásig</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="flex flex-col md:flex-row justify-between relative gap-2 md:gap-0">
          {/* Timeline line for desktop */}
          <div className="hidden md:block absolute top-7 left-[10%] right-[10%] h-[3px] bg-gradient-to-r from-cyan-400 via-cyan-500/50 to-cyan-300/20" />
          
          {/* Vertical line for mobile */}
          <div className="md:hidden absolute top-0 bottom-0 left-7 w-[3px] bg-gradient-to-b from-cyan-400 via-cyan-500/50 to-cyan-300/20" />
          
          {steps.map((step, index) => (
            <m.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="flex md:flex-col items-center md:text-center gap-5 md:gap-0 py-3 md:py-0 md:mb-0 relative"
              data-testid={`process-step-${index}`}
            >
              <div className="process-dot flex-shrink-0 relative z-10">
                {step.num}
              </div>
              <div>
                <h3 className="text-lg font-bold mb-1 md:mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {step.title}
                </h3>
                <p className="text-cyan-200 text-sm md:max-w-[150px] md:mx-auto">{step.desc}</p>
              </div>
            </m.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// FAQ Section – answers restate commitments made elsewhere on the page (no new facts).
// It replaces the Emergent-generated testimonials, which were not real customer reviews.
// TODO(Báza-Bau): real, permitted customer reviews (or a Google review link) can go back here.
const FAQ_ITEMS = [
  {
    q: "Mennyibe kerül a helyszíni felmérés és az árajánlat?",
    a: "Semmibe. A helyszíni felmérés és az árajánlat díjmentes, és semmire nem kötelez.",
  },
  {
    q: "Milyen gyorsan jelentkeznek az ajánlatkérés után?",
    a: "Az igényfelmérés beérkezése után 24 órán belül visszahívjuk, és egyeztetjük a helyszíni felmérés időpontját.",
  },
  {
    q: "Hol vállalnak munkát?",
    a: "Egész Magyarországon vállalunk munkát, székhelyünk Veszprémben van.",
  },
  {
    q: "Változhat a végösszeg a munka közben?",
    a: "Tételes, fix áras szerződést kötünk: amiben megegyeztünk, annyi. Ha Ön menet közben további munkát kér, annak az árát előre egyeztetjük.",
  },
  {
    q: "Mi történik, ha csúszik a kivitelezés?",
    a: "A határidőt a szerződésben rögzítjük, és ha mi késünk, kötbért fizetünk.",
  },
  {
    q: "Az engedélyeket és a terveket is intézik?",
    a: "Igen. Az építési engedélyt, a terveket, a statikát és a hatósági egyeztetéseket is intézzük, ha a munkához szükséges.",
  },
  {
    q: "Ott kell lennem a kivitelezés alatt?",
    a: "Nem kell. Saját projektvezetője tartja Önnel a kapcsolatot, és hetente fotós beszámolót küld a munkák állásáról.",
  },
];

const FAQSection = () => (
  <section id="gyik" className="section-white">
    <div className="container-premium">
      <SectionReveal>
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="eco-badge mx-auto mb-4">
            <ChatCircleDots size={18} weight="fill" />
            Gyakori kérdések
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-cyan-900" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Amit az első hívás előtt<br />
            <span className="text-gradient-green">tudni érdemes</span>
          </h2>
        </div>
      </SectionReveal>
      <div className="max-w-3xl mx-auto space-y-3" data-testid="faq-list">
        {FAQ_ITEMS.map((item) => (
          <details key={item.q} className="faq-item group rounded-2xl border border-cyan-100 bg-white px-5 md:px-6 shadow-sm open:shadow-md open:border-cyan-300 transition-shadow">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-semibold text-cyan-900">
              <span>{item.q}</span>
              <CaretRight size={18} weight="bold" className="flex-shrink-0 text-cyan-500 transition-transform group-open:rotate-90" />
            </summary>
            <p className="pb-5 -mt-1 text-gray-600 leading-relaxed">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

// Quote Form Section - 6-Step Questionnaire
// Plain inputs with the base classes of the old shadcn/ui components (minus the fixed h-9 height,
// which squeezed the text). Saves tailwind-merge + class-variance-authority from the bundle.
const FIELD_BASE =
  "flex w-full rounded-md border border-input bg-transparent text-base shadow-sm transition-colors placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 md:text-sm";
const Input = ({ className = "", ...props }) => <input className={`${FIELD_BASE} px-3 py-1 ${className}`} {...props} />;
const Textarea = ({ className = "", ...props }) => <textarea className={`${FIELD_BASE} min-h-[60px] px-3 py-2 ${className}`} {...props} />;

const EMPTY_FORM = {
  services: [],
  custom_service: "",
  area_size: "",
  property_type: "",
  timeline: "",
  city: "",
  zip_code: "",
  address: "",
  project_description: "",
  name: "",
  phone: "",
  email: "",
  privacy_accepted: false,
};

const isValidPhone = (value) => value.replace(/\D/g, "").length >= 8;
const isValidEmail = (value) => value.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

const QuoteFormSection = ({ sectionId = "ajanlatkerem" }) => {
  const [step, setStep] = useState(1);
  const totalSteps = 6;
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [showHint, setShowHint] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);
  const advanceTimer = useRef(null);
  const isFirstRender = useRef(true);
  const fieldId = (name) => `${sectionId}-${name}`;

  // On a phone the next step can start above the screen: bring the form back into view.
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const box = containerRef.current;
    if (box && box.getBoundingClientRect().top < 0) box.scrollIntoView({ block: "start" });
  }, [step]);

  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  // Single-choice steps move on by themselves, one tap less per step.
  const chooseAndAdvance = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setShowHint(false);
    clearTimeout(advanceTimer.current);
    const from = step;
    advanceTimer.current = setTimeout(() => setStep((current) => (current === from ? current + 1 : current)), 280);
  };

  const serviceOptions = [
    { id: "hazepites", label: "Kulcsrakész Házépítés", icon: <House size={22} weight="duotone" /> },
    { id: "felujitas", label: "Lakásfelújítás & Átalakítás", icon: <Wrench size={22} weight="duotone" /> },
    { id: "tetofelujitas", label: "Tetőfelújítás & Tetőcsere", icon: <Wall size={22} weight="duotone" /> },
    { id: "bovites", label: "Bővítés & Hozzáépítés", icon: <Buildings size={22} weight="duotone" /> },
    { id: "belsoepiteszet", label: "Belsőépítészet & Burkolás", icon: <PaintBrush size={22} weight="duotone" /> },
    { id: "energia", label: "Szigetelés & Energetika", icon: <Shield size={22} weight="duotone" /> },
  ];

  const areaSizeOptions = [
    { id: "small", label: "Kis munka (100 m² alatt)" },
    { id: "medium", label: "Közepes (100–500 m²)" },
    { id: "large", label: "Nagy (500 m² felett)" },
  ];

  const propertyOptions = [
    { id: "haz", label: "Családi ház", icon: <House size={22} weight="duotone" /> },
    { id: "lakas", label: "Lakás / társasház", icon: <Buildings size={22} weight="duotone" /> },
    { id: "nyaralo", label: "Nyaraló / vidéki ház", icon: <House size={22} weight="duotone" /> },
    { id: "telek", label: "Üres telek (új építés)", icon: <HardHat size={22} weight="duotone" /> },
    { id: "egyeb", label: "Egyéb", icon: <HardHat size={22} weight="duotone" /> },
  ];

  const timelineOptions = [
    { id: "urgent", label: "Azonnal, vagy 1-2 héten belül" },
    { id: "2-4-weeks", label: "2-4 héten belül" },
    { id: "1-2-month", label: "1-2 hónapon belül" },
    { id: "later", label: "3 hónapon túl / még csak tervezem" },
  ];

  const stepLabels = ["Szolgáltatás", "Terület", "Ingatlan", "Időzítés", "Részletek", "Elérhetőség"];
  const stepHints = [
    "Válasszon legalább egy szolgáltatást, vagy írja be az egyedi igényét.",
    "Válassza ki a terület becsült méretét.",
    "Válassza ki az ingatlan típusát.",
    "Válassza ki, mikor kezdenénk.",
    "Adja meg a települést és pár szóban a munkát.",
    "Adja meg a nevét és telefonszámát, és fogadja el az adatvédelmi tájékoztatót.",
  ];

  const toggleService = (id) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(id)
        ? prev.services.filter(s => s !== id)
        : [...prev.services, id]
    }));
  };

  const canProceed = () => {
    switch(step) {
      case 1: return formData.services.length > 0 || formData.custom_service.trim() !== "";
      case 2: return formData.area_size !== "";
      case 3: return formData.property_type !== "";
      case 4: return formData.timeline !== "";
      case 5: return formData.project_description.trim() !== "" && formData.city.trim() !== "";
      case 6: return (
        formData.name.trim() !== "" &&
        isValidPhone(formData.phone) &&
        isValidEmail(formData.email) &&
        formData.privacy_accepted
      );
      default: return false;
    }
  };

  const serviceLabels = {
    "hazepites": "Kulcsrakész Házépítés",
    "felujitas": "Lakásfelújítás & Átalakítás",
    "tetofelujitas": "Tetőfelújítás & Tetőcsere",
    "bovites": "Bővítés & Hozzáépítés",
    "belsoepiteszet": "Belsőépítészet & Burkolás",
    "energia": "Szigetelés & Energetika",
  };
  const areaLabels = { small: "Kis munka (100 m² alatt)", medium: "Közepes (100–500 m²)", large: "Nagy (500 m² felett)" };
  const propertyLabels = { haz: "Családi ház", lakas: "Lakás / társasház", nyaralo: "Nyaraló / vidéki ház", telek: "Üres telek (új építés)", egyeb: "Egyéb" };
  const timelineLabels = { urgent: "Azonnal, vagy 1-2 héten belül", "2-4-weeks": "2-4 héten belül", "1-2-month": "1-2 hónapon belül", later: "3 hónapon túl / még csak tervezem" };

  const goNext = () => {
    if (!canProceed()) {
      setShowHint(true);
      return;
    }
    setShowHint(false);
    setStep(step + 1);
  };

  const handleSubmit = async () => {
    if (loading) return;
    if (!canProceed()) {
      setShowHint(true);
      return;
    }
    setLoading(true);
    setSubmitError(false);
    try {
      const emailData = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email || "Nem adott meg",
        services: formData.services.map(s => serviceLabels[s] || s).join(", ") || "Nincs kiválasztva",
        custom_service: formData.custom_service || "Nincs",
        area_size: areaLabels[formData.area_size] || formData.area_size || "Nem adta meg",
        property_type: propertyLabels[formData.property_type] || formData.property_type || "Nem adta meg",
        timeline: timelineLabels[formData.timeline] || formData.timeline || "Nem adta meg",
        city: formData.city || "Nem adta meg",
        zip_code: formData.zip_code || "Nem adta meg",
        address: formData.address || "Nem adta meg",
        project_description: formData.project_description || "Nem adta meg",
        privacy_consent: `Elfogadva (${new Date().toLocaleString("hu-HU")})`,
      };

      // Shown back on the thank-you page so the visitor can spot a mistyped phone number.
      const summary = {
        name: formData.name.trim(),
        phone: formData.phone.trim(),
        services: [
          ...formData.services.map((s) => serviceLabels[s] || s),
          ...(formData.custom_service.trim() ? [formData.custom_service.trim()] : []),
        ],
      };

      if (DEMO_MODE) {
        // Preview build: never send real data anywhere.
        await new Promise((resolve) => setTimeout(resolve, 600));
        navigate("/koszonjuk", { state: { ...summary, demo: true } });
        return;
      }

      // The quote request is delivered by e-mail through EmailJS – this is the only channel,
      // so a failure must be shown to the visitor (the old version swallowed it silently).
      await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, emailData, { publicKey: EMAILJS.publicKey });
      trackLead();
      navigate("/koszonjuk", { state: summary });
    } catch (error) {
      console.error("Igényfelmérés küldési hiba:", error);
      setSubmitError(true);
    } finally {
      setLoading(false);
    }
  };

  const progressPercent = (step / totalSteps) * 100;

  return (
    <section id={sectionId} className="quote-section-highlight relative overflow-hidden">
      {/* Animated glow orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[100px] animate-glow-drift-1" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-sky-400/10 rounded-full blur-[80px] animate-glow-drift-2" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-teal-500/8 rounded-full blur-[60px] animate-glow-drift-3" />
      
      <div className="container-premium relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left side - Info */}
          <SectionReveal>
            <div className="eco-badge-light mb-4">
              <Envelope size={18} weight="fill" />
              Igényfelmérés
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Kérjen<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-sky-300">ajánlatot</span>
            </h2>
            <p className="text-cyan-100/80 text-lg mb-10 leading-relaxed">
              Töltse ki az igényfelmérést, és <strong className="text-white">24 órán belül visszahívjuk</strong>. A helyszíni felmérés és az árajánlat <strong className="text-white">díjmentes</strong>, kötelezettség nélkül.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-cyan-300">
                  <Phone size={24} />
                </div>
                <div>
                  <div className="text-sm text-cyan-300/60">Telefonszám</div>
                  <a href={COMPANY.phoneHref} className="font-semibold text-white hover:text-cyan-200">{COMPANY.phone}</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-cyan-300">
                  <Envelope size={24} />
                </div>
                <div>
                  <div className="text-sm text-cyan-300/60">Email</div>
                  <a href={`mailto:${COMPANY.email}`} className="font-semibold text-white hover:text-cyan-200 break-all">{COMPANY.email}</a>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-sm border border-white/10 flex items-center justify-center text-cyan-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <div className="text-sm text-cyan-300/60">Szolgáltatási terület</div>
                  <div className="font-semibold text-white">Egész Magyarország</div>
                </div>
              </div>
            </div>

            <div className="mt-10 p-5 bg-white/5 backdrop-blur-sm border-l-4 border-cyan-400 rounded-r-xl">
              <p className="text-cyan-100/80 text-sm">
                <span className="font-bold text-cyan-300">Ne várjon!</span> A halogatás csak növeli a felújítási költségeket. Kérjen ingyenes felmérést most!
              </p>
            </div>
          </SectionReveal>

          {/* Right side - Questionnaire with LED glow */}
          <SectionReveal delay={0.2}>
            <div className="quote-form-glow-wrapper" data-testid="questionnaire-glow">
              <div ref={containerRef} className="quote-form-container-dark" data-testid="questionnaire-container">
              {/* Step indicator */}
              <div className="flex items-center justify-between mb-2" aria-live="polite">
                <span className="text-xs text-gray-500 uppercase tracking-widest font-semibold">
                  {step}. lépés / {totalSteps}
                </span>
                <span className="text-sm font-semibold text-cyan-600">{stepLabels[step - 1]}</span>
              </div>
              {/* Progress bar */}
              <div className="h-1 bg-cyan-100 rounded-full mb-8">
                <m.div
                  className="h-full bg-gradient-to-r from-cyan-500 to-sky-500 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.4 }}
                />
              </div>

              <AnimatePresence mode="wait">
                <m.div
                  key={step}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -30 }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Step 1: Services */}
                  {step === 1 && (
                    <div>
                      <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        Miben tudunk segíteni?
                      </h3>
                      <p className="text-gray-500 text-sm mb-6">Válasszon egyet vagy többet</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                        {serviceOptions.map((svc) => (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => toggleService(svc.id)}
                            aria-pressed={formData.services.includes(svc.id)}
                            className={`flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                              formData.services.includes(svc.id)
                                ? "border-cyan-500 bg-cyan-50 text-cyan-800"
                                : "border-cyan-100 bg-white text-gray-700 hover:border-cyan-300"
                            }`}
                            data-testid={`service-option-${svc.id}`}
                          >
                            <span className={formData.services.includes(svc.id) ? "text-cyan-600" : "text-gray-400"}>{svc.icon}</span>
                            <span className="font-medium text-sm">{svc.label}</span>
                          </button>
                        ))}
                      </div>
                      <div>
                        <label htmlFor={fieldId("custom")} className="flex items-center gap-2 text-xs text-gray-500 uppercase tracking-wider font-semibold mb-2">
                          <ChatCircleDots size={16} /> Egyedi igény
                        </label>
                        <Input
                          id={fieldId("custom")}
                          value={formData.custom_service}
                          onChange={(e) => setFormData({ ...formData, custom_service: e.target.value })}
                          placeholder="Pl.: Medence építés, kerítés..."
                          className="input-light"
                          data-testid="questionnaire-custom-service"
                        />
                      </div>
                    </div>
                  )}

                  {/* Step 2: Area Size */}
                  {step === 2 && (
                    <div>
                      <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        Mekkora a terület?
                      </h3>
                      <p className="text-gray-500 text-sm mb-6">Becsült alapterület</p>
                      <div className="space-y-3">
                        {areaSizeOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => chooseAndAdvance("area_size", opt.id)}
                            aria-pressed={formData.area_size === opt.id}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                              formData.area_size === opt.id
                                ? "border-cyan-500 bg-cyan-50 text-cyan-800"
                                : "border-cyan-100 bg-white text-gray-700 hover:border-cyan-300"
                            }`}
                            data-testid={`area-option-${opt.id}`}
                          >
                            <Ruler size={20} className={formData.area_size === opt.id ? "text-cyan-600" : "text-gray-400"} />
                            <span className="font-medium">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 3: Property Type */}
                  {step === 3 && (
                    <div>
                      <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        Milyen típusú az ingatlan?
                      </h3>
                      <p className="text-gray-500 text-sm mb-6">Válasszon egyet</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {propertyOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => chooseAndAdvance("property_type", opt.id)}
                            aria-pressed={formData.property_type === opt.id}
                            className={`flex items-center gap-3 p-5 rounded-xl border-2 text-left transition-all duration-200 ${
                              formData.property_type === opt.id
                                ? "border-cyan-500 bg-cyan-50 text-cyan-800"
                                : "border-cyan-100 bg-white text-gray-700 hover:border-cyan-300"
                            }`}
                            data-testid={`property-option-${opt.id}`}
                          >
                            <span className={formData.property_type === opt.id ? "text-cyan-600" : "text-gray-400"}>{opt.icon}</span>
                            <span className="font-medium text-sm">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Timeline */}
                  {step === 4 && (
                    <div>
                      <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        Mikor szeretné elkezdeni?
                      </h3>
                      <p className="text-gray-500 text-sm mb-6">Tervezett indulás</p>
                      <div className="space-y-3">
                        {timelineOptions.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => chooseAndAdvance("timeline", opt.id)}
                            aria-pressed={formData.timeline === opt.id}
                            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                              formData.timeline === opt.id
                                ? "border-cyan-500 bg-cyan-50 text-cyan-800"
                                : "border-cyan-100 bg-white text-gray-700 hover:border-cyan-300"
                            }`}
                            data-testid={`timeline-option-${opt.id}`}
                          >
                            <Clock size={20} className={formData.timeline === opt.id ? "text-cyan-600" : "text-gray-400"} />
                            <span className="font-medium">{opt.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 5: Details */}
                  {step === 5 && (
                    <div>
                      <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        Részletek
                      </h3>
                      <p className="text-gray-500 text-sm mb-6">Minden információ segít a pontosabb ajánlatban</p>
                      <div className="space-y-5">
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label htmlFor={fieldId("city")} className="block text-sm font-semibold text-cyan-800 mb-2">Település *</label>
                            <Input
                              id={fieldId("city")}
                              autoComplete="address-level2"
                              value={formData.city}
                              onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                              placeholder="Pl.: Veszprém"
                              className="input-light"
                              data-testid="questionnaire-city"
                            />
                          </div>
                          <div>
                            <label htmlFor={fieldId("zip")} className="block text-sm font-semibold text-cyan-800 mb-2">Irányítószám</label>
                            <Input
                              id={fieldId("zip")}
                              inputMode="numeric"
                              autoComplete="postal-code"
                              value={formData.zip_code}
                              onChange={(e) => setFormData({ ...formData, zip_code: e.target.value })}
                              placeholder="Pl.: 1111"
                              className="input-light"
                              data-testid="questionnaire-zipcode"
                            />
                          </div>
                        </div>
                        <div>
                          <label htmlFor={fieldId("address")} className="block text-sm font-semibold text-cyan-800 mb-2">Cím (utca, házszám)</label>
                          <Input
                            id={fieldId("address")}
                            autoComplete="street-address"
                            value={formData.address}
                            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                            placeholder="Pl.: Kossuth Lajos utca 12."
                            className="input-light"
                            data-testid="questionnaire-address"
                          />
                        </div>
                        <div>
                          <label htmlFor={fieldId("description")} className="block text-sm font-semibold text-cyan-800 mb-2">Projekt leírása *</label>
                          <Textarea
                            id={fieldId("description")}
                            value={formData.project_description}
                            onChange={(e) => setFormData({ ...formData, project_description: e.target.value })}
                            placeholder="Írja le röviden, milyen munkát szeretne..."
                            rows={4}
                            className="input-light resize-none"
                            data-testid="questionnaire-description"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 6: Contact */}
                  {step === 6 && (
                    <div>
                      <h3 className="text-xl font-bold text-cyan-900 mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                        Elérhetőségei
                      </h3>
                      <p className="text-gray-500 text-sm mb-6">Hogy visszahívhassuk</p>
                      <div className="space-y-5">
                        <div>
                          <label htmlFor={fieldId("name")} className="block text-sm font-semibold text-cyan-800 mb-2">Név *</label>
                          <Input
                            id={fieldId("name")}
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder="Teljes név"
                            autoComplete="name"
                            required
                            className="input-light"
                            data-testid="questionnaire-name"
                          />
                        </div>
                        <div>
                          <label htmlFor={fieldId("phone")} className="block text-sm font-semibold text-cyan-800 mb-2">Telefonszám *</label>
                          <Input
                            id={fieldId("phone")}
                            type="tel"
                            inputMode="tel"
                            autoComplete="tel"
                            value={formData.phone}
                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                            placeholder="+36 XX XXX XXXX"
                            required
                            className="input-light"
                            data-testid="questionnaire-phone"
                          />
                          {formData.phone.trim() !== "" && !isValidPhone(formData.phone) && (
                            <p className="text-xs text-red-600 mt-1.5">Kérjük, adjon meg egy érvényes telefonszámot.</p>
                          )}
                        </div>
                        <div>
                          <label htmlFor={fieldId("email")} className="block text-sm font-semibold text-cyan-800 mb-2">E-mail <span className="font-normal text-gray-400">(nem kötelező)</span></label>
                          <Input
                            id={fieldId("email")}
                            type="email"
                            autoComplete="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            placeholder="pelda@email.hu"
                            className="input-light"
                            data-testid="questionnaire-email"
                          />
                          {!isValidEmail(formData.email) && (
                            <p className="text-xs text-red-600 mt-1.5">Kérjük, ellenőrizze az e-mail címet.</p>
                          )}
                        </div>
                        <label className="flex items-start gap-3 cursor-pointer select-none" data-testid="questionnaire-privacy">
                          <input
                            type="checkbox"
                            checked={formData.privacy_accepted}
                            onChange={(e) => setFormData({ ...formData, privacy_accepted: e.target.checked })}
                            className="mt-0.5 h-5 w-5 flex-shrink-0 accent-cyan-600"
                          />
                          <span className="text-sm text-gray-600 leading-snug">
                            Elolvastam és elfogadom az{" "}
                            <Link to="/adatvedelem" className="font-semibold text-cyan-700 underline underline-offset-2">
                              Adatvédelmi tájékoztatót
                            </Link>
                            , és hozzájárulok, hogy a megadott adataimat az ajánlatadás céljából kezeljék. *
                          </span>
                        </label>
                      </div>
                    </div>
                  )}
                </m.div>
              </AnimatePresence>

              {/* Navigation buttons */}
              <div className="flex items-center justify-between mt-8 pt-6 border-t border-cyan-100">
                <button
                  type="button"
                  onClick={() => {
                    clearTimeout(advanceTimer.current);
                    setShowHint(false);
                    setStep(Math.max(1, step - 1));
                  }}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl border-2 border-cyan-200 text-cyan-700 font-semibold text-sm transition-all hover:border-cyan-400 ${
                    step === 1 ? "opacity-40 pointer-events-none" : ""
                  }`}
                  data-testid="questionnaire-prev"
                >
                  <CaretRight size={16} weight="bold" className="rotate-180" /> Vissza
                </button>

                {step < totalSteps ? (
                  <button
                    type="button"
                    onClick={goNext}
                    aria-disabled={!canProceed()}
                    className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all ${
                      canProceed()
                        ? "bg-cyan-600 text-white hover:bg-cyan-700 shadow-lg shadow-cyan-200"
                        : "bg-cyan-100 text-cyan-500"
                    }`}
                    data-testid="questionnaire-next"
                  >
                    Következő <CaretRight size={16} weight="bold" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={loading}
                    aria-disabled={!canProceed()}
                    className={`btn-green btn-compact inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-60 ${canProceed() ? "" : "opacity-60"}`}
                    data-testid="questionnaire-submit"
                  >
                    {loading ? "Küldés..." : "Igényfelmérés küldése"}
                    {!loading && <ArrowRight weight="bold" size={18} />}
                  </button>
                )}
              </div>

              {submitError && (
                <div role="alert" className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700" data-testid="questionnaire-error">
                  <strong>Az elküldés nem sikerült.</strong> Kérjük, próbálja újra, vagy hívjon minket:{" "}
                  <a href={COMPANY.phoneHref} className="font-semibold underline underline-offset-2 whitespace-nowrap">{COMPANY.phone}</a>
                </div>
              )}

              {showHint && !canProceed() && (
                <p role="alert" className="text-sm text-amber-700 bg-amber-50 border border-amber-200 rounded-lg px-3 py-2 mt-4" data-testid="questionnaire-hint">
                  {stepHints[step - 1]}
                </p>
              )}

              <p className="text-xs text-gray-400 text-center mt-4">
                {DEMO_MODE
                  ? "Előnézet: az űrlap itt nem küld el semmit."
                  : "Az ajánlatkérés díjmentes és kötelezettségmentes."}
              </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};

// Footer
const Footer = () => {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <footer 
      id="kapcsolat" 
      className="footer-eco pt-16 md:pt-20 pb-20 relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated top strip on hover */}
      <m.div 
        className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-sky-300 to-cyan-500"
        initial={{ scaleX: 0, opacity: 0 }}
        animate={{ 
          scaleX: isHovered ? 1 : 0, 
          opacity: isHovered ? 1 : 0 
        }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        style={{ transformOrigin: "left" }}
      />
      
      {/* Secondary animated glow strip */}
      <m.div 
        className="absolute top-0 left-0 right-0 h-1"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        transition={{ duration: 0.3, delay: 0.2 }}
        style={{
          background: "linear-gradient(90deg, transparent, rgba(134, 239, 172, 0.8), transparent)",
          filter: "blur(4px)"
        }}
      />
      
      <div className="container-premium relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-12 md:mb-16">
          <div className="lg:col-span-2">
            <div className="inline-block bg-white rounded-2xl p-3 md:p-4 mb-6 shadow-lg">
              <img src={IMAGES.logo} alt="Báza-Bau Kft." className="h-12 md:h-16" loading="lazy" decoding="async" />
            </div>
            <p className="text-cyan-200 max-w-md leading-relaxed mb-6 text-sm md:text-base">
              Prémium generálkivitelezés családoknak egész Magyarországon. 
              Megbízható kivitelezés, garantált határidők.
            </p>
            <div className="inline-flex items-center gap-2 bg-cyan-700 text-cyan-100 px-3 py-1.5 md:px-4 md:py-2 rounded-full text-xs md:text-sm font-semibold">
              <HardHat size={14} weight="fill" />
              Generálkivitelezés & Felújítás
            </div>
          </div>
        
        <div>
          <h4 className="font-bold text-white mb-4 md:mb-6 text-sm md:text-base" style={{ fontFamily: "'Outfit', sans-serif" }}>Szolgáltatások</h4>
          <ul className="space-y-2 md:space-y-3 text-cyan-200 text-sm">
            <li><a href="#szolgaltatasok" className="hover:text-white transition-colors">Kulcsrakész házépítés</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-white transition-colors">Lakásfelújítás</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-white transition-colors">Tetőfelújítás & tetőcsere</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-white transition-colors">Bővítés</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-white transition-colors">Belsőépítészet & burkolás</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-white mb-4 md:mb-6 text-sm md:text-base" style={{ fontFamily: "'Outfit', sans-serif" }}>Kapcsolat</h4>
          <ul className="space-y-3 md:space-y-4 text-cyan-200 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-cyan-400" />
              Egész Magyarország
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-cyan-400 flex-shrink-0" />
              <a href={COMPANY.phoneHref} className="hover:text-white transition-colors">{COMPANY.phone}</a>
            </li>
            <li className="flex items-center gap-3">
              <Envelope size={16} className="text-cyan-400 flex-shrink-0" />
              <a href={`mailto:${COMPANY.email}`} className="hover:text-white transition-colors break-all">{COMPANY.email}</a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-cyan-700 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-cyan-400 text-xs md:text-sm text-center md:text-left">
          <p>© {new Date().getFullYear()} {COMPANY.legalName} Minden jog fenntartva.</p>
          <p className="mt-1 text-cyan-500/80">
            Székhely: {COMPANY.seat} · Adószám: {COMPANY.taxNumber} · Cégjegyzékszám: {COMPANY.registrationNumber}
          </p>
        </div>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6 text-cyan-400 text-xs md:text-sm">
          <Link to="/adatvedelem" className="hover:text-white transition-colors" data-testid="footer-privacy-link">Adatvédelem</Link>
          <Link to="/cookie-szabalyzat" className="hover:text-white transition-colors" data-testid="footer-cookie-link">Cookie szabályzat</Link>
          {cookieBannerEnabled && (
            <button type="button" onClick={openCookieSettings} className="hover:text-white transition-colors" data-testid="footer-cookie-settings">
              Süti beállítások
            </button>
          )}
        </div>
      </div>
    </div>
    
    {/* Brand wordmark: in the flow below the legal row (not behind text), sized to the width.
        Decorative: the name is already in the logo's alt text and the copyright line. */}
    <div aria-hidden="true" className="footer-wordmark" data-testid="footer-wordmark">BÁZA-BAU</div>
  </footer>
  );
};

// Main Landing Page
const LandingPage = () => {
  usePageMeta("Báza-Bau Kft. – Generálkivitelezés, házépítés és felújítás");
  return (
    <div className="min-h-screen bg-[#FAFDFB]" data-testid="landing-page">
      <ScrollProgressBar />
      <Header />
      <HeroSection />
      <StatsSection />
      <QuoteFormSection />
      <ProblemSolutionSection />
      <ServicesSection />
      <USPSection />
      <ReferencesSection />
      <ProcessSection />
      <FAQSection />
      <QuoteFormSection sectionId="ajanlatkeres-2" />
      <Footer />
      <FloatingActions />
    </div>
  );
};

const Router = ROUTER_MODE === "memory" ? MemoryRouter : BrowserRouter;

// Jump to the top when switching between the landing page and the policy pages.
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    // "instant" bypasses the global CSS smooth scrolling; very old browsers reject it.
    try {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    } catch {
      window.scrollTo(0, 0);
    }
  }, [pathname]);
  return null;
};

function App() {
  return (
    <LazyMotion features={domAnimation}>
    <MotionConfig reducedMotion="user">
    <div className="App">
      <Router>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/adatvedelem" element={<PrivacyPolicy />} />
          <Route path="/cookie-szabalyzat" element={<CookiePolicy />} />
          <Route path="/koszonjuk" element={<ThankYouPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <CookieConsent />
      </Router>
    </div>
    </MotionConfig>
    </LazyMotion>
  );
}

export default App;
