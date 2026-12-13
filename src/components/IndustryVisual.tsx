import React from 'react';
import { IndustrySegment } from '../data/siteData';

interface IndustryVisualProps {
  segmentId: IndustrySegment['id'];
}

export const IndustryVisual: React.FC<IndustryVisualProps> = ({ segmentId }) => {
  switch (segmentId) {
    case 'politicians':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="polGrad" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0.06" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#polGrad)" />
          <circle cx="96" cy="76" r="46" stroke="#00D4FF" strokeOpacity="0.2" strokeWidth="1.5" />
          <circle cx="96" cy="76" r="30" stroke="#3B82F6" strokeOpacity="0.4" strokeWidth="1.5" />
          <rect x="78" y="64" width="36" height="32" rx="6" fill="#0B0D14" stroke="#00D4FF" strokeWidth="1.5" />
          <path d="M96 44V64M86 52H106" stroke="#00D4FF" strokeWidth="2" strokeLinecap="round" />
          <path d="M88 76H104M88 84H100" stroke="#FFFFFF" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          <rect x="174" y="34" width="148" height="32" rx="10" fill="#0B0D14" fillOpacity="0.85" stroke="rgba(255,255,255,0.12)" />
          <circle cx="192" cy="50" r="5" fill="#00D4FF" />
          <rect x="206" y="46" width="88" height="8" rx="4" fill="rgba(255,255,255,0.22)" />
          <rect x="174" y="80" width="148" height="36" rx="10" fill="#0B0D14" fillOpacity="0.85" stroke="rgba(59,130,246,0.35)" />
          <path d="M190 102L206 92L222 98L244 86L266 92L294 84" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'doctors':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="docGrad" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.08" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#docGrad)" />
          <rect x="46" y="36" width="76" height="76" rx="18" fill="#0B0D14" stroke="#3B82F6" strokeWidth="1.5" />
          <path d="M84 54V94M64 74H104" stroke="#00D4FF" strokeWidth="6" strokeLinecap="round" />
          <rect x="148" y="30" width="172" height="90" rx="14" fill="#0B0D14" fillOpacity="0.88" stroke="rgba(139,92,246,0.35)" />
          <path d="M164 62H184L194 46L206 78L216 56L224 62H248" stroke="#8B5CF6" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="164" y="88" width="66" height="16" rx="8" fill="#3B82F6" fillOpacity="0.3" stroke="#3B82F6" />
          <rect x="240" y="88" width="62" height="16" rx="8" fill="rgba(255,255,255,0.08)" />
        </svg>
      );

    case 'pg-hostels':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pgGrad" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#00D4FF" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#pgGrad)" />
          <rect x="44" y="36" width="84" height="84" rx="10" fill="#0B0D14" stroke="#00D4FF" strokeWidth="1.5" />
          {[50, 72, 94].map((y) => (
            <g key={y}>
              <rect x="58" y={y} width="16" height="12" rx="3" fill="#00D4FF" fillOpacity="0.45" />
              <rect x="82" y={y} width="16" height="12" rx="3" fill="#8B5CF6" fillOpacity="0.55" />
              <rect x="106" y={y} width="10" height="12" rx="3" fill="rgba(255,255,255,0.2)" />
            </g>
          ))}
          <rect x="154" y="34" width="166" height="82" rx="14" fill="#0B0D14" fillOpacity="0.88" stroke="rgba(0,212,255,0.3)" />
          <circle cx="186" cy="66" r="14" fill="#00D4FF" fillOpacity="0.18" stroke="#00D4FF" strokeWidth="1.5" />
          <circle cx="186" cy="66" r="4.5" fill="#00D4FF" />
          <rect x="212" y="54" width="90" height="9" rx="4.5" fill="rgba(255,255,255,0.28)" />
          <rect x="212" y="70" width="66" height="8" rx="4" fill="rgba(255,255,255,0.14)" />
          <rect x="172" y="92" width="130" height="12" rx="6" fill="#8B5CF6" fillOpacity="0.32" />
        </svg>
      );

    case 'retail-local':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="retGrad" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.26" />
              <stop offset="100%" stopColor="#D946EF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#retGrad)" />
          <rect x="44" y="46" width="90" height="72" rx="10" fill="#0B0D14" stroke="#D946EF" strokeWidth="1.5" />
          <path d="M38 48L50 30H128L140 48H38Z" fill="#8B5CF6" fillOpacity="0.4" stroke="#D946EF" strokeWidth="1.5" />
          <rect x="60" y="64" width="28" height="34" rx="4" fill="#D946EF" fillOpacity="0.25" />
          <rect x="96" y="64" width="24" height="22" rx="4" fill="rgba(255,255,255,0.16)" />
          <rect x="158" y="34" width="162" height="84" rx="14" fill="#0B0D14" fillOpacity="0.88" stroke="rgba(217,70,239,0.35)" />
          <rect x="174" y="48" width="40" height="36" rx="8" fill="#8B5CF6" fillOpacity="0.3" />
          <rect x="222" y="48" width="40" height="36" rx="8" fill="#D946EF" fillOpacity="0.3" />
          <rect x="270" y="48" width="36" height="36" rx="8" fill="#00D4FF" fillOpacity="0.25" />
          <rect x="174" y="94" width="132" height="10" rx="5" fill="rgba(255,255,255,0.18)" />
        </svg>
      );
  }
};
