"use client";

import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/config/site";

export default function WhatsAppFloat() {
  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5">
      <a
        href={SITE_CONFIG.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Tishan on WhatsApp"
        className="group flex items-center gap-2.5 rounded-full bg-[#1E4D4B] px-4 py-3 text-white shadow-lg ring-1 ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#173D3B] hover:shadow-xl"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xs">
          <MessageCircle className="h-4 w-4 fill-current" />
        </span>
        <span className="pr-1 text-sm font-semibold tracking-tight">
          Chat with Tishan
        </span>
      </a>
    </div>
  );
}
