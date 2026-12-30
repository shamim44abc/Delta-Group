import React, { useState, useMemo } from "react";

const companies = [
  { name: "Delta Classroom", desc: "Edtech Platform (Academic & Admission)", icon: "🎓", category: "Education", color: "from-blue-500 to-cyan-500" },
  { name: "Delta Publication", desc: "Books & Publishing House", icon: "📚", category: "Education", color: "from-indigo-500 to-purple-500" },
  { name: "Delta Shop", desc: "E-commerce Platform", icon: "🛒", category: "Commerce", color: "from-orange-500 to-amber-500" },
  { name: "Delta Fashion & Delta Cosmetics", desc: "Lifestyle & Beauty", icon: "👗", category: "Commerce", color: "from-pink-500 to-rose-500" },
  { name: "Delta Agri Project", desc: "Agriculture & Farming", icon: "🌾", category: "Agriculture", color: "from-green-500 to-emerald-500" },
  { name: "Delta Software Service", desc: "Software Company", icon: "💻", category: "Technology", color: "from-sky-500 to-blue-600" },
  { name: "Delta ISP", desc: "Internet Service Provider Ltd.", icon: "🌐", category: "Technology", color: "from-teal-500 to-cyan-600" },
  { name: "Delta Electronics", desc: "Electronics & Gadgets", icon: "🔌", category: "Technology", color: "from-slate-500 to-gray-600" },
  { name: "Delta Electric Car and Truck", desc: "Electric Vehicles", icon: "🚗", category: "Transport", color: "from-lime-500 to-green-600" },
  { name: "Delta Express", desc: "Bus Service", icon: "🚌", category: "Transport", color: "from-yellow-500 to-orange-500" },
  { name: "Delta Transport and Courier", desc: "Transport & Courier Service", icon: "📦", category: "Transport", color: "from-amber-500 to-yellow-600" },
  { name: "Delta Hospital", desc: "Healthcare Services", icon: "🏥", category: "Health", color: "from-red-500 to-rose-600" },
  { name: "Delta Pharmaceuticals Ltd.", desc: "Pharmaceuticals", icon: "💊", category: "Health", color: "from-fuchsia-500 to-pink-600" },
  { name: "Delta Real Estate Ltd.", desc: "Real Estate", icon: "🏢", category: "Real Estate", color: "from-violet-500 to-purple-600" },
  { name: "Social Communication & E-Payment", desc: "App & Payment System", icon: "💳", category: "Technology", color: "from-cyan-500 to-teal-600" },
  { name: "Delta Foundation", desc: "Human Support & Welfare", icon: "🤝", category: "Social", color: "from-emerald-500 to-green-600" },
];

const categories = ["All", ...new Set(companies.map((c) => c.category))];

