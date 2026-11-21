"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/content/site";

/** Hidden at first. Pops in (with a pulsing ring) once the visitor scrolls,
 *  or after 4 seconds so people on short pages still get it. */
export default function WhatsAppFloat() {
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const show = () => setShown(true);
    const timer = setTimeout(show, 4000);
    const onScroll = () => window.scrollY > 120 && show();
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      // invisible (not just transparent) until shown, so keyboard users can't tab to a hidden button
      className={`fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:-translate-y-1 motion-reduce:transition-none ${
        shown ? "wa-pop" : "invisible"
      }`}
    >
      {shown && <span className="wa-ring absolute inset-0 rounded-full bg-[#25D366]" aria-hidden />}
      <svg viewBox="0 0 24 24" className="relative h-7 w-7 fill-white" aria-hidden>
        <path d="M12 2a10 10 0 0 0-8.5 15.3L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-2.9.8.8-2.8-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.6-6.1c-.3-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.3-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.4-3c-.3-.4 0-.5.1-.7l.4-.5c.1-.2.2-.3.3-.5 0-.2 0-.4-.1-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.9 2.9 4.6 4 .6.3 1.1.4 1.5.6.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
      </svg>
    </a>
  );
}
