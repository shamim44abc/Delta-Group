"use client";

import React, { useMemo, useState, useEffect } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, GraduationCap, BookOpen,
  ShoppingBag, Sparkles, Sprout, Code2, Wifi, Cpu, CarFront,
  BusFront, Truck, Hospital, Pill, Building2, Smartphone,
  HeartHandshake, Mail, MapPin, Phone, ChevronRight,
  Layers3, ShieldCheck, Target, Lightbulb, Search,
  ArrowUp, Filter, Clock, Send, CheckCircle2
} from "lucide-react";

/* ═════════════════════════════════════════════
   DATA
═════════════════════════════════════════════ */
const companies = [
  {
    name: "Delta Classroom", category: "EdTech Platform", number: "01",
    description: "Academic learning, online education and admission preparation in one learning ecosystem.",
    icon: GraduationCap, color: "blue", slug: "delta-classroom",
    services: ["Online Courses", "Admission Preparation", "Live Classes", "Study Materials"],
    established: "2021",
  },
  {
    name: "Delta Publication", category: "Publishing & Education", number: "02",
    description: "Books, learning resources and publishing solutions for curious minds.",
    icon: BookOpen, color: "amber", slug: "delta-publication",
    services: ["Academic Books", "E-Books", "Printing Solutions", "Author Support"],
    established: "2020",
  },
  {
    name: "Delta Shop", category: "E-Commerce", number: "03",
    description: "A convenient online shopping destination for everyday products and essentials.",
    icon: ShoppingBag, color: "rose", slug: "delta-shop",
    services: ["Online Marketplace", "Home Delivery", "Cash on Delivery", "Product Warranty"],
    established: "2021",
  },
  {
    name: "Delta Fashion & Cosmetics", category: "Fashion & Beauty", number: "04",
    description: "Fashion, lifestyle, beauty and cosmetic products for modern living.",
    icon: Sparkles, color: "purple", slug: "delta-fashion",
    services: ["Men's & Women's Fashion", "Beauty Products", "Skincare", "Accessories"],
    established: "2022",
  },
  {
    name: "Delta Agri Project", category: "Agriculture", number: "05",
    description: "Agricultural development and innovative farming initiatives.",
    icon: Sprout, color: "green", slug: "delta-agri",
    services: ["Modern Farming", "Agri Research", "Farmer Training", "Organic Produce"],
    established: "2019",
  },
  {
    name: "Delta Software Service", category: "Software Company", number: "06",
    description: "Software development, IT services and practical digital solutions.",
    icon: Code2, color: "cyan", slug: "delta-software",
    services: ["Web Development", "Mobile Apps", "Custom Software", "IT Consulting"],
    established: "2018",
  },
  {
    name: "Delta ISP", category: "Internet Service Provider", number: "07",
    description: "Internet connectivity and networking services for homes and businesses.",
    icon: Wifi, color: "sky", slug: "delta-isp",
    services: ["Broadband Internet", "Corporate Network", "Hotspot Solutions", "24/7 Support"],
    established: "2020",
  },
  {
    name: "Delta Electronics", category: "Electronics & Technology", number: "08",
    description: "Electronics, technology products and smart solutions.",
    icon: Cpu, color: "slate", slug: "delta-electronics",
    services: ["Consumer Electronics", "Smart Devices", "Repair Services", "B2B Supply"],
    established: "2019",
  },
  {
    name: "Delta Electric Car and Truck Company", category: "Electric Mobility", number: "09",
    description: "Electric cars, trucks and next-generation mobility solutions.",
    icon: CarFront, color: "teal", slug: "delta-ev",
    services: ["Electric Cars", "Electric Trucks", "Charging Solutions", "Fleet Management"],
    established: "2023",
  },
  {
    name: "Delta Express", category: "Bus Service", number: "10",
    description: "Passenger transportation focused on comfortable and dependable journeys.",
    icon: BusFront, color: "orange", slug: "delta-express",
    services: ["Intercity Bus", "Online Ticketing", "AC & Non-AC", "Parcel on Bus"],
    established: "2017",
  },
  {
    name: "Delta Transport and Courier Service", category: "Transport & Logistics", number: "11",
    description: "Transportation, parcel delivery and courier services.",
    icon: Truck, color: "yellow", slug: "delta-courier",
    services: ["Parcel Delivery", "Cargo Transport", "Same-Day Delivery", "Corporate Logistics"],
    established: "2018",
  },
  {
    name: "Delta Hospital", category: "Healthcare", number: "12",
    description: "A healthcare initiative centred on accessible, patient-focused care.",
    icon: Hospital, color: "red", slug: "delta-hospital",
    services: ["24/7 Emergency", "Diagnostic Lab", "Outpatient Care", "Ambulance Service"],
    established: "2022",
  },
  {
    name: "Delta Pharmaceuticals Ltd.", category: "Pharmaceuticals", number: "13",
    description: "A pharmaceutical business initiative focused on healthcare solutions.",
    icon: Pill, color: "emerald", slug: "delta-pharma",
    services: ["Medicine Manufacturing", "Quality Control", "Distribution", "R&D"],
    established: "2023",
  },
  {
    name: "Delta Real Estate Ltd.", category: "Real Estate", number: "14",
    description: "Property development and modern real estate solutions.",
    icon: Building2, color: "stone", slug: "delta-realestate",
    services: ["Apartment Projects", "Land Development", "Property Consultancy", "Rental Management"],
    established: "2020",
  },
  {
    name: "Social Communication & E-Payment", category: "Social Technology & Fintech", number: "15",
    description: "A social communication application and electronic payment ecosystem.",
    icon: Smartphone, color: "violet", slug: "delta-social-pay",
    services: ["Messaging App", "Digital Wallet", "Bill Payment", "Money Transfer"],
    established: "2024",
  },
  {
    name: "Delta Foundation", category: "Human Support", number: "16",
    description: "Humanitarian support, social welfare and community development.",
    icon: HeartHandshake, color: "pink", slug: "delta-foundation",
    services: ["Charity Programs", "Education Support", "Health Camps", "Disaster Relief"],
    established: "2016",
  },
];

