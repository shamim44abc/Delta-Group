
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { siteInfo } from "../data/siteInfo";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative isolate overflow-hidden text-white"
      style={{
        backgroundImage: `
          linear-gradient(
            90deg,
            rgba(5, 17, 35, 0.96) 0%,
            rgba(5, 17, 35, 0.82) 48%,
            rgba(5, 17, 35, 0.55) 100%
          ),
          url('/images/hero-banner.webp')
        `,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
    >
      {/* Background overlay */}
      <div className="absolute inset-0 -z-10 bg-[#071426]/20" />

      {/* Decorative glow */}
      <div className="hero-orb absolute -right-40 -top-48 h-[620px] w-[620px] rounded-full border border-blue-200/10" />

      <div className="relative mx-auto max-w-7xl px-5 pb-24 pt-24 text-center sm:pt-32 lg:px-8">

        <div className="mx-auto mb-8 inline-flex items-center gap-2 rounded-full border border-blue-200/20 bg-white/[.06] px-4 py-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#d6ae57]" />
          <span className="text-[10px] font-bold uppercase tracking-[.2em] text-blue-100 sm:text-xs">
            A diversified business group from Bangladesh
          </span>
        </div>

        <p className="mb-5 text-[10px] font-bold tracking-[.42em] text-[#d6ae57] sm:text-sm">
          ONE GROUP. MANY POSSIBILITIES.
        </p>

        <h1 className="font-[Manrope] text-[clamp(3.2rem,10vw,8.6rem)] font-extrabold leading-[.88] tracking-[-.075em]">
          <span className="block">DELTA</span>
          <span className="gold-text mt-3 block text-[.72em]">
            GROUP LTD.
          </span>
        </h1>

        <div className="mx-auto my-9 h-px w-28 bg-gradient-to-r from-transparent via-[#d6ae57] to-transparent" />

        <h2 className="text-xl font-bold sm:text-2xl md:text-3xl">
          Building possibilities across industries
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100/70 sm:text-base">
          Education, technology, healthcare, commerce, transportation and
          social development — bringing diverse initiatives together under
          one vision.
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#companies"
            className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#e8ce8a] to-[#c6a45b] px-7 py-4 text-xs font-extrabold text-[#10213d] sm:w-auto"
          >
            EXPLORE OUR COMPANIES
            <ArrowUpRight size={17} />
          </a>

          <a
            href="#about"
            className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/20 px-7 py-4 text-xs font-bold sm:w-auto"
          >
            DISCOVER DELTA GROUP
            <ArrowRight size={16} />
          </a>
        </div>

        <div className="mx-auto mt-16 max-w-xl border-t border-white/10 pt-7">
          <p className="text-[9px] font-bold tracking-[.34em] text-[#d6ae57]">
            CEO & FOUNDER
          </p>
          <p className="mt-2 text-xl font-bold tracking-wide">
            {siteInfo.founder.toUpperCase()}
          </p>
        </div>

      </div>
    </section>
  );
}
