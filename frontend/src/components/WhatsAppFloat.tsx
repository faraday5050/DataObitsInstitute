import { MessageCircle } from "lucide-react";

const WHATSAPP_NUMBER = "2349151231092";
const PREFILL_MESSAGE = "Hello Data Obits Institute. I'd like to know more about your programs.";

export default function WhatsAppFloat() {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(PREFILL_MESSAGE)}`;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Data Obits Institute on WhatsApp"
      className="fixed bottom-5 right-5 z-[9999] group"
    >
      {/* Pulsing glow ring */}
      <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-60 animate-ping"></span>

      {/* Soft outer glow */}
      <span className="absolute -inset-2 rounded-full bg-[#25D366]/30 blur-xl group-hover:bg-[#25D366]/50 transition-all duration-300"></span>

      {/* Button */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] text-white shadow-[0_8px_30px_rgba(37,211,102,0.5)] transition-transform duration-300 group-hover:scale-110">
        <MessageCircle size={28} strokeWidth={2.2} />
      </span>

      {/* Tooltip on desktop */}
      <span className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-brand-navy text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