const colorMap = {
  blue: "bg-blue-50 text-blue-700 ring-blue-100",
  amber: "bg-amber-50 text-amber-700 ring-amber-100",
  rose: "bg-rose-50 text-rose-700 ring-rose-100",
  purple: "bg-purple-50 text-purple-700 ring-purple-100",
  green: "bg-green-50 text-green-700 ring-green-100",
  cyan: "bg-cyan-50 text-cyan-700 ring-cyan-100",
  sky: "bg-sky-50 text-sky-700 ring-sky-100",
  slate: "bg-slate-100 text-slate-700 ring-slate-200",
  teal: "bg-teal-50 text-teal-700 ring-teal-100",
  orange: "bg-orange-50 text-orange-700 ring-orange-100",
  yellow: "bg-yellow-50 text-yellow-700 ring-yellow-100",
  red: "bg-red-50 text-red-700 ring-red-100",
  emerald: "bg-emerald-50 text-emerald-700 ring-emerald-100",
  stone: "bg-stone-100 text-stone-700 ring-stone-200",
  violet: "bg-violet-50 text-violet-700 ring-violet-100",
  pink: "bg-pink-50 text-pink-700 ring-pink-100",
};

const sectorFilters = ["All", "Education", "Technology", "Commerce", "Mobility", "Healthcare", "Social Impact"];

/* ═════════════════════════════════════════════
   INLINE STYLES (animations + effects)
═════════════════════════════════════════════ */
const Styles = () => (
  <style>{`
    html { scroll-behavior: smooth; }
    section[id] { scroll-margin-top: 90px; }

    .gold-text {
      background: linear-gradient(135deg, #f0d998 0%, #c6a45b 50%, #9a7428 100%);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }

    .hero-grid {
      background-image:
        linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px);
      background-size: 64px 64px;
      mask-image: radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%);
      -webkit-mask-image: radial-gradient(ellipse 80% 60% at 50% 40%, black 30%, transparent 80%);
    }

    .company-card {
      transition: transform .3s ease, box-shadow .3s ease, border-color .3s ease;
    }
    .shadow-glow {
      box-shadow: 0 24px 70px -20px rgba(11,33,69,.35);
    }

    @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
    @keyframes scaleIn { from { opacity: 0; transform: scale(.94) translateY(12px) } to { opacity: 1; transform: scale(1) translateY(0) } }
    @keyframes slideDown { from { opacity: 0; transform: translateY(-8px) } to { opacity: 1; transform: translateY(0) } }
    .animate-fadeIn { animation: fadeIn .25s ease-out }
    .animate-scaleIn { animation: scaleIn .3s cubic-bezier(.16,1,.3,1) }
    .animate-slideDown { animation: slideDown .25s ease-out }

    @media (prefers-reduced-motion: reduce) {
      html { scroll-behavior: auto; }
      * { animation-duration: .01ms !important; transition-duration: .01ms !important; }
    }
  `}</style>
);

