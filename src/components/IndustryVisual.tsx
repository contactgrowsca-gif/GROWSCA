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
            <linearGradient id="polGradLight" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0F2FE" />
              <stop offset="100%" stopColor="#EEF2FF" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#polGradLight)" />
          <circle cx="96" cy="76" r="46" stroke="#0284C7" strokeOpacity="0.18" strokeWidth="1.5" />
          <circle cx="96" cy="76" r="30" stroke="#2563EB" strokeOpacity="0.32" strokeWidth="1.5" />
          <rect x="78" y="64" width="36" height="32" rx="6" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          <path d="M96 44V64M86 52H106" stroke="#0284C7" strokeWidth="2" strokeLinecap="round" />
          <path d="M88 76H104M88 84H100" stroke="#0F172A" strokeOpacity="0.7" strokeWidth="2" strokeLinecap="round" />
          <rect x="174" y="34" width="148" height="32" rx="10" fill="#FFFFFF" stroke="#CBD5E1" />
          <circle cx="192" cy="50" r="5" fill="#00B4E6" />
          <rect x="206" y="46" width="88" height="8" rx="4" fill="#CBD5E1" />
          <rect x="174" y="80" width="148" height="36" rx="10" fill="#FFFFFF" stroke="#93C5FD" />
          <path d="M190 102L206 92L222 98L244 86L266 92L294 84" stroke="#2563EB" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'doctors':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="docGradLight" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EFF6FF" />
              <stop offset="100%" stopColor="#F5F3FF" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#docGradLight)" />
          <rect x="46" y="36" width="76" height="76" rx="18" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          <path d="M84 54V94M64 74H104" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
          <rect x="148" y="30" width="172" height="90" rx="14" fill="#FFFFFF" stroke="#C4B5FD" />
          <path d="M164 62H184L194 46L206 78L216 56L224 62H248" stroke="#7C3AED" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="164" y="88" width="66" height="16" rx="8" fill="#DBEAFE" stroke="#3B82F6" />
          <rect x="240" y="88" width="62" height="16" rx="8" fill="#F1F5F9" />
        </svg>
      );

    case 'pg-hostels':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="pgGradLight" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F0F9FF" />
              <stop offset="100%" stopColor="#F3E8FF" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#pgGradLight)" />
          <rect x="44" y="36" width="84" height="84" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.5" />
          {[50, 72, 94].map((y) => (
            <g key={y}>
              <rect x="58" y={y} width="16" height="12" rx="3" fill="#00B4E6" fillOpacity="0.6" />
              <rect x="82" y={y} width="16" height="12" rx="3" fill="#7C3AED" fillOpacity="0.55" />
              <rect x="106" y={y} width="10" height="12" rx="3" fill="#E2E8F0" />
            </g>
          ))}
          <rect x="154" y="34" width="166" height="82" rx="14" fill="#FFFFFF" stroke="#BAE6FD" />
          <circle cx="186" cy="66" r="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
          <circle cx="186" cy="66" r="4.5" fill="#0284C7" />
          <rect x="212" y="54" width="90" height="9" rx="4.5" fill="#94A3B8" />
          <rect x="212" y="70" width="66" height="8" rx="4" fill="#CBD5E1" />
          <rect x="172" y="92" width="130" height="12" rx="6" fill="#EDE9FE" />
        </svg>
      );

    case 'retail-local':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="retGradLight" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#F5F3FF" />
              <stop offset="100%" stopColor="#FDF4FF" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#retGradLight)" />
          <rect x="44" y="46" width="90" height="72" rx="10" fill="#FFFFFF" stroke="#C026D3" strokeWidth="1.5" />
          <path d="M38 48L50 30H128L140 48H38Z" fill="#E9D5FF" stroke="#C026D3" strokeWidth="1.5" />
          <rect x="60" y="64" width="28" height="34" rx="4" fill="#FAE8FF" />
          <rect x="96" y="64" width="24" height="22" rx="4" fill="#F1F5F9" />
          <rect x="158" y="34" width="162" height="84" rx="14" fill="#FFFFFF" stroke="#F0ABFC" />
          <rect x="174" y="48" width="40" height="36" rx="8" fill="#EDE9FE" />
          <rect x="222" y="48" width="40" height="36" rx="8" fill="#FAE8FF" />
          <rect x="270" y="48" width="36" height="36" rx="8" fill="#E0F2FE" />
          <rect x="174" y="94" width="132" height="10" rx="5" fill="#E2E8F0" />
        </svg>
      );

    case 'real-estate':
      return (
        <svg viewBox="0 0 360 150" className="h-full w-full" fill="none" aria-hidden="true">
          <defs>
            <linearGradient id="reGradLight" x1="0" y1="0" x2="360" y2="150" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EEF2FF" />
              <stop offset="100%" stopColor="#E0F2FE" />
            </linearGradient>
          </defs>
          <rect width="360" height="150" rx="16" fill="url(#reGradLight)" />
          {/* Modern Residential & Commercial Towers */}
          <rect x="40" y="54" width="44" height="66" rx="8" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="1.5" />
          <rect x="76" y="34" width="54" height="86" rx="8" fill="#FFFFFF" stroke="#2563EB" strokeWidth="1.5" />
          {[48, 66, 84, 102].map((y) => (
            <g key={y}>
              <rect x="88" y={y} width="12" height="10" rx="2.5" fill="#4F46E5" fillOpacity="0.45" />
              <rect x="106" y={y} width="12" height="10" rx="2.5" fill="#00B4E6" fillOpacity="0.55" />
            </g>
          ))}
          {[68, 86, 102].map((y) => (
            <rect key={y} x="50" y={y} width="16" height="9" rx="2.5" fill="#C7D2FE" />
          ))}
          {/* Project Showcase & Site-Visit Card */}
          <rect x="154" y="32" width="166" height="86" rx="14" fill="#FFFFFF" stroke="#A5B4FC" />
          <path d="M174 62L190 48L206 62V78H174V62Z" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="1.6" strokeLinejoin="round" />
          <rect x="186" y="66" width="8" height="12" rx="1.5" fill="#4F46E5" fillOpacity="0.4" />
          <rect x="218" y="50" width="84" height="9" rx="4.5" fill="#6366F1" fillOpacity="0.4" />
          <rect x="218" y="66" width="62" height="8" rx="4" fill="#CBD5E1" />
          <rect x="172" y="92" width="76" height="14" rx="7" fill="#E0E7FF" stroke="#6366F1" />
          <rect x="256" y="92" width="48" height="14" rx="7" fill="#E0F2FE" />
        </svg>
      );
  }
};
