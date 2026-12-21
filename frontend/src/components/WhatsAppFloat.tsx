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

      {/* Button with the real WhatsApp glyph */}
      <span className="relative flex items-center justify-center w-14 h-14 rounded-full bg-[#25D366] shadow-[0_8px_30px_rgba(37,211,102,0.5)] transition-transform duration-300 group-hover:scale-110">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-8 h-8"
          fill="#ffffff"
          aria-hidden="true"
        >
          <path d="M19.11 17.205c-.372 0-1.088 1.894-1.518 1.894-.63 0-2.66-2.886-2.66-3.474 0-.372.63-1.209.63-1.725 0-.516-.516-2.064-.888-2.064-.372 0-1.518.744-1.518 1.854 0 1.11 1.056 1.854 1.056 1.854s-1.302 3.834-2.322 3.834c-.516 0-1.332-2.664-1.332-3.474 0-.372.258-1.032.258-1.032s-.774-3.474-2.838-3.474c-.774 0-1.032.774-1.032 1.29 0 .63.888 2.322.888 2.322s-1.416 3.474-1.416 4.536c0 1.11 1.662 2.322 3.474 2.322 2.58 0 5.328-3.834 5.328-6.264 0-.774-.63-1.29-1.11-1.29z" opacity="0"/>
          <path d="M16.002 3C8.832 3 3 8.832 3 16c0 2.288.6 4.448 1.648 6.32L3 29l6.86-1.6A12.94 12.94 0 0 0 16 29c7.168 0 13-5.832 13-13S23.17 3 16.002 3zm0 23.6c-1.992 0-3.872-.564-5.452-1.548l-.392-.232-4.072.95.976-3.972-.256-.412A10.55 10.55 0 0 1 5.4 16c0-5.844 4.758-10.6 10.602-10.6S26.6 10.156 26.6 16s-4.756 10.6-10.598 10.6z"/>
          <path d="M21.6 18.696c-.312-.156-1.844-.91-2.13-1.014-.286-.104-.494-.156-.702.156-.208.312-.806 1.014-.988 1.222-.182.208-.364.234-.676.078-.312-.156-1.318-.486-2.51-1.548-.928-.828-1.554-1.85-1.736-2.162-.182-.312-.02-.48.136-.636.14-.14.312-.364.468-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.702-1.69-.962-2.314-.254-.608-.512-.526-.702-.536l-.598-.01c-.208 0-.546.078-.832.39-.286.312-1.09 1.066-1.09 2.6s1.116 3.018 1.272 3.226c.156.208 2.198 3.354 5.324 4.704.744.322 1.324.514 1.776.658.746.238 1.424.204 1.96.124.598-.09 1.844-.754 2.104-1.482.26-.728.26-1.352.182-1.482-.078-.13-.286-.208-.598-.364z"/>
        </svg>
      </span>

      {/* Tooltip on desktop */}
      <span className="hidden md:block absolute right-16 top-1/2 -translate-y-1/2 whitespace-nowrap bg-brand-navy text-white text-xs font-semibold px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300 pointer-events-none">
        Chat with us on WhatsApp
      </span>
    </a>
  );
}
