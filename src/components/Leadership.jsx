import { useState } from "react";
import { siteInfo } from "../data/siteInfo";

// CEO-এর ছবি এই নামে রাখুন: public/images/ceo.webp
export default function Leadership() {
  const [missing, setMissing] = useState(false);
  return (
    <section id="leadership" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="grid overflow-hidden rounded-[1.8rem] bg-[#0b2145] text-white border border-[#d6ae57]/30 bg-white md:grid-cols-[.85fr_1.15fr]">
          <div className="relative aspect-[36/41] self-end bg-white md:self-center">
            {missing ? (
              <div className="absolute inset-0 grid place-items-center font-[Manrope] text-7xl font-extrabold text-[#e4c477]">SA</div>
            ) : (
              <img src="/images/ceo.webp" alt={siteInfo.founder} onError={() => setMissing(true)} className="absolute inset-0 h-full w-full object-cover object-top" />
            )}
          </div>
          <div className="flex flex-col justify-center bg-[#0b2145] p-8 sm:p-14">
            <h2 className="font-[Manrope] text-3xl font-extrabold sm:text-5xl">{siteInfo.founder}</h2>
            <p className="mt-3 text-sm font-bold text-[#d6ae57]">CEO &amp; Founder, {siteInfo.name}</p>
            <div className="my-7 h-px w-16 bg-[#d6ae57]" />
            <p className="max-w-md text-base leading-8 text-blue-100/75">A vision to bring diverse services and opportunities together under one group.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
