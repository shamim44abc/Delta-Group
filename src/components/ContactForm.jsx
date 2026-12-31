import { siteInfo } from "../data/siteInfo";

const field = "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-base outline-none focus:border-[#c6a45b]";

export default function ContactForm() {
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.target);
    const text = `Name: ${d.get("name")}\nPhone: ${d.get("phone")}\n${d.get("message")}`;
    window.open(`${siteInfo.whatsapp}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  };
  return (
    <form onSubmit={send} className="grid gap-3 sm:col-span-2">
      <input name="name" required placeholder="Your name" aria-label="Your name" className={field} />
      <input name="phone" type="tel" required placeholder="Phone number" aria-label="Phone number" className={field} />
      <textarea name="message" required rows="4" placeholder="Message" aria-label="Message" className={field} />
      <button className="rounded-full bg-[#0b2145] px-6 py-4 text-sm font-bold text-white">Send on WhatsApp</button>
    </form>
  );
}
