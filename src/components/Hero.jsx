import { ArrowUpRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[calc(100svh-76px)] items-center justify-center overflow-hidden bg-[#061329] text-center text-white">
      <picture>
        <source media="(max-width: 767px)" srcSet="/images/hero-mobile.webp" />
        <img src="/images/hero.webp" alt="Delta Group business initiatives" className="absolute inset-0 -z-20 h-full w-full object-cover brightness-110 contrast-105 saturate-110" />
      </picture>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[#061329]/30 via-[#061329]/25 to-[#061329]/45" />
      <div className="px-4 py-16 [text-shadow:0_3px_18px_rgba(6,19,41,0.95)]">
        <h1 className="font-[Manrope] font-extrabold leading-none drop-shadow-2xl">
          <span className="block text-[#ff7a1a] text-[clamp(4.5rem,18vw,11rem)]">Delta</span>
          <span className="block text-[#ffd45c] text-[clamp(2.6rem,11vw,6.5rem)]">GROUP Ltd.</span>
        </h1>
        <p className="mt-6 text-base font-bold sm:text-2xl">One Group. Many Possibilities.</p>
        <a href="#companies" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#e8ce8a] px-7 py-4 text-sm font-extrabold text-[#10213d] [text-shadow:none]">Explore our companies <ArrowUpRight size={17} /></a>
      </div>
    </section>
  );
}
