import { MessageCircle } from "lucide-react";
import { siteInfo } from "../data/siteInfo";

export default function WhatsAppButton() {
  return (
    <a href={siteInfo.whatsapp} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl">
      <MessageCircle size={28} />
    </a>
  );
}
