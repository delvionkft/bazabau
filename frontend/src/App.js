import { useState, useEffect, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { motion, useScroll, useTransform, useInView, useSpring, AnimatePresence } from "framer-motion";
import { 
  House, 
  Wrench, 
  Buildings, 
  Leaf,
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
  Quotes,
  CheckCircle,
  Star,
  Ruler,
  CurrencyCircleDollar,
  CalendarCheck,
  Handshake,
  HardHat,
  Target
} from "@phosphor-icons/react";
import { Button } from "./components/ui/button";
import { Input } from "./components/ui/input";
import { Textarea } from "./components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./components/ui/select";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

// Images from design guidelines
const IMAGES = {
  logo: "https://customer-assets.emergentagent.com/job_hazepites-preview/artifacts/a1d7zlna_Alpinista%20%20m%C3%A1solata.png",
  hero: "https://static.prod-images.emergentagent.com/jobs/a42449ed-20f7-4289-b4d2-c409f65b8079/images/1c6f592b9c7d91f5caf66cb5b939a3b6177785d2b8f4e2a70f1ae171b86f82cc.png",
  problem: "https://static.prod-images.emergentagent.com/jobs/a42449ed-20f7-4289-b4d2-c409f65b8079/images/89b5894d83af0e91d28bb55a9f1270b77be8c1071205a5ea3f366152c8d6a9b4.png",
  services: "https://static.prod-images.emergentagent.com/jobs/a42449ed-20f7-4289-b4d2-c409f65b8079/images/74a856555da7d1f94b9eb32a596c1053725e3f6243d37f0e26970f7f49bd24da.png",
  portfolio1: "https://static.prod-images.emergentagent.com/jobs/a42449ed-20f7-4289-b4d2-c409f65b8079/images/dc723c62cdf422cc7b9929e8e4c7678a17daf26957827faeb6f0695f878f6422.png",
  portfolio2: "https://images.unsplash.com/photo-1706808849777-96e0d7be3bb7?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
  portfolio3: "https://images.pexels.com/photos/7031405/pexels-photo-7031405.jpeg",
  workers: "https://images.pexels.com/photos/20667586/pexels-photo-20667586.jpeg"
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
    <span ref={ref} className="stat-number">
      {prefix}{displayValue}{suffix}
    </span>
  );
};

// Section Reveal Animation
const SectionReveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, delay, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
};

// Header Component
const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hideHeader, setHideHeader] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 200) {
        setHideHeader(true);
      } else {
        setHideHeader(false);
      }
      lastScrollY.current = currentScrollY;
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
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled ? "glass-dark py-3" : "bg-transparent py-5"
        }`}
        initial={{ y: 0 }}
        animate={{ y: hideHeader ? -100 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="container-premium flex items-center justify-between">
          <a href="#hero" className="flex items-center">
            <img src={IMAGES.logo} alt="Báza-Bau Kft." className="h-12 md:h-14 w-auto" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link-premium animated-underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-4">
            <a href="#ajanlatkerem">
              <Button className="btn-amber amber-glow" data-testid="nav-cta-button">
                Ajánlatkérés
                <ArrowRight weight="bold" className="ml-2" size={18} />
              </Button>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(true)}
            data-testid="mobile-menu-button"
          >
            <List size={28} weight="bold" />
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <div 
        className={`mobile-menu-overlay ${mobileMenuOpen ? "active" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
      />
      <div className={`mobile-menu-panel ${mobileMenuOpen ? "active" : ""}`}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-10">
            <img src={IMAGES.logo} alt="Báza-Bau" className="h-10" />
            <button 
              onClick={() => setMobileMenuOpen(false)}
              className="text-white p-2"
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
                className="text-white text-xl font-medium border-b border-white/10 pb-4"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a href="#ajanlatkerem" onClick={() => setMobileMenuOpen(false)}>
              <Button className="btn-amber w-full mt-4" data-testid="mobile-cta-button">
                Ajánlatkérés
              </Button>
            </a>
          </nav>
        </div>
      </div>
    </>
  );
};

