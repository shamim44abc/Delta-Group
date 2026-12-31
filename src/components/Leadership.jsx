import { useState } from "react";
import { siteInfo } from "../data/siteInfo";

// CEO-এর ছবি এই নামে রাখুন: public/images/ceo.webp
export default function Leadership() {
  const [missing, setMissing] = useState(false);
  return (
    <section id="leadership" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-5xl px-5 lg:px-8">
        <div className="grid items-center gap-12 rounded-[2rem] bg-gradient-to-br from-[#0b2145] to-[#061329] p-7 text-white sm:p-12 md:grid-cols-[.85fr_1.15fr]">
          <div className="mx-auto w-full max-w-sm">
            <div className="rounded-t-full rounded-b-3xl border-2 border-[#d6ae57] p-2.5">
              <div className="overflow-hidden rounded-t-full rounded-b-2xl bg-white pt-10">
                {missing ? (
                  <div className="grid aspect-[36/41] place-items-center text-7xl font-extrabold text-[#c6a45b]">SA</div>
                ) : (
                  <img src="/images/ceo.webp" alt={siteInfo.founder} onError={() => setMissing(true)} className="block h-auto w-full" />
                )}
              </div>
            </div>
          </div>
          <div className="text-center md:text-left">
            <h2 className="font-[Manrope] text-4xl font-extrabold sm:text-5xl">{siteInfo.founder}</h2>
            <p className="gold-text mt-3 text-lg font-bold">CEO &amp; Founder, {siteInfo.name}</p>
            <div className="mx-auto my-7 h-px w-20 bg-[#d6ae57] md:mx-0" />
            <p className="text-base leading-8 text-blue-100/75">A vision to bring diverse services and opportunities together under one group.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