export default function Home() {
  const [active, setActive] = useState("All");

  const filtered = useMemo(
    () => (active === "All" ? companies : companies.filter((c) => c.category === active)),
    [active]
  );

  return (
    <div className="min-h-screen bg-slate-950 text-white antialiased">
      {/* ===== NAVBAR ===== */}
      <nav className="sticky top-0 z-50 backdrop-blur-lg bg-slate-950/70 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl">▲</span>
            <span className="font-extrabold text-xl bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
              Delta Group Ltd
            </span>
          </div>
          <div className="hidden md:flex gap-8 text-sm text-slate-300">
            <a href="#services" className="hover:text-cyan-400 transition">Services</a>
            <a href="#founder" className="hover:text-cyan-400 transition">Founder</a>
            <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-cyan-900/40 via-slate-950 to-slate-950" />
        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-32 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 mb-6">
            Established Excellence · Dhaka, Bangladesh
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight">
            <span className="bg-gradient-to-r from-cyan-400 via-emerald-400 to-teal-400 bg-clip-text text-transparent">
              Delta Group Ltd
            </span>
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-slate-300 max-w-3xl mx-auto">
            আমাদের সকল পরিষেবা এক নজরে — শিক্ষা, প্রযুক্তি, স্বাস্থ্য, বাণিজ্য ও পরিবহনের সমন্বিত উদ্যোগ
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="#services"
              className="px-7 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-emerald-500 font-semibold hover:opacity-90 transition shadow-lg shadow-cyan-500/20"
            >
              সকল পরিষেবা দেখুন
            </a>
            <a
              href="#contact"
              className="px-7 py-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 font-semibold transition"
            >
              যোগাযোগ করুন
            </a>
          </div>

          {/* Stats */}
          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { n: "16+", l: "প্রতিষ্ঠান" },
              { n: "10+", l: "সেবা খাত" },
              { n: "1", l: "ভিশন" },
              { n: "∞", l: "সম্ভাবনা" },
            ].map((s, i) => (
              <div key={i} className="rounded-2xl bg-white/5 border border-white/10 p-5">
                <p className="text-3xl font-bold text-cyan-400">{s.n}</p>
                <p className="text-sm text-slate-400 mt-1">{s.l}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* ===== FOUNDER ===== */}
      <section id="founder" className="max-w-7xl mx-auto px-6 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-slate-900 to-slate-800 border border-white/10 p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-cyan-500 to-emerald-500 flex items-center justify-center text-3xl font-extrabold shrink-0">
            SA
          </div>
          <div className="text-center md:text-left">
            <p className="text-sm uppercase tracking-widest text-cyan-400 font-semibold">CEO & Founder</p>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-1">Shamim Ahmed</h2>
            <p className="mt-3 text-slate-300 max-w-2xl">
              Delta Group Ltd-এর প্রতিষ্ঠাতা ও প্রধান নির্বাহী। একটি সমন্বিত প্রতিষ্ঠান গড়ার লক্ষ্যে শিক্ষা, প্রযুক্তি, স্বাস্থ্য ও ব্যবসায়িক খাতে নিরলসভাবে কাজ করে যাচ্ছেন।
            </p>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <main id="services" className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold">আমাদের সকল পরিষেবা</h2>
          <p className="mt-3 text-slate-400">Delta Group Ltd-এর অধীনে পরিচালিত প্রতিষ্ঠানসমূহ</p>
        </div>

        {/* Category filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                active === cat
                  ? "bg-cyan-500 text-slate-950"
                  : "bg-white/5 border border-white/10 text-slate-300 hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((c, i) => (
            <div
              key={c.name}
              className="group relative rounded-2xl bg-white/5 border border-white/10 p-6 hover:border-white/30 hover:-translate-y-1.5 transition-all duration-300 shadow-lg overflow-hidden"
            >
              <div
                className={`absolute -top-16 -right-16 w-32 h-32 rounded-full bg-gradient-to-br ${c.color} opacity-20 blur-2xl group-hover:opacity-40 transition`}
              />
              <div
                className={`relative w-14 h-14 rounded-xl bg-gradient-to-br ${c.color} flex items-center justify-center text-2xl shadow-lg mb-4`}
              >
                {c.icon}
              </div>
              <h3 className="relative text-lg font-bold text-white group-hover:text-cyan-300 transition">
                {c.name}
              </h3>
              <p className="relative mt-2 text-sm text-slate-400">{c.desc}</p>
              <div className="relative mt-4 inline-block text-xs px-2.5 py-1 rounded-full bg-white/10 text-slate-300">
                {c.category}
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* ===== FOOTER / CONTACT ===== */}
      <footer id="contact" className="mt-16 border-t border-white/10 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">▲</span>
              <span className="font-extrabold text-xl bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                Delta Group Ltd
              </span>
            </div>
            <p className="mt-4 text-sm text-slate-400">
              সমন্বিত সেবার মাধ্যমে একটি উন্নত ও আত্মনির্ভর বাংলাদেশ গড়ার প্রত্যয়ে।
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-slate-200 mb-4">যোগাযোগ</h4>
            <div className="space-y-3 text-sm">
              <a
                href="https://wa.me/8801750573002"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-300 hover:text-emerald-400 transition"
              >
                <span className="w-9 h-9 rounded-lg bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center">💬</span>
                WhatsApp: 01750573002
              </a>
              <a
                href="mailto:shamim44abc@gmail.com"
                className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition"
              >
                <span className="w-9 h-9 rounded-lg bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center">✉️</span>
                shamim44abc@gmail.com
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-slate-200 mb-4">ঠিকানা</h4>
            <div className="flex items-start gap-3 text-sm text-slate-300">
              <span className="w-9 h-9 rounded-lg bg-violet-500/15 border border-violet-400/30 flex items-center justify-center shrink-0">📍</span>
              <p>Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>
        <div className="border-t border-white/10 py-5 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} Delta Group Ltd. All rights reserved.
        </div>
      </footer>
    </div>
  );
}