/* ═════════════════════════════════════════════
   COMPONENTS
═════════════════════════════════════════════ */
function BrandMark({ light = false }) {
  return (
    <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Delta Group home">
      <div className={`relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl ${light ? "bg-white" : "bg-[#0b2145]"} shadow-lg`}>
        <span className={`font-black text-2xl tracking-tighter ${light ? "text-[#0b2145]" : "gold-text"}`}>D</span>
        <span className="absolute bottom-1 h-[2px] w-5 rounded-full bg-[#c6a45b]" />
      </div>
      <div className="leading-tight">
        <div className={`text-[15px] font-extrabold tracking-[.12em] ${light ? "text-white" : "text-[#0b2145]"}`}>DELTA GROUP</div>
        <div className={`mt-1 text-[9px] font-bold tracking-[.38em] ${light ? "text-blue-200" : "text-slate-500"}`}>LIMITED</div>
      </div>
    </a>
  );
}

function CompanyCard({ company, onOpen }) {
  const Icon = company.icon;
  return (
    <button
      onClick={() => onOpen(company)}
      className="company-card group flex min-h-[250px] w-full flex-col rounded-2xl border border-slate-200/80 bg-white p-5 text-left hover:-translate-y-1 hover:border-amber-200 hover:shadow-xl sm:p-6"
      aria-label={`View details for ${company.name}`}
    >
      <div className="mb-5 flex w-full items-start justify-between">
        <div className={`grid h-12 w-12 place-items-center rounded-2xl ring-1 ${colorMap[company.color]}`}>
          <Icon size={23} strokeWidth={1.8} />
        </div>
        <span className="font-mono text-xs font-semibold tracking-widest text-slate-300">{company.number}</span>
      </div>
      <div className="mb-2 text-[10px] font-extrabold uppercase tracking-[.19em] text-[#b08b3f]">{company.category}</div>
      <h3 className="text-lg font-extrabold leading-snug text-[#10284b]">{company.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">{company.description}</p>
      <div className="mt-5 flex w-full items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-[10px] font-bold tracking-[.16em] text-slate-400">DELTA GROUP</span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-50 text-slate-500 transition group-hover:bg-[#0b2145] group-hover:text-white">
          <ArrowUpRight size={16} />
        </span>
      </div>
    </button>
  );
}

function CompanyModal({ company, onClose }) {
  useEffect(() => {
    const handleEsc = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", handleEsc);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleEsc);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  if (!company) return null;
  const Icon = company.icon;

  return (
    <div
      className="animate-fadeIn fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="animate-scaleIn relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-slate-600 shadow-lg transition hover:bg-slate-100"
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        <div className="bg-[#0b2145] p-7 text-white sm:p-9">
          <div className={`mb-5 grid h-16 w-16 place-items-center rounded-2xl ring-1 ${colorMap[company.color]}`}>
            <Icon size={30} strokeWidth={1.8} />
          </div>
          <div className="mb-2 text-[10px] font-extrabold uppercase tracking-[.22em] text-[#d6ae57]">{company.category}</div>
          <h2 id="modal-title" className="text-2xl font-extrabold leading-tight sm:text-3xl">{company.name}</h2>
          <p className="mt-4 text-sm leading-7 text-blue-100/70">{company.description}</p>
          <div className="mt-6 flex items-center gap-2 text-xs font-bold text-blue-200/60">
            <Clock size={14} /> Established: {company.established}
          </div>
        </div>

        <div className="p-7 sm:p-9">
          <h3 className="mb-4 flex items-center gap-2 text-sm font-extrabold text-[#10284b]">
            <Layers3 size={17} className="text-[#b08b3f]" /> Services & Offerings
          </h3>
          <div className="grid gap-3 sm:grid-cols-2">
            {company.services.map((service) => (
              <div key={service} className="flex items-center gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5">
                <CheckCircle2 size={17} className="shrink-0 text-emerald-500" />
                <span className="text-sm font-semibold text-slate-700">{service}</span>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="https://wa.me/8801750573002"
              target="_blank" rel="noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#0b2145] px-6 py-3.5 text-xs font-extrabold tracking-wider text-white transition hover:bg-[#173b70]"
            >
              <Phone size={15} /> CONTACT ABOUT THIS SERVICE
            </a>
            <a
              href="mailto:shamim44abc@gmail.com"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-200 px-6 py-3.5 text-xs font-extrabold tracking-wider text-[#10284b] transition hover:bg-slate-50"
            >
              <Mail size={15} /> SEND EMAIL
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-40 grid h-12 w-12 place-items-center rounded-full bg-[#0b2145] text-white shadow-xl transition-all duration-300 hover:bg-[#173b70] ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-10 opacity-0"
      }`}
    >
      <ArrowUp size={20} />
    </button>
  );
}

/* ═════════════════════════════════════════════
   MAIN PAGE
═════════════════════════════════════════════ */
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [formData, setFormData] = useState({ name: "", message: "" });

  const filteredCompanies = useMemo(() => {
    const term = search.trim().toLowerCase();
    return companies.filter((company) => {
      const matchesSearch =
        !term ||
        `${company.name} ${company.category} ${company.description}`.toLowerCase().includes(term);
      const matchesFilter =
        activeFilter === "All" ||
        company.category.toLowerCase().includes(activeFilter.toLowerCase());
      return matchesSearch && matchesFilter;
    });
  }, [search, activeFilter]);

  const closeMenu = () => setMenuOpen(false);

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;
    const text = `Hello Delta Group! 👋\n\nName: ${formData.name}\nMessage: ${formData.message}`;
    window.open(`https://wa.me/8801750573002?text=${encodeURIComponent(text)}`, "_blank");
    setFormData({ name: "", message: "" });
  };

  const navLinks = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Our Companies", "#companies"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen overflow-x-hidden bg-white text-slate-800">
      <Styles />

      {/* ═══ NAVIGATION ═══ */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map(([label, href]) => (
              <a key={label} className="text-sm font-semibold text-slate-500 transition hover:text-[#b08b3f]" href={href}>
                {label}
              </a>
            ))}
          </nav>
          <a
            href="#companies"
            className="hidden items-center gap-2 rounded-full bg-[#0b2145] px-5 py-3 text-xs font-bold tracking-wide text-white shadow-lg shadow-blue-950/10 transition hover:bg-[#173b70] md:inline-flex"
          >
            EXPLORE GROUP <ArrowUpRight size={15} />
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-[#0b2145] md:hidden"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="animate-slideDown border-t border-slate-100 bg-white px-5 py-4 shadow-xl md:hidden">
            {navLinks.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu} className="block rounded-lg px-3 py-3 text-sm font-semibold text-[#17345c] hover:bg-slate-50">
                {label}
              </a>
            ))}
          </nav>
        )}
      </header>

      {/* ═══ HERO ═══ */}
      <section id="home" className="relative isolate overflow-hidden bg-[#07152e] text-white">
        <div className="hero-grid absolute inset-0 opacity-80" />
        <div className="absolute -right-48 -top-56 h-[650px] w-[650px] rounded-full border border-blue-300/10" />
        <div className="absolute -right-28 -top-36 h-[470px] w-[470px] rounded-full border border-blue-300/10" />
        <div className="absolute -bottom-72 -left-32 h-[620px] w-[620px] rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="absolute right-[12%] top-[18%] h-64 w-64 rounded-full bg-cyan-400/10 blur-[90px]" />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-24 text-center sm:pb-24 sm:pt-32 lg:px-8 lg:pb-28 lg:pt-36">
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-white/[0.06] px-4 py-2 shadow-lg backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#d6ae57]" />
            <span className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-100 sm:text-xs">
              A diversified business group from Bangladesh
            </span>
          </div>
          <p className="mb-5 text-[10px] font-bold tracking-[.42em] text-[#d6ae57] sm:text-sm">
            ONE GROUP. MANY POSSIBILITIES.
          </p>
          <h1 className="font-[Manrope] text-[clamp(3.2rem,10vw,8.6rem)] font-extrabold leading-[.88] tracking-[-.075em]">
            <span className="block text-white">DELTA</span>
            <span className="gold-text mt-3 block text-[.72em] tracking-[-.065em]">GROUP LTD.</span>
          </h1>
          <div className="mx-auto my-9 h-px w-28 bg-gradient-to-r from-transparent via-[#d6ae57] to-transparent" />
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl">
            Delta Group Ltd-এর সকল পরিষেবা
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100/70 sm:text-base sm:leading-8">
            Education, technology, healthcare, commerce, transportation and social development —
            bringing diverse services together under one vision.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#companies"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#e8ce8a] to-[#c6a45b] px-7 py-4 text-xs font-extrabold tracking-wider text-[#10213d] shadow-xl shadow-amber-500/10 transition hover:-translate-y-1 hover:shadow-2xl sm:w-auto"
            >
              EXPLORE OUR COMPANIES
              <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a
              href="#about"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-xs font-bold tracking-wider text-white transition hover:bg-white/10 sm:w-auto"
            >
              DISCOVER DELTA GROUP <ArrowRight size={16} />
            </a>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-14 grid max-w-2xl grid-cols-3 gap-4 border-t border-white/10 pt-8">
            {[
              ["16+", "Companies"],
              ["8+", "Sectors"],
              ["5K+", "Customers"],
            ].map(([num, label]) => (
              <div key={label}>
                <div className="text-2xl font-extrabold text-[#d6ae57] sm:text-3xl">{num}</div>
                <div className="mt-1 text-[10px] font-bold uppercase tracking-[.18em] text-blue-200/60">{label}</div>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-14 max-w-xl border-t border-white/10 pt-7">
            <p className="text-[9px] font-bold tracking-[.34em] text-[#d6ae57]">CEO & FOUNDER</p>
            <p className="mt-2 text-xl font-bold tracking-wide text-white sm:text-2xl">SHAMIM AHMED</p>
          </div>
        </div>
      </section>

      {/* ═══ ABOUT ═══ */}
      <section id="about" className="relative py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[1.08fr_.92fr] lg:items-center lg:px-8">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#c6a45b]" />
              <span className="text-[10px] font-extrabold tracking-[.25em] text-[#a47f35]">WHO WE ARE</span>
            </div>
            <h2 className="max-w-xl font-[Manrope] text-3xl font-extrabold leading-tight tracking-tight text-[#0b2145] sm:text-5xl">
              Building a connected future through <span className="text-[#b08b3f]">diverse possibilities.</span>
            </h2>
            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
              Delta Group Ltd brings together a broad portfolio of business initiatives spanning education,
              technology, healthcare, commerce, mobility and social development. Our ambition is to build
              useful services and meaningful opportunities through a shared vision.
            </p>
            <a href="#companies" className="mt-8 inline-flex items-center gap-2 text-sm font-extrabold text-[#0b2145] transition hover:gap-4">
              Explore our business portfolio <ChevronRight size={18} className="text-[#b08b3f]" />
            </a>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-100 via-transparent to-amber-100 blur-2xl" />
            <div className="shadow-glow relative overflow-hidden rounded-[1.7rem] bg-[#0b2145] p-7 text-white sm:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#d6ae57]/20" />
              <div className="relative">
                <div className="mb-9 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ae57]/30 bg-white/5 text-[#e5c477]">
                  <Layers3 size={27} />
                </div>
                <p className="text-[10px] font-bold tracking-[.28em] text-[#d6ae57]">OUR BUSINESS PORTFOLIO</p>
                <div className="mt-3 text-6xl font-extrabold tracking-tight sm:text-7xl">
                  16<span className="ml-2 text-3xl text-[#d6ae57]">+</span>
                </div>
                <p className="mt-2 text-sm text-blue-100/70">Business initiatives under one group vision</p>
                <div className="mt-9 grid grid-cols-2 gap-3">
                  <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
                    <Target className="mb-3 text-[#d6ae57]" size={21} />
                    <p className="text-xs font-bold">Purpose-led</p>
                    <p className="mt-1 text-[10px] text-blue-100/50">Focused initiatives</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.05] p-4">
                    <Lightbulb className="mb-3 text-[#d6ae57]" size={21} />
                    <p className="text-xs font-bold">Future-ready</p>
                    <p className="mt-1 text-[10px] text-blue-100/50">Ideas into impact</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ SECTORS ═══ */}
      <section className="relative overflow-hidden border-y border-slate-100 bg-white py-12">
        <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-amber-100/50 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-3 px-5 sm:grid-cols-3 lg:grid-cols-6 lg:px-8">
          {[
            ["Education", "Learning & publishing", GraduationCap],
            ["Technology", "Software & connectivity", Code2],
            ["Commerce", "Retail & lifestyle", ShoppingBag],
            ["Mobility", "Transport & electric vehicles", CarFront],
            ["Healthcare", "Hospital & pharma", Hospital],
            ["Social Impact", "Community & support", HeartHandshake],
          ].map(([name, detail, Icon]) => (
            <a
              href="#companies"
              key={name}
              className="group rounded-2xl border border-slate-100 bg-white/80 p-4 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg"
            >
              <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#f5f1e8] text-[#a47f35] transition group-hover:bg-[#0b2145] group-hover:text-[#e8ce8a]">
                <Icon size={19} />
              </span>
              <span className="block text-sm font-extrabold text-[#10284b]">{name}</span>
              <span className="mt-1 block text-[10px] leading-4 text-slate-400">{detail}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ═══ COMPANIES ═══ */}
      <section id="companies" className="bg-[#f6f8fb] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-9 bg-[#c6a45b]" />
                <span className="text-[10px] font-extrabold tracking-[.25em] text-[#a47f35]">OUR BUSINESS FAMILY</span>
              </div>
              <h2 className="font-[Manrope] text-3xl font-extrabold tracking-tight text-[#0b2145] sm:text-5xl">
                Our Companies
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">
                Explore the diverse services and business initiatives of Delta Group Ltd.
              </p>
            </div>
            <div className="relative w-full md:max-w-xs">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                type="search"
                placeholder="Find a company..."
                aria-label="Search companies"
                className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#c6a45b] focus:ring-4 focus:ring-amber-100/70"
              />
            </div>
          </div>

          {/* Filter chips */}
          <div className="mt-8 flex flex-wrap items-center gap-2">
            <Filter size={15} className="mr-1 text-slate-400" />
            {sectorFilters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                  activeFilter === filter
                    ? "bg-[#0b2145] text-white shadow-lg"
                    : "bg-white text-slate-600 ring-1 ring-slate-200 hover:ring-amber-300"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCompanies.map((company) => (
              <CompanyCard key={company.number} company={company} onOpen={setSelectedCompany} />
            ))}
          </div>

          {filteredCompanies.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No matching company found. Try another search or filter.
            </div>
          )}

          <div className="mt-10 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
            <ShieldCheck size={16} className="text-[#b08b3f]" />
            A portfolio built around a shared vision
          </div>
        </div>
      </section>

      {/* ═══ FOUNDER ═══ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[1.8rem] bg-[#0b2145] px-7 py-12 text-center text-white sm:px-14 sm:py-16">
            <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-36 -right-16 h-80 w-80 rounded-full border border-[#d6ae57]/20" />
            <div className="relative mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border border-[#d6ae57]/40 bg-white/5 text-[#e4c477]">
              <span className="text-2xl font-black">S</span>
            </div>
            <p className="relative text-[10px] font-extrabold tracking-[.3em] text-[#d6ae57]">LEADERSHIP</p>
            <h2 className="relative mt-3 font-[Manrope] text-3xl font-extrabold tracking-tight sm:text-5xl">
              Shamim Ahmed
            </h2>
            <p className="relative mt-3 text-xs font-bold tracking-[.22em] text-blue-200">
              CEO & FOUNDER · DELTA GROUP LTD.
            </p>
            <div className="relative mx-auto my-7 h-px w-16 bg-[#d6ae57]" />
            <p className="relative mx-auto max-w-xl text-sm leading-7 text-blue-100/70">
              A vision to bring diverse services and opportunities together under one group.
            </p>
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="bg-[#f6f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-9 bg-[#c6a45b]" />
                <span className="text-[10px] font-extrabold tracking-[.25em] text-[#a47f35]">GET IN TOUCH</span>
              </div>
              <h2 className="font-[Manrope] text-3xl font-extrabold leading-tight text-[#0b2145] sm:text-5xl">
                Let’s build <span className="text-[#b08b3f]">possibilities</span> together.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">
                For general enquiries and communication, reach Delta Group Ltd through the contact details below.
              </p>

              {/* Quick contact form */}
              <form onSubmit={handleFormSubmit} className="mt-8 space-y-3">
                <input
                  type="text"
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#c6a45b] focus:ring-4 focus:ring-amber-100/70"
                />
                <textarea
                  placeholder="Your message..."
                  rows={3}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="w-full resize-none rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-[#c6a45b] focus:ring-4 focus:ring-amber-100/70"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0b2145] px-6 py-3.5 text-xs font-extrabold tracking-wider text-white transition hover:bg-[#173b70]"
                >
                  <Send size={15} /> SEND VIA WHATSAPP
                </button>
              </form>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <a
                href="https://wa.me/8801750573002" target="_blank" rel="noreferrer"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Phone size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold tracking-widest text-slate-400">WHATSAPP</span>
                  <span className="mt-1 block text-sm font-extrabold text-[#10284b]">01750573002</span>
                </span>
                <ArrowUpRight className="ml-auto text-slate-300 transition group-hover:text-emerald-600" size={18} />
              </a>
              <a
                href="mailto:shamim44abc@gmail.com"
                className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700">
                  <Mail size={21} />
                </span>
                <span className="min-w-0">
                  <span className="block text-[10px] font-bold tracking-widest text-slate-400">EMAIL</span>
                  <span className="mt-1 block break-all text-sm font-extrabold text-[#10284b]">shamim44abc@gmail.com</span>
                </span>
                <ArrowUpRight className="ml-auto shrink-0 text-slate-300 transition group-hover:text-blue-600" size={18} />
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:col-span-2">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700">
                  <MapPin size={21} />
                </span>
                <span>
                  <span className="block text-[10px] font-bold tracking-widest text-slate-400">LOCATION</span>
                  <span className="mt-1 block text-sm font-extrabold text-[#10284b]">Dhaka, Bangladesh</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="bg-[#061329] text-white">
        <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 lg:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_.7fr_.9fr]">
            <div>
              <BrandMark light />
              <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100/55">
                One Group. Many Possibilities. Connecting diverse business initiatives through a shared vision.
              </p>
            </div>
            <div>
              <h3 className="text-[10px] font-extrabold tracking-[.25em] text-[#d6ae57]">QUICK LINKS</h3>
              <div className="mt-5 space-y-3 text-sm text-blue-100/65">
                {navLinks.map(([label, href]) => (
                  <a key={label} className="block transition hover:text-white" href={href}>{label}</a>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-[10px] font-extrabold tracking-[.25em] text-[#d6ae57]">CONTACT</h3>
              <div className="mt-5 space-y-4 text-sm text-blue-100/65">
                <a href="https://wa.me/8801750573002" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white">
                  <Phone size={15} /> 01750573002
                </a>
                <a href="mailto:shamim44abc@gmail.com" className="flex items-center gap-3 hover:text-white">
                  <Mail size={15} /> Email Delta Group
                </a>
                <span className="flex items-center gap-3"><MapPin size={15} /> Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 pt-7 text-center sm:flex-row sm:text-left">
            <p className="text-[11px] text-blue-100/40">
              © {new Date().getFullYear()} Delta Group Ltd. All rights reserved.
            </p>
            <p className="text-[10px] font-bold tracking-[.2em] text-blue-100/35">
              ONE GROUP. MANY POSSIBILITIES.
            </p>
          </div>
        </div>
      </footer>

      {/* Modals & Floating UI */}
      {selectedCompany && (
        <CompanyModal company={selectedCompany} onClose={() => setSelectedCompany(null)} />
      )}
      <BackToTop />
    </div>
  );
}