// Hero Section
const HeroSection = () => {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section id="hero" className="hero-premium relative">
      <motion.div 
        className="hero-bg-image"
        style={{ 
          backgroundImage: `url('${IMAGES.hero}')`,
          y 
        }}
      />
      <div className="hero-overlay" />
      
      <div className="container-premium relative z-10 py-32 lg:py-0">
        <motion.div 
          className="max-w-3xl"
          style={{ opacity }}
        >
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="section-label inline-block mb-6">Prémium Generálkivitelezés</span>
          </motion.div>
          
          <motion.h1
            className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium tracking-tighter text-white mb-8 leading-[1.1]"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            style={{ fontFamily: "'Outfit', sans-serif" }}
          >
            Építünk, amiben<br />
            <span className="text-gradient">élni jó</span>
          </motion.h1>

          <motion.p
            className="text-lg md:text-xl text-zinc-400 mb-10 max-w-xl leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Prémium minőség, reális árak, garantált határidők. 
            Saját csapattal dolgozunk, nem alvállalkozói lánccal.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <a href="#ajanlatkerem">
              <Button className="btn-amber amber-glow text-base" data-testid="hero-cta-button">
                Ingyenes Ajánlatkérés
                <ArrowRight weight="bold" className="ml-2" size={20} />
              </Button>
            </a>
            <a href="#referenciak">
              <Button className="btn-ghost text-base" data-testid="hero-secondary-button">
                Referenciáink
              </Button>
            </a>
          </motion.div>
        </motion.div>

        {/* Floating Smart Card */}
        <motion.div 
          className="floating-card"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-500/20 flex items-center justify-center">
              <CheckCircle size={24} className="text-amber-500" weight="fill" />
            </div>
            <div>
              <div className="text-xs text-zinc-500">Legutóbbi projekt</div>
              <div className="text-white font-medium">Családi ház - Budaörs</div>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1 text-green-500">
              <CheckCircle size={16} weight="fill" />
              <span>Időre elkészült</span>
            </div>
            <div className="text-zinc-500">180 m²</div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="scroll-indicator hidden lg:block"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
      >
        <div className="text-xs text-zinc-500 mb-2 tracking-widest uppercase">Görgessen</div>
        <div className="scroll-indicator-line" />
      </motion.div>
    </section>
  );
};

