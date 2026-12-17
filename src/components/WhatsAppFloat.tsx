"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

function trackWhatsAppClick() {
  if (typeof window !== "undefined") {
    const win = window as Window & {
      dataLayer?: Record<string, unknown>[];
    };
    win.dataLayer = win.dataLayer || [];
    win.dataLayer.push({
      event: "whatsapp_click",
      click_location: "floating_button",
    });
  }
}

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-4 right-4 z-30 flex items-center sm:bottom-5 sm:right-5">
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={trackWhatsAppClick}
        aria-label="Chat with Tishan on WhatsApp"
        className="group flex h-12 w-12 items-center justify-center rounded-full bg-[#1D1D1F] text-white shadow-lg ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#000000] hover:shadow-xl sm:h-auto sm:w-auto sm:gap-2.5 sm:px-4 sm:py-3"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs sm:h-7 sm:w-7">
          <MessageCircle className="h-4 w-4 fill-current" />
        </span>
        <span className="hidden pr-1 text-sm font-semibold tracking-tight sm:inline">
          Chat with Tishan
        </span>
      </a>
    </div>
  );
}
