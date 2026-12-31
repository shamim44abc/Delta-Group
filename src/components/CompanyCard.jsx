import {
  ArrowUpRight,
  GraduationCap,
  BookOpen,
  ShoppingBag,
  Sparkles,
  Sprout,
  Code2,
  Wifi,
  Cpu,
  CarFront,
  BusFront,
  Truck,
  Hospital,
  Pill,
  Building2,
  Smartphone,
  HeartHandshake,
} from "lucide-react";

const icons = {
  GraduationCap,
  BookOpen,
  ShoppingBag,
  Sparkles,
  Sprout,
  Code2,
  Wifi,
  Cpu,
  CarFront,
  BusFront,
  Truck,
  Hospital,
  Pill,
  Building2,
  Smartphone,
  HeartHandshake,
};

export default function CompanyCard({ company }) {
  const Icon = icons[company.icon] || Building2;

  return (
    <article className="company-card group relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
      {/* Image */}
      <div className="relative h-44 overflow-hidden">
        <img
          src={company.image}
          alt={company.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#061329]/70 via-[#061329]/10 to-transparent" />

        {/* Number badge */}
        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/90 px-3 py-1 text-[10px] font-extrabold tracking-widest text-[#0b2145] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#c6a45b]" />
          {company.number}
        </span>

        {/* Icon badge */}
        <span className="absolute right-4 top-4 grid h-9 w-9 place-items-center rounded-full border border-white/25 bg-white/15 text-white backdrop-blur-md transition duration-300 group-hover:bg-[#c6a45b] group-hover:text-[#061329]">
          <Icon size={17} />
        </span>
      </div>

      {/* Content */}
      <div className="p-5 sm:p-6">
        <div className="mb-2 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[.19em] text-[#b08b3f]">
          <span className="h-px w-4 bg-[#c6a45b]" />
          {company.category}
        </div>

        <h3 className="text-lg font-extrabold leading-snug text-[#10284b] transition-colors duration-300 group-hover:text-[#0b2145]">
          {company.name}
        </h3>

        <p className="mt-3 min-h-[66px] text-sm leading-6 text-slate-500">
          {company.description}
        </p>

        <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
          <span className="flex items-center gap-2 text-[10px] font-bold tracking-[.12em] text-slate-400">
            <Icon size={15} className="text-[#b08b3f]" />
            DELTA GROUP
          </span>
          <span className="grid h-8 w-8 place-items-center rounded-full bg-slate-50 text-slate-500 transition duration-300 group-hover:bg-[#c6a45b] group-hover:text-[#061329]">
            <ArrowUpRight size={16} />
          </span>
        </div>
      </div>
    </article>
  );
}
