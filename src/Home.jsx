import React, { useMemo, useState } from "react";
import {
  ArrowRight, ArrowUpRight, Menu, X, GraduationCap, BookOpen,
  ShoppingBag, Sparkles, Sprout, Code2, Wifi, Cpu, CarFront,
  BusFront, Truck, Hospital, Pill, Building2, Smartphone,
  HeartHandshake, Mail, MapPin, Phone, Globe2, ChevronRight,
  Layers3, ShieldCheck, Target, Lightbulb, Instagram, Facebook,
  Linkedin, Search, ExternalLink
} from "lucide-react";

const companies = [
  {
    name: "Delta Classroom",
    category: "EdTech Platform",
    description: "Academic learning, online education and admission preparation in one learning ecosystem.",
    icon: GraduationCap, color: "blue", number: "01"
  },
  {
    name: "Delta Publication",
    category: "Publishing & Education",
    description: "Books, learning resources and publishing solutions for curious minds.",
    icon: BookOpen, color: "amber", number: "02"
  },
  {
    name: "Delta Shop",
    category: "E-Commerce",
    description: "A convenient online shopping destination for everyday products and essentials.",
    icon: ShoppingBag, color: "rose", number: "03"
  },
  {
    name: "Delta Fashion & Cosmetics",
    category: "Fashion & Beauty",
    description: "Fashion, lifestyle, beauty and cosmetic products for modern living.",
    icon: Sparkles, color: "purple", number: "04"
  },
  {
    name: "Delta Agri Project",
    category: "Agriculture",
    description: "Agricultural development and innovative farming initiatives.",
    icon: Sprout, color: "green", number: "05"
  },
  {
    name: "Delta Software Service",
    category: "Software Company",
    description: "Software development, IT services and practical digital solutions.",
    icon: Code2, color: "cyan", number: "06"
  },
  {
    name: "Delta ISP",
    category: "Internet Service Provider",
    description: "Internet connectivity and networking services for homes and businesses.",
    icon: Wifi, color: "sky", number: "07"
  },
  {
    name: "Delta Electronics",
    category: "Electronics & Technology",
    description: "Electronics, technology products and smart solutions.",
    icon: Cpu, color: "slate", number: "08"
  },
  {
    name: "Delta Electric Car and Truck Company",
    category: "Electric Mobility",
    description: "Electric cars, trucks and next-generation mobility solutions.",
    icon: CarFront, color: "teal", number: "09"
  },
  {
    name: "Delta Express",
    category: "Bus Service",
    description: "Passenger transportation focused on comfortable and dependable journeys.",
    icon: BusFront, color: "orange", number: "10"
  },
  {
    name: "Delta Transport and Courier Service",
    category: "Transport & Logistics",
    description: "Transportation, parcel delivery and courier services.",
    icon: Truck, color: "yellow", number: "11"
  },
  {
    name: "Delta Hospital",
    category: "Healthcare",
    description: "A healthcare initiative centred on accessible, patient-focused care.",
    icon: Hospital, color: "red", number: "12"
  },
  {
    name: "Delta Pharmaceuticals Ltd.",
    category: "Pharmaceuticals",
    description: "A pharmaceutical business initiative focused on healthcare solutions.",
    icon: Pill, color: "emerald", number: "13"
  },
  {
    name: "Delta Real Estate Ltd.",
    category: "Real Estate",
    description: "Property development and modern real estate solutions.",
    icon: Building2, color: "stone", number: "14"
  },
  {
    name: "Social Communication & E-Payment",
    category: "Social Technology & Fintech",
    description: "A social communication application and electronic payment ecosystem.",
    icon: Smartphone, color: "violet", number: "15"
  },
  {
    name: "Delta Foundation",
    category: "Human Support",
    description: "Humanitarian support, social welfare and community development.",
    icon: HeartHandshake, color: "pink", number: "16"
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

function BrandMark({ light = false }) {
  return (
    <a href="#home" className="flex items-center gap-3 shrink-0" aria-label="Delta Group home">
      <div className={`relative grid h-11 w-11 place-items-center overflow-hidden rounded-xl ${light ? "bg-white" : "bg-[#0b2145]"} shadow-lg`}>
        <span className={`font-black text-2xl tracking-tighter ${light ? "text-[#0b2145]" : "gold-text"}`}>D</span>
        <span className={`absolute bottom-1 h-[2px] w-5 rounded-full ${light ? "bg-[#c6a45b]" : "bg-[#c6a45b]"}`} />
      </div>
      <div className="leading-tight">
        <div className={`text-[15px] font-extrabold tracking-[.12em] ${light ? "text-white" : "text-[#0b2145]"}`}>DELTA GROUP</div>
        <div className={`mt-1 text-[9px] font-bold tracking-[.38em] ${light ? "text-blue-200" : "text-slate-500"}`}>LIMITED</div>
      </div>
    </a>
  );
}

function CompanyCard({ company }) {
  const Icon = company.icon;
  return (
    <article className="company-card group flex min-h-[250px] flex-col rounded-2xl border border-slate-200/80 bg-white p-5 sm:p-6">
      <div className="mb-5 flex items-start justify-between">
        <div className={`grid h-12 w-12 place-items-center rounded-2xl ring-1 ${colorMap[company.color]}`}>
          <Icon size={23} strokeWidth={1.8} />
        </div>
        <span className="font-mono text-xs font-semibold tracking-widest text-slate-300">{company.number}</span>
      </div>
      <div className="mb-2 text-[10px] font-extrabold uppercase tracking-[.19em] text-[#b08b3f]">{company.category}</div>
      <h3 className="text-lg font-extrabold leading-snug text-[#10284b]">{company.name}</h3>
      <p className="mt-3 flex-1 text-sm leading-6 text-slate-500">{company.description}</p>
      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
        <span className="text-[10px] font-bold tracking-[.16em] text-slate-400">DELTA GROUP</span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-50 text-slate-500 transition group-hover:bg-[#0b2145] group-hover:text-white">
          <ArrowUpRight size={16} />
        </span>
      </div>
    </article>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");

  const filteredCompanies = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return companies;
    return companies.filter((company) =>
      `${company.name} ${company.category} ${company.description}`.toLowerCase().includes(term)
    );
  }, [search]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen overflow-hidden bg-white text-slate-800">
      {/* Navigation */}
      <header className="sticky top-0 z-50 border-b border-slate-200/70 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 lg:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-8 md:flex">
            <a className="text-sm font-semibold text-[#17345c] transition hover:text-[#b08b3f]" href="#home">Home</a>
            <a className="text-sm font-semibold text-slate-500 transition hover:text-[#b08b3f]" href="#about">About</a>
            <a className="text-sm font-semibold text-slate-500 transition hover:text-[#b08b3f]" href="#companies">Our Companies</a>
            <a className="text-sm font-semibold text-slate-500 transition hover:text-[#b08b3f]" href="#contact">Contact</a>
          </nav>
          <a href="#companies" className="hidden items-center gap-2 rounded-full bg-[#0b2145] px-5 py-3 text-xs font-bold tracking-wide text-white shadow-lg shadow-blue-950/10 transition hover:bg-[#173b70] md:inline-flex">
            EXPLORE GROUP <ArrowUpRight size={15} />
          </a>
          <button onClick={() => setMenuOpen(!menuOpen)} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-[#0b2145] md:hidden" aria-label="Toggle navigation">
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-slate-100 bg-white px-5 py-4 shadow-xl md:hidden">
            {[["Home", "#home"], ["About", "#about"], ["Our Companies", "#companies"], ["Contact", "#contact"]].map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu} className="block rounded-lg px-3 py-3 text-sm font-semibold text-[#17345c] hover:bg-slate-50">{label}</a>
            ))}
          </nav>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative isolate overflow-hidden bg-[#07152e] text-white">
        <div className="hero-grid absolute inset-0 opacity-80" />
        <div className="absolute -right-48 -top-56 h-[650px] w-[650px] rounded-full border border-blue-300/10" />
        <div className="absolute -right-28 -top-36 h-[470px] w-[470px] rounded-full border border-blue-300/10" />
        <div className="absolute -bottom-72 -left-32 h-[620px] w-[620px] rounded-full bg-blue-500/10 blur-[100px]" />
        <div className="absolute right-[12%] top-[18%] h-64 w-64 rounded-full bg-cyan-400/10 blur-[90px]" />
        <div className="absolute left-[8%] top-[20%] hidden h-24 w-24 rounded-full border border-[#d6ae57]/20 lg:block" />

        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-24 text-center sm:pb-24 sm:pt-32 lg:px-8 lg:pb-28 lg:pt-36">
          <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-white/[0.06] px-4 py-2 shadow-lg backdrop-blur">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#d6ae57]" />
            <span className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-100 sm:text-xs">A diversified business group from Bangladesh</span>
          </div>
          <p className="mb-5 text-[10px] font-bold tracking-[.42em] text-[#d6ae57] sm:text-sm">ONE GROUP. MANY POSSIBILITIES.</p>
          <h1 className="font-[Manrope] text-[clamp(3.2rem,10vw,8.6rem)] font-extrabold leading-[.88] tracking-[-.075em]">
            <span className="block text-white">DELTA</span>
            <span className="gold-text mt-3 block text-[.72em] tracking-[-.065em]">GROUP LTD.</span>
          </h1>
          <div className="mx-auto my-9 h-px w-28 bg-gradient-to-r from-transparent via-[#d6ae57] to-transparent" />
          <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl md:text-3xl">Delta Group Ltd-এর সকল পরিষেবা</h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-blue-100/70 sm:text-base sm:leading-8">
            Education, technology, healthcare, commerce, transportation and social development —
            bringing diverse services together under one vision.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a href="#companies" className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#e8ce8a] to-[#c6a45b] px-7 py-4 text-xs font-extrabold tracking-wider text-[#10213d] shadow-xl shadow-amber-500/10 transition hover:-translate-y-1 hover:shadow-2xl sm:w-auto">
              EXPLORE OUR COMPANIES <ArrowUpRight size={17} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" />
            </a>
            <a href="#about" className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-xs font-bold tracking-wider text-white transition hover:bg-white/10 sm:w-auto">
              DISCOVER DELTA GROUP <ArrowRight size={16} />
            </a>
          </div>
          <div className="mx-auto mt-16 max-w-xl border-t border-white/10 pt-7">
            <p className="text-[9px] font-bold tracking-[.34em] text-[#d6ae57]">CEO & FOUNDER</p>
            <p className="mt-2 text-xl font-bold tracking-wide text-white sm:text-2xl">SHAMIM AHMED</p>
          </div>
          <div className="pointer-events-none absolute bottom-12 left-8 hidden items-center gap-3 text-[9px] font-bold tracking-[.25em] text-blue-200/40 lg:flex">
            <span className="h-px w-10 bg-[#d6ae57]/50" /> DHAKA · BANGLADESH
          </div>
          <div className="pointer-events-none absolute bottom-12 right-8 hidden text-[9px] font-bold tracking-[.25em] text-blue-200/40 lg:block">ESTABLISHING POSSIBILITIES</div>
        </div>
      </section>

      {/* Introduction */}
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
            <div className="relative overflow-hidden rounded-[1.7rem] bg-[#0b2145] p-7 text-white shadow-glow sm:p-10">
              <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border border-white/10" />
              <div className="absolute -right-10 -top-10 h-44 w-44 rounded-full border border-[#d6ae57]/20" />
              <div className="relative">
                <div className="mb-9 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#d6ae57]/30 bg-white/5 text-[#e5c477]">
                  <Layers3 size={27} />
                </div>
                <p className="text-[10px] font-bold tracking-[.28em] text-[#d6ae57]">OUR BUSINESS PORTFOLIO</p>
                <div className="mt-3 text-6xl font-extrabold tracking-tight sm:text-7xl">16<span className="ml-2 text-3xl text-[#d6ae57]">+</span></div>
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

      {/* Business sectors overview */}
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
            <a href="#companies" key={name} className="group rounded-2xl border border-slate-100 bg-white/80 p-4 transition hover:-translate-y-1 hover:border-amber-200 hover:shadow-lg">
              <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-[#f5f1e8] text-[#a47f35] transition group-hover:bg-[#0b2145] group-hover:text-[#e8ce8a]">
                <Icon size={19} />
              </span>
              <span className="block text-sm font-extrabold text-[#10284b]">{name}</span>
              <span className="mt-1 block text-[10px] leading-4 text-slate-400">{detail}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Companies */}
      <section id="companies" className="bg-[#f6f8fb] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="flex flex-col justify-between gap-7 md:flex-row md:items-end">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-9 bg-[#c6a45b]" />
                <span className="text-[10px] font-extrabold tracking-[.25em] text-[#a47f35]">OUR BUSINESS FAMILY</span>
              </div>
              <h2 className="font-[Manrope] text-3xl font-extrabold tracking-tight text-[#0b2145] sm:text-5xl">Our Companies</h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-500">Explore the diverse services and business initiatives of Delta Group Ltd.</p>
            </div>
            <div className="relative w-full md:max-w-xs">
              <Search size={17} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                type="search"
                placeholder="Find a company..."
                aria-label="Search companies"
                className="w-full rounded-full border border-slate-200 bg-white py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-slate-400 focus:border-[#c6a45b] focus:ring-4 focus:ring-amber-100/70"
              />
            </div>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredCompanies.map((company) => <CompanyCard key={company.number} company={company} />)}
          </div>
          {filteredCompanies.length === 0 && (
            <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
              No matching company found. Try another search.
            </div>
          )}
          <div className="mt-10 flex items-center justify-center gap-2 text-xs font-semibold text-slate-400">
            <ShieldCheck size={16} className="text-[#b08b3f]" />
            A portfolio built around a shared vision
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-[1.8rem] bg-[#0b2145] px-7 py-12 text-center text-white sm:px-14 sm:py-16">
            <div className="absolute -left-20 -top-28 h-72 w-72 rounded-full border border-white/10" />
            <div className="absolute -bottom-36 -right-16 h-80 w-80 rounded-full border border-[#d6ae57]/20" />
            <div className="relative mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border border-[#d6ae57]/40 bg-white/5 text-[#e4c477]">
              <span className="text-2xl font-black">S</span>
            </div>
            <p className="relative text-[10px] font-extrabold tracking-[.3em] text-[#d6ae57]">LEADERSHIP</p>
            <h2 className="relative mt-3 font-[Manrope] text-3xl font-extrabold tracking-tight sm:text-5xl">Shamim Ahmed</h2>
            <p className="relative mt-3 text-xs font-bold tracking-[.22em] text-blue-200">CEO & FOUNDER · DELTA GROUP LTD.</p>
            <div className="relative mx-auto my-7 h-px w-16 bg-[#d6ae57]" />
            <p className="relative mx-auto max-w-xl text-sm leading-7 text-blue-100/70">
              A vision to bring diverse services and opportunities together under one group.
            </p>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section id="contact" className="bg-[#f6f8fb] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
            <div>
              <div className="mb-4 flex items-center gap-3">
                <span className="h-px w-9 bg-[#c6a45b]" />
                <span className="text-[10px] font-extrabold tracking-[.25em] text-[#a47f35]">GET IN TOUCH</span>
              </div>
              <h2 className="font-[Manrope] text-3xl font-extrabold leading-tight text-[#0b2145] sm:text-5xl">Let’s build <span className="text-[#b08b3f]">possibilities</span> together.</h2>
              <p className="mt-5 max-w-md text-sm leading-7 text-slate-500">For general enquiries and communication, reach Delta Group Ltd through the contact details below.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <a href="https://wa.me/8801750573002" target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-600"><Phone size={21} /></span>
                <span className="min-w-0"><span className="block text-[10px] font-bold tracking-widest text-slate-400">WHATSAPP</span><span className="mt-1 block text-sm font-extrabold text-[#10284b]">01750573002</span></span>
                <ArrowUpRight className="ml-auto text-slate-300 transition group-hover:text-emerald-600" size={18} />
              </a>
              <a href="mailto:shamim44abc@gmail.com" className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-blue-50 text-blue-700"><Mail size={21} /></span>
                <span className="min-w-0"><span className="block text-[10px] font-bold tracking-widest text-slate-400">EMAIL</span><span className="mt-1 block break-all text-sm font-extrabold text-[#10284b]">shamim44abc@gmail.com</span></span>
                <ArrowUpRight className="ml-auto shrink-0 text-slate-300 transition group-hover:text-blue-600" size={18} />
              </a>
              <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 sm:col-span-2">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-50 text-amber-700"><MapPin size={21} /></span>
                <span><span className="block text-[10px] font-bold tracking-widest text-slate-400">LOCATION</span><span className="mt-1 block text-sm font-extrabold text-[#10284b]">Dhaka, Bangladesh</span></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#061329] text-white">
        <div className="mx-auto max-w-7xl px-5 pb-8 pt-14 lg:px-8">
          <div className="grid gap-10 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_.7fr_.9fr]">
            <div>
              <BrandMark light />
              <p className="mt-6 max-w-sm text-sm leading-7 text-blue-100/55">One Group. Many Possibilities. Connecting diverse business initiatives through a shared vision.</p>
            </div>
            <div>
              <h3 className="text-[10px] font-extrabold tracking-[.25em] text-[#d6ae57]">QUICK LINKS</h3>
              <div className="mt-5 space-y-3 text-sm text-blue-100/65">
                <a className="block transition hover:text-white" href="#home">Home</a>
                <a className="block transition hover:text-white" href="#about">About Us</a>
                <a className="block transition hover:text-white" href="#companies">Our Companies</a>
                <a className="block transition hover:text-white" href="#contact">Contact</a>
              </div>
            </div>
            <div>
              <h3 className="text-[10px] font-extrabold tracking-[.25em] text-[#d6ae57]">CONTACT</h3>
              <div className="mt-5 space-y-4 text-sm text-blue-100/65">
                <a href="https://wa.me/8801750573002" target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-white"><Phone size={15} /> 01750573002</a>
                <a href="mailto:shamim44abc@gmail.com" className="flex items-center gap-3 hover:text-white"><Mail size={15} /> Email Delta Group</a>
                <span className="flex items-center gap-3"><MapPin size={15} /> Dhaka, Bangladesh</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center justify-between gap-3 pt-7 text-center sm:flex-row sm:text-left">
            <p className="text-[11px] text-blue-100/40">© {new Date().getFullYear()} Delta Group Ltd. All rights reserved.</p>
            <p className="text-[10px] font-bold tracking-[.2em] text-blue-100/35">ONE GROUP. MANY POSSIBILITIES.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
