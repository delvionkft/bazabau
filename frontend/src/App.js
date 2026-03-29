import { useState, useEffect, useRef } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import axios from "axios";
import { Toaster, toast } from "sonner";
import { 
  Home, 
  RefreshCw, 
  Layers, 
  Leaf, 
  PaintBucket,
  Shield,
  Clock,
  Users,
  Award,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Menu,
  X,
  ChevronRight,
  ArrowRight,
  Hammer,
  Building2,
  Sparkles,
  Target,
  FileText,
  Handshake
} from "lucide-react";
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

// Logo Component
const Logo = () => (
  <img 
    src="https://customer-assets.emergentagent.com/job_hazepites-preview/artifacts/eid12qjm_WhatsApp%20Image%202026-03-26%20at%2023.02.17.jpeg" 
    alt="Báza-Bau Kft. Logo" 
    className="h-12 md:h-14 w-auto"
  />
);

// Navigation Component
const Navigation = ({ isScrolled }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "#szolgaltatasok", label: "Szolgáltatások" },
    { href: "#miert-mi", label: "Miért mi?" },
    { href: "#referenciak", label: "Referenciák" },
    { href: "#folyamat", label: "Folyamat" },
    { href: "#kapcsolat", label: "Kapcsolat" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
      isScrolled ? "glass shadow-lg py-3" : "bg-transparent py-5"
    }`}>
      <div className="container-custom flex items-center justify-between">
        <a href="#hero" className="flex items-center gap-3">
          <Logo />
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link text-sm ${isScrolled ? "text-[#1B4332]" : "text-white"}`}
            >
              {link.label}
            </a>
          ))}
          <a href="#ajanlatkerem">
            <Button 
              className="btn-primary text-sm"
              data-testid="nav-cta-button"
            >
              Ajánlatot kérek
            </Button>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden p-2"
          onClick={() => setMobileMenuOpen(true)}
          data-testid="mobile-menu-button"
        >
          <Menu className={isScrolled ? "text-[#1B4332]" : "text-white"} size={28} />
        </button>

        {/* Mobile Menu Overlay */}
        <div 
          className={`mobile-menu-overlay ${mobileMenuOpen ? "open" : ""}`}
          onClick={() => setMobileMenuOpen(false)}
        />

        {/* Mobile Menu */}
        <div className={`mobile-menu ${mobileMenuOpen ? "open" : ""}`}>
          <div className="p-6">
            <div className="flex justify-between items-center mb-8">
              <Logo />
              <button onClick={() => setMobileMenuOpen(false)} data-testid="close-mobile-menu">
                <X className="text-[#1B4332]" size={28} />
              </button>
            </div>
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-[#1B4332] font-medium text-lg py-2 border-b border-gray-100"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a href="#ajanlatkerem" onClick={() => setMobileMenuOpen(false)}>
                <Button className="btn-primary w-full mt-4" data-testid="mobile-cta-button">
                  Ajánlatot kérek
                </Button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

// Hero Section Component
const HeroSection = () => (
  <section id="hero" className="hero-section flex items-center relative">
    <div 
      className="hero-background" 
      style={{ 
        backgroundImage: `url('https://images.unsplash.com/photo-1630705683475-c645b897ef22?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85')`
      }} 
    />
    <div className="hero-overlay" />
    
    {/* Decorative elements */}
    <div className="absolute top-20 right-10 leaf-decoration animate-float" />
    <div className="absolute bottom-40 left-10 leaf-decoration animate-float delay-500" style={{ transform: 'rotate(45deg)' }} />
    
    <div className="container-custom relative z-10 py-32 md:py-0">
      <div className="max-w-3xl">
        <div className="eco-badge mb-6 inline-block animate-fade-in-up">
          Környezettudatos építkezés
        </div>
        
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-fade-in-up delay-100">
          Építünk, amiben{" "}
          <span className="text-[#74C69D]">élni jó</span>
        </h1>
        
        <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed animate-fade-in-up delay-200">
          Nem ígérgetünk – teljesítünk. Prémium minőségű kivitelezés, 
          tisztességes árakon, határidőre. Egész Magyarországon.
        </p>
        
        <ul className="space-y-3 mb-10 animate-fade-in-up delay-300">
          {[
            "Fix árajánlat – nincs utólagos felár",
            "Saját szakembereink – nem alvállalkozói lánc",
            "5 év teljes körű garancia minden munkánkra"
          ].map((item, index) => (
            <li key={index} className="flex items-center gap-3 text-white">
              <CheckCircle className="text-[#74C69D] flex-shrink-0" size={22} />
              <span className="text-base md:text-lg">{item}</span>
            </li>
          ))}
        </ul>
        
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up delay-400">
          <a href="#ajanlatkerem">
            <Button 
              className="btn-primary animate-pulse-glow text-base"
              data-testid="hero-cta-button"
            >
              Kérjen ingyenes ajánlatot
              <ArrowRight className="ml-2" size={20} />
            </Button>
          </a>
          <a href="#referenciak">
            <Button 
              variant="outline" 
              className="border-2 border-white text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:bg-white hover:text-[#1B4332] bg-white/10 backdrop-blur-sm"
              data-testid="hero-secondary-button"
            >
              Referenciáink megtekintése
            </Button>
          </a>
        </div>
      </div>
    </div>
    
    {/* Scroll indicator */}
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
      <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
        <div className="w-1.5 h-3 bg-white/70 rounded-full" />
      </div>
    </div>
  </section>
);

// Stats Section
const StatsSection = () => {
  const stats = [
    { number: "150+", label: "Elkészült projekt" },
    { number: "12", label: "Év tapasztalat" },
    { number: "98%", label: "Elégedett ügyfél" },
    { number: "5 év", label: "Garancia" },
  ];

  return (
    <section className="bg-white py-12 md:py-16 border-b border-[#D8F3DC]">
      <div className="container-custom">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="stat-number text-4xl md:text-5xl font-bold mb-2">
                {stat.number}
              </div>
              <div className="text-[#6B7280] font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Problem Section
const ProblemSection = () => (
  <section className="section-padding bg-gradient-soft relative overflow-hidden">
    <div className="container-custom">
      <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
        <div className="animate-fade-in-up">
          <span className="text-[#40916C] font-semibold text-sm uppercase tracking-wider">
            Ismerjük a problémát
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B4332] mt-3 mb-6">
            Az építkezés nem lehet rémálom
          </h2>
          
          <div className="space-y-6">
            {[
              {
                title: "A kivitelező eltűnt a pénzzel",
                desc: "Előlegek, amik után nem történik semmi. Ismerős?"
              },
              {
                title: "A végén kétszer annyiba került",
                desc: "Rejtett költségek, előre nem jelzett munkák – klasszikus csapda."
              },
              {
                title: "Már 3 hónapja késnek",
                desc: "Csúszások, kifogások, ígéretek. Közben az albérletért fizet."
              },
              {
                title: "A minőség messze elmaradt",
                desc: "Olcsó anyagok, kontár munka, amiért drágán fizet később."
              }
            ].map((problem, index) => (
              <div key={index} className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <X className="text-red-500" size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-[#374151] mb-1">{problem.title}</h4>
                  <p className="text-[#6B7280]">{problem.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="animate-fade-in-up delay-200">
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl border border-[#D8F3DC]">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[#D8F3DC] flex items-center justify-center">
                <Shield className="text-[#2D6A4F]" size={28} />
              </div>
              <h3 className="text-2xl font-bold text-[#1B4332]">A mi megoldásunk</h3>
            </div>
            
            <div className="space-y-5">
              {[
                "Részletes, tételes árajánlat – amit aláír, azt fizeti",
                "Heti fotós dokumentáció az előrehaladásról",
                "Szerződéses határidő – késés esetén kompenzáció",
                "Csak minősített anyagok, bemutatóteremből választhat",
                "Saját projektmenedzser, aki csak Önnel foglalkozik"
              ].map((solution, index) => (
                <div key={index} className="flex gap-3 items-center">
                  <CheckCircle className="text-[#40916C] flex-shrink-0" size={22} />
                  <span className="text-[#374151] font-medium">{solution}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// Services Section
const ServicesSection = () => {
  const services = [
    {
      icon: <Home size={32} />,
      title: "Kulcsrakész Házépítés",
      description: "Tervezéstől az átadásig minden egy kézben. Személyre szabott otthonok, amelyek valóban az Ön igényeire épülnek."
    },
    {
      icon: <RefreshCw size={32} />,
      title: "Felújítás & Átalakítás",
      description: "Teljes körű lakásfelújítás és házátalakítás. Megőrizzük, ami értékes, megújítjuk, ami elavult."
    },
    {
      icon: <Layers size={32} />,
      title: "Tetőfelújítás",
      description: "Tetőcsere, szigetelés, tetőtér-beépítés. Professzionális megoldások minden tetőtípushoz."
    },
    {
      icon: <Building2 size={32} />,
      title: "Bővítés & Hozzáépítés",
      description: "Többre van szükség? Bővítjük otthonát úgy, mintha mindig is így lett volna."
    },
    {
      icon: <PaintBucket size={32} />,
      title: "Belsőépítészet",
      description: "Gépészet, villanyszerelés, burkolás, festés - minden belső munkálat egy kivitelezővel."
    },
    {
      icon: <Leaf size={32} />,
      title: "Energiahatékony Megoldások",
      description: "Hőszigetelés, napelem előkészítés, passzívház elemek. Spóroljon hosszú távon."
    }
  ];

  return (
    <section id="szolgaltatasok" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#40916C] font-semibold text-sm uppercase tracking-wider">
            Szolgáltatásaink
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B4332] mt-3 mb-4">
            Minden építési igényre megoldás
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg">
            Nem csak felépítjük – végigkísérjük az egész folyamaton
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card"
              data-testid={`service-card-${index}`}
            >
              <div className="w-16 h-16 rounded-2xl bg-[#D8F3DC] flex items-center justify-center mb-6 text-[#2D6A4F]">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1B4332] mb-3">
                {service.title}
              </h3>
              <p className="text-[#6B7280] leading-relaxed">
                {service.description}
              </p>
              <a href="#ajanlatkerem" className="inline-flex items-center gap-2 text-[#2D6A4F] font-semibold mt-4 group">
                Érdeklődöm
                <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Why Us Section
const WhyUsSection = () => {
  const usps = [
    {
      icon: <Shield size={28} />,
      title: "Nem ígéret – garancia",
      description: "5 év teljes körű jótállás minden munkánkra. Nem apróbetűs, hanem valódi fedezet."
    },
    {
      icon: <Users size={28} />,
      title: "Saját csapat, nem lánc",
      description: "Nálunk dolgozó szakemberek, akiket ismerünk. Nem random alvállalkozók, akik holnap már máshol vannak."
    },
    {
      icon: <Clock size={28} />,
      title: "Ha késünk, fizetünk",
      description: "Szerződéses határidő kötbérrel. Ha nem készülünk el időre, az a mi pénztárcánkból fáj."
    },
    {
      icon: <FileText size={28} />,
      title: "Tételes árajánlat",
      description: "Minden tétel, minden munkaóra, minden anyag külön. Nincs 'egyéb költség' meglepetés."
    },
    {
      icon: <Award size={28} />,
      title: "Minősített anyagok",
      description: "Csak olyan anyagokkal dolgozunk, amiket mi is beépítenénk a saját otthonunkba."
    },
    {
      icon: <Sparkles size={28} />,
      title: "Heti fotóriport",
      description: "Minden héten részletes képes beszámoló. Látja, hol tartunk – még ha 100 km-re is lakik."
    }
  ];

  return (
    <section id="miert-mi" className="section-padding bg-[#FEFDF8] relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-white to-transparent" />
      
      <div className="container-custom relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#40916C] font-semibold text-sm uppercase tracking-wider">
            Miért minket válasszon?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B4332] mt-3 mb-4">
            6 ok, amiért mások vagyunk
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg">
            Nem marketing szöveg – ezeket tényleg így csináljuk
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {usps.map((usp, index) => (
            <div 
              key={index} 
              className="usp-card"
              data-testid={`usp-card-${index}`}
            >
              <div className="w-12 h-12 rounded-xl bg-[#2D6A4F] flex items-center justify-center mb-4 text-white">
                {usp.icon}
              </div>
              <h3 className="text-lg font-bold text-[#1B4332] mb-2">
                {usp.title}
              </h3>
              <p className="text-[#6B7280] text-sm leading-relaxed">
                {usp.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// References Section
const ReferencesSection = () => {
  const references = [
    {
      image: "https://images.unsplash.com/photo-1599566224490-bb402a0b29e9?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
      title: "Családi Ház Építése",
      location: "Budaörs",
      type: "Új építés",
      description: "180 m² kulcsrakész családi ház építése 8 hónap alatt. A megrendelő 3 gyermekes család volt, akik energiahatékony otthont szerettek volna.",
      result: "8 hónap alatt kulcsrakész, A+ energetikai besorolás"
    },
    {
      image: "https://images.unsplash.com/photo-1772567733000-5d5acb9ef4f9?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
      title: "Teljes Lakásfelújítás",
      location: "Budapest, XI. kerület",
      type: "Felújítás",
      description: "75 m²-es panel lakás teljes átalakítása. Új fürdőszoba, konyha, elektromos hálózat, gépészet.",
      result: "35%-kal magasabb bérleti díj a felújítás után"
    },
    {
      image: "https://images.unsplash.com/photo-1763665814538-8ba04597286c?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85",
      title: "Tetőtér Beépítés",
      location: "Szentendre",
      type: "Bővítés",
      description: "120 m² tetőtér beépítése meglévő családi házhoz. 2 új szoba, fürdő, tároló.",
      result: "50% több élettér költözés nélkül"
    }
  ];

  return (
    <section id="referenciak" className="section-padding bg-white">
      <div className="container-custom">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#40916C] font-semibold text-sm uppercase tracking-wider">
            Referenciák
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1B4332] mt-3 mb-4">
            Amit építettünk, az áll
          </h2>
          <p className="text-[#6B7280] text-base md:text-lg">
            Néhány projekt, amire különösen büszkék vagyunk
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {references.map((ref, index) => (
            <div 
              key={index} 
              className="reference-card"
              data-testid={`reference-card-${index}`}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={ref.image} 
                  alt={ref.title}
                  className="w-full h-full object-cover transition-transform duration-700 hover:scale-110"
                />
                <div className="absolute top-4 left-4">
                  <span className="eco-badge">{ref.type}</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 text-[#6B7280] text-sm mb-2">
                  <MapPin size={14} />
                  {ref.location}
                </div>
                <h3 className="text-xl font-bold text-[#1B4332] mb-3">
                  {ref.title}
                </h3>
                <p className="text-[#6B7280] text-sm mb-4 leading-relaxed">
                  {ref.description}
                </p>
                <div className="bg-[#D8F3DC] rounded-lg p-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-[#2D6A4F]" size={18} />
                    <span className="text-[#1B4332] font-semibold text-sm">
                      {ref.result}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Process Section
const ProcessSection = () => {
  const steps = [
    {
      icon: <Phone size={28} />,
      number: "01",
      title: "Első konzultáció",
      description: "Ingyenes felmérés helyszínen. Megismerjük az igényeit, felmérjük a lehetőségeket."
    },
    {
      icon: <FileText size={28} />,
      number: "02",
      title: "Részletes ajánlat",
      description: "Tételes árajánlat 5 munkanapon belül. Minden költség, minden munka, tisztán és érthetően."
    },
    {
      icon: <Handshake size={28} />,
      number: "03",
      title: "Szerződéskötés",
      description: "Átlátható szerződés, fix határidőkkel. Nincs apróbetűs trükk."
    },
    {
      icon: <Hammer size={28} />,
      number: "04",
      title: "Kivitelezés",
      description: "Saját csapatunk munkába áll. Heti beszámolók, folyamatos kommunikáció."
    },
    {
      icon: <Target size={28} />,
      number: "05",
      title: "Átadás & garancia",
      description: "Tételes átadás-átvétel, majd 5 év garancia. Nem tűnünk el a pénzzel."
    }
  ];

  return (
    <section id="folyamat" className="section-padding bg-[#1B4332] text-white relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
        }} />
      </div>
      
      <div className="container-custom relative">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#74C69D] font-semibold text-sm uppercase tracking-wider">
            Hogyan dolgozunk?
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3 mb-4">
            5 lépés az álomotthonig
          </h2>
          <p className="text-gray-300 text-base md:text-lg">
            Egyszerű, átlátható folyamat – nincsenek meglepetések
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-8 md:gap-4">
          {steps.map((step, index) => (
            <div 
              key={index} 
              className="text-center relative"
              data-testid={`process-step-${index}`}
            >
              {/* Connector line for desktop */}
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-[#40916C] to-[#74C69D]" />
              )}
              
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#40916C] to-[#74C69D] flex items-center justify-center mx-auto mb-4 relative z-10 shadow-lg">
                {step.icon}
              </div>
              <div className="text-[#74C69D] font-bold text-sm mb-2">{step.number}</div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Quote Form Section
const QuoteFormSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service_type: "",
    location: "",
    project_description: "",
    budget_range: "",
    timeline: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFormData({ ...formData, [name]: value });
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
        timeline: ""
      });
    } catch (error) {
      toast.error("Hiba történt az ajánlatkérés küldésekor. Kérjük, próbálja újra!");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="ajanlatkerem" className="section-padding bg-gradient-soft">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="text-[#40916C] font-semibold text-sm uppercase tracking-wider">
              Ajánlatkérés
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-[#1B4332] mt-3 mb-6">
              Kezdjük el együtt!
            </h2>
            <p className="text-[#6B7280] text-lg mb-8">
              Töltse ki az űrlapot, és 48 órán belül felvesszük Önnel a kapcsolatot 
              egy ingyenes helyszíni felmérés egyeztetése céljából.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D8F3DC] flex items-center justify-center">
                  <Phone className="text-[#2D6A4F]" size={24} />
                </div>
                <div>
                  <div className="text-sm text-[#6B7280]">Telefonszám</div>
                  <div className="font-semibold text-[#1B4332]">Hamarosan elérhető</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D8F3DC] flex items-center justify-center">
                  <Mail className="text-[#2D6A4F]" size={24} />
                </div>
                <div>
                  <div className="text-sm text-[#6B7280]">Email</div>
                  <div className="font-semibold text-[#1B4332]">Hamarosan elérhető</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D8F3DC] flex items-center justify-center">
                  <MapPin className="text-[#2D6A4F]" size={24} />
                </div>
                <div>
                  <div className="text-sm text-[#6B7280]">Szolgáltatási terület</div>
                  <div className="font-semibold text-[#1B4332]">Egész Magyarország</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-5" data-testid="quote-form">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Név *</label>
                  <Input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Teljes név"
                    required
                    className="form-input"
                    data-testid="quote-form-name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Telefon *</label>
                  <Input
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+36 XX XXX XXXX"
                    required
                    className="form-input"
                    data-testid="quote-form-phone"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Email *</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="pelda@email.hu"
                  required
                  className="form-input"
                  data-testid="quote-form-email"
                />
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Szolgáltatás *</label>
                  <Select 
                    value={formData.service_type} 
                    onValueChange={(value) => handleSelectChange("service_type", value)}
                  >
                    <SelectTrigger className="form-input" data-testid="quote-form-service">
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
                  <label className="block text-sm font-medium text-[#374151] mb-2">Helyszín *</label>
                  <Input
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Város, irányítószám"
                    required
                    className="form-input"
                    data-testid="quote-form-location"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Költségkeret</label>
                  <Select 
                    value={formData.budget_range} 
                    onValueChange={(value) => handleSelectChange("budget_range", value)}
                  >
                    <SelectTrigger className="form-input" data-testid="quote-form-budget">
                      <SelectValue placeholder="Opcionális" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="under-10m">10 millió Ft alatt</SelectItem>
                      <SelectItem value="10-30m">10-30 millió Ft</SelectItem>
                      <SelectItem value="30-50m">30-50 millió Ft</SelectItem>
                      <SelectItem value="50-100m">50-100 millió Ft</SelectItem>
                      <SelectItem value="over-100m">100 millió Ft felett</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#374151] mb-2">Tervezett időpont</label>
                  <Select 
                    value={formData.timeline} 
                    onValueChange={(value) => handleSelectChange("timeline", value)}
                  >
                    <SelectTrigger className="form-input" data-testid="quote-form-timeline">
                      <SelectValue placeholder="Opcionális" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="asap">Mielőbb</SelectItem>
                      <SelectItem value="1-3-months">1-3 hónapon belül</SelectItem>
                      <SelectItem value="3-6-months">3-6 hónapon belül</SelectItem>
                      <SelectItem value="6-12-months">6-12 hónapon belül</SelectItem>
                      <SelectItem value="over-1-year">1 éven túl</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#374151] mb-2">Projekt leírása *</label>
                <Textarea
                  name="project_description"
                  value={formData.project_description}
                  onChange={handleChange}
                  placeholder="Írja le röviden, milyen munkát szeretne elvégeztetni..."
                  required
                  rows={4}
                  className="form-input resize-none"
                  data-testid="quote-form-description"
                />
              </div>

              <Button 
                type="submit" 
                className="btn-primary w-full"
                disabled={loading}
                data-testid="quote-form-submit"
              >
                {loading ? "Küldés..." : "Ajánlatot kérek"}
                {!loading && <ArrowRight className="ml-2" size={20} />}
              </Button>

              <p className="text-xs text-[#9CA3AF] text-center">
                Az ajánlatkérés díjmentes és kötelezettségmentes.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

// CTA Section
const CTASection = () => (
  <section className="cta-section py-20 relative">
    <div className="container-custom relative z-10 text-center">
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
        Készen áll az építkezésre?
      </h2>
      <p className="text-gray-200 text-lg md:text-xl mb-10 max-w-2xl mx-auto">
        Ne halassza tovább álmai otthonát. Vegye fel velünk a kapcsolatot, 
        és kezdjük el együtt megtervezni a jövőjét.
      </p>
      <a href="#ajanlatkerem">
        <Button 
          className="bg-white text-[#1B4332] hover:bg-[#D8F3DC] font-semibold px-10 py-6 rounded-full text-lg transition-all duration-300 shadow-xl hover:shadow-2xl"
          data-testid="cta-button"
        >
          Ingyenes konzultációt kérek
          <ArrowRight className="ml-2" size={22} />
        </Button>
      </a>
    </div>
  </section>
);

// Footer
const Footer = () => (
  <footer className="bg-[#0F2921] text-white py-16">
    <div className="container-custom">
      <div className="grid md:grid-cols-4 gap-10">
        <div className="md:col-span-2">
          <Logo />
          <p className="text-gray-400 mt-4 max-w-md leading-relaxed">
            Prémium minőségű generálkivitelezés kedvező áron, egész Magyarországon. 
            Építünk, amiben élni jó.
          </p>
          <div className="eco-badge mt-4 inline-block">
            Környezettudatos építkezés
          </div>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Szolgáltatások</h4>
          <ul className="space-y-2 text-gray-400">
            <li><a href="#szolgaltatasok" className="hover:text-[#74C69D] transition-colors">Kulcsrakész házépítés</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-[#74C69D] transition-colors">Felújítás</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-[#74C69D] transition-colors">Tetőfelújítás</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-[#74C69D] transition-colors">Bővítés</a></li>
            <li><a href="#szolgaltatasok" className="hover:text-[#74C69D] transition-colors">Belsőépítészet</a></li>
          </ul>
        </div>
        
        <div>
          <h4 className="font-bold text-lg mb-4">Kapcsolat</h4>
          <ul className="space-y-3 text-gray-400">
            <li className="flex items-center gap-2">
              <MapPin size={16} className="text-[#74C69D]" />
              Egész Magyarország
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="text-[#74C69D]" />
              Hamarosan
            </li>
            <li className="flex items-center gap-2">
              <Mail size={16} className="text-[#74C69D]" />
              Hamarosan
            </li>
          </ul>
        </div>
      </div>
      
      <div className="border-t border-[#1B4332] mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-gray-500 text-sm">
          © 2025 Báza-Bau Kft. Minden jog fenntartva.
        </p>
        <div className="flex gap-6 text-gray-500 text-sm">
          <a href="#" className="hover:text-[#74C69D] transition-colors">Adatvédelem</a>
          <a href="#" className="hover:text-[#74C69D] transition-colors">Impresszum</a>
          <a href="#" className="hover:text-[#74C69D] transition-colors">ÁSZF</a>
        </div>
      </div>
    </div>
  </footer>
);

// Main Landing Page Component
const LandingPage = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen" data-testid="landing-page">
      <Toaster position="top-center" richColors />
      <Navigation isScrolled={isScrolled} />
      <HeroSection />
      <StatsSection />
      <ProblemSection />
      <ServicesSection />
      <WhyUsSection />
      <ReferencesSection />
      <ProcessSection />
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
