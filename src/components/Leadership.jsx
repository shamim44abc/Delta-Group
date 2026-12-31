import { useState } from "react";
import { siteInfo } from "../data/siteInfo";

// CEO-এর ছবি এই নামে রাখুন: public/images/ceo.webp
export default function Leadership() {
  const [missing, setMissing] = useState(false);
  return (
    <section id="leadership" className="bg-white md:px-5 md:py-20">
      <div className="relative mx-auto flex min-h-[100svh] max-w-2xl flex-col justify-end overflow-hidden bg-white md:min-h-0 md:rounded-3xl md:border-2 md:border-[#d6ae57]">
        <p className="absolute inset-x-0 top-5 z-10 text-center font-[Manrope] text-[clamp(2rem,9vw,3.75rem)] font-extrabold text-[#0b2145]">Delta GROUP Ltd.</p>
        <div className="pt-20">
          {missing ? (
            <div className="grid aspect-[36/41] place-items-center text-7xl font-extrabold text-[#c6a45b]">SA</div>
          ) : (
            <img src="/images/ceo.webp" alt={siteInfo.founder} onError={() => setMissing(true)} className="block h-auto w-full" />
          )}
        </div>
        <div className="bg-[#0b2145] px-5 py-7 text-center text-white">
          <h2 className="font-[Manrope] text-4xl font-extrabold">{siteInfo.founder}</h2>
          <p className="gold-text mt-2 text-lg font-bold">CEO &amp; Founder</p>
        </div>
      </div>
    </section>
  );
}
