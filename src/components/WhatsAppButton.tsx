import React from 'react';
import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export const WhatsAppButton: React.FC = () => {
  const url = buildWhatsAppUrl(
    'Hello GROWSCA Team, I would like to discuss growth strategy for my business.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with GROWSCA on WhatsApp"
      className="group fixed bottom-6 right-6 z-40 flex items-center gap-3 rounded-full border border-emerald-500/30 bg-white/95 backdrop-blur-xl px-4 py-3 text-slate-900 shadow-[0_12px_32px_rgba(16,185,129,0.22)] transition-all duration-300 hover:scale-105 hover:bg-emerald-600 hover:text-white hover:border-emerald-600"
    >
      <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-white group-hover:bg-white group-hover:text-emerald-600 transition-colors">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-35" />
        <MessageCircle className="relative h-4 w-4" />
      </span>
      <span className="hidden sm:inline pr-1 text-xs font-semibold tracking-wide">
        Chat on WhatsApp
      </span>
    </a>
  );
};