// Stats Section
const StatsSection = () => {
  const stats = [
    { value: "150", suffix: "+", label: "Elkészült Projekt" },
    { value: "5", suffix: " év", label: "Garancia" },
    { value: "100", suffix: "%", label: "Saját Csapat" },
    { value: "12", suffix: "+", label: "Év Tapasztalat" },
  ];

  return (
    <section className="section-surface border-y border-white/5">
      <div className="container-premium">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <SectionReveal key={index} delay={index * 0.1}>
              <div className="text-center">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                <div className="text-zinc-500 text-sm mt-2 tracking-wide">{stat.label}</div>
              </div>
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
    { icon: <Clock size={24} />, text: "Hónapokig csúszó határidők" },
    { icon: <Users size={24} />, text: "Megbízhatatlan alvállalkozók" },
    { icon: <Shield size={24} />, text: "Garancia nélküli munka" },
  ];

  const solutions = [
    { icon: <FileText size={24} />, text: "Tételes, fix árajánlat" },
    { icon: <CalendarCheck size={24} />, text: "Szerződéses határidő kötbérrel" },
    { icon: <HardHat size={24} />, text: "Saját, állandó szakembereink" },
    { icon: <Shield size={24} />, text: "5 év teljes körű garancia" },
  ];

  return (
    <section id="rolunk" className="section-dark relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-10"
        style={{ 
          backgroundImage: `url('${IMAGES.problem}')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#0A0A0A] via-[#0A0A0A]/95 to-[#0A0A0A]/80" />
      
      <div className="container-premium relative z-10">
        <SectionReveal>
          <span className="section-label">Miért más a Báza-Bau?</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white mb-16" style={{ fontFamily: "'Outfit', sans-serif" }}>
            Az építkezés nem lehet<br />
            <span className="text-gradient">rémálom</span>
          </h2>
        </SectionReveal>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Problems */}
          <SectionReveal delay={0.2}>
            <div className="bg-red-500/5 border border-red-500/20 p-8 md:p-10">
              <h3 className="text-xl font-medium text-red-400 mb-8 flex items-center gap-3">
                <X size={24} weight="bold" />
                Amitől tart
              </h3>
              <div className="space-y-6">
                {problems.map((problem, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-500/10 flex items-center justify-center text-red-400">
                      {problem.icon}
                    </div>
                    <span className="text-zinc-300">{problem.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Solutions */}
          <SectionReveal delay={0.3}>
            <div className="bg-amber-500/5 border border-amber-500/20 p-8 md:p-10">
              <h3 className="text-xl font-medium text-amber-400 mb-8 flex items-center gap-3">
                <CheckCircle size={24} weight="fill" />
                Amit kap tőlünk
              </h3>
              <div className="space-y-6">
                {solutions.map((solution, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-amber-500/10 flex items-center justify-center text-amber-500">
                      {solution.icon}
                    </div>
                    <span className="text-zinc-300">{solution.text}</span>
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

// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: <House size={32} weight="duotone" />,
      title: "Kulcsrakész Házépítés",
      description: "Tervezéstől az átadásig minden egy kézben. Személyre szabott otthonok."
    },
    {
      icon: <Wrench size={32} weight="duotone" />,
      title: "Felújítás & Átalakítás",
      description: "Teljes körű lakás- és házfelújítás professzionális kivitelezéssel."
    },
    {
      icon: <Wall size={32} weight="duotone" />,
      title: "Tetőfelújítás",
      description: "Tetőcsere, szigetelés, tetőtér-beépítés minden tetőtípushoz."
    },
    {
      icon: <Buildings size={32} weight="duotone" />,
      title: "Bővítés & Hozzáépítés",
      description: "Bővítjük otthonát úgy, mintha mindig is így lett volna."
    },
    {
      icon: <PaintBrush size={32} weight="duotone" />,
      title: "Belsőépítészet",
      description: "Gépészet, villanyszerelés, burkolás, festés - minden egy kivitelezővel."
    },
    {
      icon: <Leaf size={32} weight="duotone" />,
      title: "Energiahatékony Megoldások",
      description: "Hőszigetelés, napelem előkészítés, passzívház elemek."
    }
  ];

  return (
    <section id="szolgaltatasok" className="section-surface">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Szolgáltatásaink</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Minden építési igényre<br />
              <span className="text-gradient">megoldás</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <SectionReveal key={index} delay={index * 0.1}>
              <div 
                className="service-card-premium group cursor-pointer"
                data-testid={`service-card-${index}`}
              >
                <div className="service-icon mb-6 group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-xl font-medium text-white mb-3" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {service.title}
                </h3>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  {service.description}
                </p>
                <div className="mt-6 flex items-center gap-2 text-amber-500 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  Részletek <CaretRight size={16} weight="bold" />
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// USP Section
const USPSection = () => {
  const usps = [
    { icon: <Shield size={28} weight="duotone" />, title: "5 Év Garancia", desc: "Valódi fedezet, nem apróbetűs ígéret" },
    { icon: <Users size={28} weight="duotone" />, title: "Saját Csapat", desc: "Állandó szakemberek, nem random alvállalkozók" },
    { icon: <Clock size={28} weight="duotone" />, title: "Kötbéres Határidő", desc: "Ha késünk, mi fizetünk - szerződésben" },
    { icon: <FileText size={28} weight="duotone" />, title: "Tételes Árajánlat", desc: "Minden sor, minden anyag - átláthatóan" },
    { icon: <Trophy size={28} weight="duotone" />, title: "Minősített Anyagok", desc: "Csak amit mi is beépítenénk otthonunkba" },
    { icon: <Camera size={28} weight="duotone" />, title: "Heti Fotóriport", desc: "Lássa az előrehaladást valós időben" },
  ];

  return (
    <section className="section-dark">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Miért válasszon minket?</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
              6 ok, amiért<br />
              <span className="text-gradient">mások vagyunk</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="usp-grid grid md:grid-cols-2 lg:grid-cols-3">
          {usps.map((usp, index) => (
            <SectionReveal key={index} delay={index * 0.05}>
              <div className="usp-item group" data-testid={`usp-card-${index}`}>
                <div className="w-14 h-14 bg-amber-500/10 flex items-center justify-center text-amber-500 mb-6 group-hover:bg-amber-500 group-hover:text-white transition-all duration-300">
                  {usp.icon}
                </div>
                <h3 className="text-lg font-medium text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {usp.title}
                </h3>
                <p className="text-zinc-500 text-sm">{usp.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// References Section
const ReferencesSection = () => {
  const [activeFilter, setActiveFilter] = useState("all");
  
  const references = [
    {
      id: 1,
      category: "uj-epites",
      title: "Családi Ház",
      location: "Budaörs",
      image: IMAGES.portfolio2,
      size: "180 m²",
      duration: "8 hónap"
    },
    {
      id: 2,
      category: "felujitas",
      title: "Lakásfelújítás",
      location: "Budapest, XI. ker.",
      image: IMAGES.portfolio1,
      size: "75 m²",
      duration: "3 hónap"
    },
    {
      id: 3,
      category: "bovites",
      title: "Tetőtér Beépítés",
      location: "Szentendre",
      image: IMAGES.portfolio3,
      size: "120 m²",
      duration: "4 hónap"
    },
    {
      id: 4,
      category: "uj-epites",
      title: "Modern Villa",
      location: "Érd",
      image: IMAGES.workers,
      size: "240 m²",
      duration: "10 hónap"
    },
  ];

  const filters = [
    { id: "all", label: "Összes" },
    { id: "uj-epites", label: "Új Építés" },
    { id: "felujitas", label: "Felújítás" },
    { id: "bovites", label: "Bővítés" },
  ];

  const filteredReferences = activeFilter === "all" 
    ? references 
    : references.filter(r => r.category === activeFilter);

  return (
    <section id="referenciak" className="section-surface">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="section-label">Referenciák</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Amit építettünk,<br />
              <span className="text-gradient">az áll</span>
            </h2>
          </div>
        </SectionReveal>

        {/* Filters */}
        <SectionReveal delay={0.2}>
          <div className="flex justify-center gap-2 mb-12 border-b border-white/10 pb-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`portfolio-filter-btn ${activeFilter === filter.id ? "active" : ""}`}
                data-testid={`filter-${filter.id}`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </SectionReveal>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeFilter}
            className="grid md:grid-cols-2 gap-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filteredReferences.map((ref, index) => (
              <SectionReveal key={ref.id} delay={index * 0.1}>
                <div className="reference-card-premium" data-testid={`reference-card-${index}`}>
                  <div className="image-container">
                    <img src={ref.image} alt={ref.title} />
                    <div className="overlay" />
                    <div className="category-badge">
                      {filters.find(f => f.id === ref.category)?.label}
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-2 text-zinc-500 text-sm mb-2">
                      <MapPin size={14} />
                      {ref.location}
                    </div>
                    <h3 className="text-xl font-medium text-white mb-4" style={{ fontFamily: "'Outfit', sans-serif" }}>
                      {ref.title}
                    </h3>
                    <div className="flex gap-6 text-sm">
                      <div>
                        <span className="text-zinc-500">Méret: </span>
                        <span className="text-white">{ref.size}</span>
                      </div>
                      <div>
                        <span className="text-zinc-500">Időtartam: </span>
                        <span className="text-white">{ref.duration}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};

// Process Section
const ProcessSection = () => {
  const steps = [
    { icon: <Phone size={20} />, num: "01", title: "Konzultáció", desc: "Ingyenes felmérés helyszínen" },
    { icon: <Ruler size={20} />, num: "02", title: "Tervezés", desc: "Részletes műszaki terv" },
    { icon: <FileText size={20} />, num: "03", title: "Árajánlat", desc: "Tételes, fix ajánlat" },
    { icon: <HardHat size={20} />, num: "04", title: "Kivitelezés", desc: "Saját csapattal dolgozunk" },
    { icon: <Target size={20} />, num: "05", title: "Átadás", desc: "5 év garanciával" },
  ];

  return (
    <section id="folyamat" className="section-dark">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Hogyan dolgozunk?</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
              5 lépés az<br />
              <span className="text-gradient">álomotthonig</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="flex flex-col md:flex-row justify-between relative">
          {/* Timeline line for desktop */}
          <div className="hidden md:block absolute top-5 left-[10%] right-[10%] h-[2px] bg-gradient-to-r from-amber-500 via-amber-500/50 to-white/10" />
          
          {steps.map((step, index) => (
            <SectionReveal key={index} delay={index * 0.1}>
              <div className="timeline-step mb-8 md:mb-0" data-testid={`process-step-${index}`}>
                <div className="timeline-dot text-white">
                  {step.num}
                </div>
                <h3 className="text-lg font-medium text-white mb-2" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {step.title}
                </h3>
                <p className="text-zinc-500 text-sm max-w-[150px] mx-auto">{step.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// Testimonials Section
const TestimonialsSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  
  const testimonials = [
    {
      name: "Kovács Péter",
      role: "Családi ház építtető",
      text: "Végre egy cég, aki tartja a szavát. Időre, a megbeszélt áron készült el a házunk. 5 csillag, mindenkinek ajánlom!",
      rating: 5
    },
    {
      name: "Nagy Eszter",
      role: "Lakásfelújítás",
      text: "A heti fotós riportok nagyon megnyugtatóak voltak. Minden héten láttam, hol tartunk. Profi csapat!",
      rating: 5
    },
    {
      name: "Szabó János",
      role: "Tetőtér beépítés",
      text: "Már 3 céggel próbálkoztam korábban, egyikkel sem sikerült. A Báza-Bau volt az első, aki végigvitte a projektet.",
      rating: 5
    },
  ];

  return (
    <section className="section-surface">
      <div className="container-premium">
        <SectionReveal>
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="section-label">Vélemények</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Amit ügyfeleink<br />
              <span className="text-gradient">mondanak</span>
            </h2>
          </div>
        </SectionReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <SectionReveal key={index} delay={index * 0.1}>
              <div className="testimonial-card h-full">
                <Quotes size={40} className="text-amber-500/30 mb-4" weight="fill" />
                <p className="text-zinc-300 mb-6 leading-relaxed">{testimonial.text}</p>
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="text-amber-500" weight="fill" />
                  ))}
                </div>
                <div className="border-t border-white/10 pt-4">
                  <div className="font-medium text-white">{testimonial.name}</div>
                  <div className="text-zinc-500 text-sm">{testimonial.role}</div>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

// Quote Calculator / Form Section
const QuoteFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service_type: "",
    location: "",
    project_description: "",
    budget_range: "",
    size: ""
  });
  const [loading, setLoading] = useState(false);
  const [estimatedPrice, setEstimatedPrice] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
    
    // Smart calculator logic
    if (name === "size" || name === "service_type") {
      const size = name === "size" ? value : formData.size;
      const service = name === "service_type" ? value : formData.service_type;
      
      if (size && service) {
        const sizeNum = parseInt(size);
        let pricePerSqm = 0;
        
        switch(service) {
          case "new-build": pricePerSqm = 450000; break;
          case "renovation": pricePerSqm = 180000; break;
          case "roofing": pricePerSqm = 120000; break;
          case "extension": pricePerSqm = 380000; break;
          default: pricePerSqm = 200000;
        }
        
        const total = sizeNum * pricePerSqm;
        setEstimatedPrice(total);
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await axios.post(`${API}/quote-request`, formData);
      toast.success("Köszönjük! Ajánlatkérését megkaptuk, hamarosan felvesszük Önnel a kapcsolatot!");
      setFormData({
        name: "",
        email: "",
        phone: "",
        service_type: "",
        location: "",
        project_description: "",
        budget_range: "",
        size: ""
      });
      setEstimatedPrice(null);
    } catch (error) {
      toast.error("Hiba történt. Kérjük, próbálja újra!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('hu-HU').format(price);
  };

  return (
    <section id="ajanlatkerem" className="section-dark">
      <div className="container-premium">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Left side - Info */}
          <SectionReveal>
            <span className="section-label">Ajánlatkérés</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
              Kezdjük el<br />
              <span className="text-gradient">együtt</span>
            </h2>
            <p className="text-zinc-400 text-lg mb-10 leading-relaxed">
              Töltse ki az űrlapot, és 48 órán belül felvesszük Önnel a kapcsolatot 
              ingyenes helyszíni felmérés egyeztetése céljából.
            </p>

            {/* Smart Price Estimator */}
            {estimatedPrice && (
              <motion.div 
                className="bg-amber-500/10 border border-amber-500/30 p-6 mb-10"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <div className="text-sm text-amber-400 mb-2">Becsült költség*</div>
                <div className="text-3xl font-bold text-white" style={{ fontFamily: "'Outfit', sans-serif" }}>
                  {formatPrice(estimatedPrice)} - {formatPrice(estimatedPrice * 1.2)} Ft
                </div>
                <div className="text-xs text-zinc-500 mt-2">
                  *Tájékoztató jellegű. A pontos ár helyszíni felmérés után.
                </div>
              </motion.div>
            )}

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/10 flex items-center justify-center">
                  <Phone size={24} className="text-amber-500" />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Telefonszám</div>
                  <div className="font-medium text-white">Hamarosan elérhető</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/10 flex items-center justify-center">
                  <Envelope size={24} className="text-amber-500" />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Email</div>
                  <div className="font-medium text-white">Hamarosan elérhető</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-500/10 flex items-center justify-center">
                  <MapPin size={24} className="text-amber-500" />
                </div>
                <div>
                  <div className="text-sm text-zinc-500">Szolgáltatási terület</div>
                  <div className="font-medium text-white">Egész Magyarország</div>
                </div>
              </div>
            </div>
          </SectionReveal>

          {/* Right side - Form */}
          <SectionReveal delay={0.2}>
            <div className="calculator-container">
              <form onSubmit={handleSubmit} className="space-y-5" data-testid="quote-form">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Név *</label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Teljes név"
                      required
                      className="input-dark rounded-none"
                      data-testid="quote-form-name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Telefon *</label>
                    <Input
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="+36 XX XXX XXXX"
                      required
                      className="input-dark rounded-none"
                      data-testid="quote-form-phone"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Email *</label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="pelda@email.hu"
                    required
                    className="input-dark rounded-none"
                    data-testid="quote-form-email"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Szolgáltatás *</label>
                    <Select 
                      value={formData.service_type} 
                      onValueChange={(value) => handleSelectChange("service_type", value)}
                    >
                      <SelectTrigger className="input-dark rounded-none" data-testid="quote-form-service">
                        <SelectValue placeholder="Válasszon" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="new-build">Kulcsrakész házépítés</SelectItem>
                        <SelectItem value="renovation">Felújítás</SelectItem>
                        <SelectItem value="roofing">Tetőfelújítás</SelectItem>
                        <SelectItem value="extension">Bővítés</SelectItem>
                        <SelectItem value="interior">Belsőépítészet</SelectItem>
                        <SelectItem value="other">Egyéb</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-2">Méret (m²)</label>
                    <Select 
                      value={formData.size} 
                      onValueChange={(value) => handleSelectChange("size", value)}
                    >
                      <SelectTrigger className="input-dark rounded-none" data-testid="quote-form-size">
                        <SelectValue placeholder="Válasszon" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="50">~50 m²</SelectItem>
                        <SelectItem value="80">~80 m²</SelectItem>
                        <SelectItem value="100">~100 m²</SelectItem>
                        <SelectItem value="150">~150 m²</SelectItem>
                        <SelectItem value="200">~200 m²</SelectItem>
                        <SelectItem value="250">250+ m²</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Helyszín *</label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Város, irányítószám"
                    required
                    className="input-dark rounded-none"
                    data-testid="quote-form-location"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Projekt leírása *</label>
                  <Textarea
                    name="project_description"
                    value={formData.project_description}
                    onChange={handleChange}
                    placeholder="Írja le röviden, milyen munkát szeretne..."
                    required
                    rows={4}
                    className="input-dark rounded-none resize-none"
                    data-testid="quote-form-description"
                  />
                </div>

                <Button 
                  type="submit" 
                  className="btn-amber amber-glow w-full text-base"
                  disabled={loading}
                  data-testid="quote-form-submit"
                >
                  {loading ? "Küldés..." : "Ajánlatot kérek"}
                  {!loading && <ArrowRight weight="bold" className="ml-2" size={20} />}
                </Button>

                <p className="text-xs text-zinc-600 text-center">
                  Az ajánlatkérés díjmentes és kötelezettségmentes.
                </p>
              </form>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => (
  <section className="py-24 md:py-32 relative overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-br from-amber-600 to-amber-800" />
    <div 
      className="absolute inset-0 opacity-10"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
      }}
    />
    
    <div className="container-premium relative z-10 text-center">
      <SectionReveal>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-medium tracking-tight text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>
          Készen áll az építkezésre?
        </h2>
        <p className="text-white/80 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
          Ne halassza tovább álmai otthonát. Vegye fel velünk a kapcsolatot most.
        </p>
        <a href="#ajanlatkerem">
          <Button 
            className="bg-white text-amber-700 hover:bg-zinc-100 font-semibold px-10 py-6 text-lg transition-all duration-300 shadow-2xl"
            data-testid="cta-button"
          >
            Ingyenes Konzultációt Kérek
            <ArrowRight weight="bold" className="ml-2" size={22} />
          </Button>
        </a>
      </SectionReveal>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer id="kapcsolat" className="bg-[#050505] py-20 relative overflow-hidden">
    <div className="container-premium relative z-10">
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-16">
        <div className="lg:col-span-2">
          <img src={IMAGES.logo} alt="Báza-Bau Kft." className="h-14 mb-6" />
          <p className="text-zinc-500 max-w-md leading-relaxed mb-6">
            Prémium minőségű generálkivitelezés kedvező áron, egész Magyarországon. 
            Építünk, amiben élni jó.
          </p>
          <div className="inline-block bg-amber-500/10 border border-amber-500/20 px-4 py-2 text-amber-500 text-sm font-medium">
            Környezettudatos Építkezés
          </div>
        </div>
        
        <div>
          <h4 className="font-semibold text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>Szolgáltatások</h4>
          <ul className="space-y-3 text-zinc-500">
            <li><a href="#szolgaltatasok" className="hover:text-amber-500 transition-colors">Kulcsrakész házépítés</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-amber-500 transition-colors">Felújítás</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-amber-500 transition-colors">Tetőfelújítás</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-amber-500 transition-colors">Bővítés</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-amber-500 transition-colors">Belsőépítészet</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-semibold text-white mb-6" style={{ fontFamily: "'Outfit', sans-serif" }}>Kapcsolat</h4>
          <ul className="space-y-4 text-zinc-500">
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-amber-500" />
              Egész Magyarország
            </li>
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-amber-500" />
              Hamarosan
            </li>
            <li className="flex items-center gap-3">
              <Envelope size={18} className="text-amber-500" />
              Hamarosan
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-zinc-600 text-sm">
          © 2025 Báza-Bau Kft. Minden jog fenntartva.
        </p>
        <div className="flex gap-6 text-zinc-600 text-sm">
          <a href="#" className="hover:text-amber-500 transition-colors">Adatvédelem</a>
          <a href="#" className="hover:text-amber-500 transition-colors">Impresszum</a>
          <a href="#" className="hover:text-amber-500 transition-colors">ÁSZF</a>
        </div>
      </div>
    </div>
    
    {/* Watermark */}
    <div className="footer-watermark">
      <div className="footer-brand text-center">BÁZA-BAU</div>
    </div>
  </footer>
);

// Main Landing Page
const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0A]" data-testid="landing-page">
      <Toaster position="top-center" theme="dark" richColors />
      <Header />
      <HeroSection />
      <StatsSection />
      <ProblemSolutionSection />
      <ServicesSection />
      <USPSection />
      <ReferencesSection />
      <ProcessSection />
      <TestimonialsSection />
      <QuoteFormSection />
      <CTASection />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
