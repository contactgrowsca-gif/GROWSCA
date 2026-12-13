import React, { useState } from 'react';

interface GrowscaLogoProps {
  className?: string;
  heightClass?: string;
}

export const GrowscaLogo: React.FC<GrowscaLogoProps> = ({
  className = '',
  heightClass = 'h-9 sm:h-10',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (!imgFailed) {
    return (
      <img
        src="/growsca-logo.png"
        alt="GROWSCA — Your Growth. Our Strategy."
        className={`${heightClass} w-auto object-contain select-none ${className}`}
        onError={() => setImgFailed(true)}
      />
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`} aria-label="GROWSCA">
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${heightClass} w-auto`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="growscaLogoGrad" x1="8" y1="54" x2="58" y2="8" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="40%" stopColor="#3B82F6" />
            <stop offset="72%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#D946EF" />
          </linearGradient>
        </defs>
        <path
          d="M46.5 18.2A22 22 0 1 0 13.8 46.8"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <path
          d="M52 29.5A22 22 0 0 1 42.5 50.8"
          stroke="#FFFFFF"
          strokeWidth="6.5"
          strokeLinecap="round"
        />
        <rect x="17" y="42" width="5.5" height="10" rx="1.5" fill="#00D4FF" />
        <rect x="26" y="36" width="5.5" height="16" rx="1.5" fill="#3B82F6" />
        <rect x="35" y="29" width="5.5" height="23" rx="1.5" fill="#8B5CF6" />
        <path
          d="M17 34C27 32.5 39 25.5 49.5 14"
          stroke="url(#growscaLogoGrad)"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path d="M44 10.5L55 9L52.5 20L44 10.5Z" fill="url(#growscaLogoGrad)" />
      </svg>
      <span className="font-display text-2xl sm:text-[1.65rem] font-extrabold tracking-tight leading-none">
        <span className="text-white">Grow</span>
        <span className="text-gradient">Sca</span>
      </span>
    </span>
  );
};
