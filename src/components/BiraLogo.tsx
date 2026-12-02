import React from 'react';

interface BiraLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showTagline?: boolean;
}

/**
 * Logo Oficial Bira Motos Belém reconstruída em vetor puro (SVG Ultra-HD)
 * Fiel à geometria original da marca (B alado com duplas linhas vermelhas + iRA stencil + MOTOS).
 */
export default function BiraLogo({
  className = '',
  size = 'md',
  showTagline = false,
}: BiraLogoProps) {
  const dimensions = {
    sm: 'h-8 sm:h-9 w-auto',
    md: 'h-9 sm:h-12 w-auto',
    lg: 'h-12 sm:h-16 w-auto',
    xl: 'h-16 sm:h-20 w-auto',
  }[size];

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        viewBox="0 0 256 102"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={dimensions}
        role="img"
        aria-label="Bira Motos Belém"
      >
        {/* Winged White B Outline */}
        <path
          d="M8 9H73C80 9 84 13.5 84 20.5V35C84 43.5 78 48.5 72 50.5C80 52.5 88 57.5 88 66.5V81.5C88 88.5 83.5 93 76.5 93H56"
          stroke="#FFFFFF"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Upper Red Speed Wing Loop */}
        <path
          d="M20 27H55.5C59.6 27 63 30.4 63 34.5C63 38.6 59.6 42 55.5 42H29"
          stroke="#E11D2E"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Lower Red Speed Wing Loop */}
        <path
          d="M40 63.5H59C62.6 63.5 65.5 66.4 65.5 70C65.5 73.6 62.6 76.5 59 76.5H46"
          stroke="#E11D2E"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 'i' Red Accent Block + White Stem */}
        <rect x="100" y="30" width="14" height="10" rx="1" fill="#E11D2E" />
        <rect x="100" y="45" width="14" height="34" rx="1" fill="#FFFFFF" />

        {/* Custom Stencil Racing 'R' */}
        <path
          d="M120 28H152C162 28 168 34 168 44.5C168 52.8 163.2 58.8 155.5 61.2L170 79H153.5L140.5 63H131V53.5H149.5C153.2 53.5 155.5 50.8 155.5 46.5C155.5 42.2 153.2 39.5 149.5 39.5H127L120 28Z"
          fill="#FFFFFF"
        />

        {/* Custom Stencil Racing 'A' */}
        <path
          d="M201 28H219L247 79H211L203 67H222.5L210 42.5L185 79H169L201 28Z"
          fill="#FFFFFF"
        />

        {/* Spaced Geometric 'M O T O S' Sub-Wordmark */}
        <g fill="#FFFFFF">
          <path d="M100 94V83.5H103.2L106.8 89.4L110.4 83.5H113.6V94H110.9V87.6L107.6 92.8H106L102.7 87.6V94H100Z" />
          <path d="M137.5 94.3C133.4 94.3 130.8 92 130.8 88.75C130.8 85.5 133.4 83.2 137.5 83.2C141.6 83.2 144.2 85.5 144.2 88.75C144.2 92 141.6 94.3 137.5 94.3ZM137.5 91.8C139.9 91.8 141.3 90.6 141.3 88.75C141.3 86.9 139.9 85.7 137.5 85.7C135.1 85.7 133.7 86.9 133.7 88.75C133.7 90.6 135.1 91.8 137.5 91.8Z" />
          <path d="M167.2 94V85.9H162.8V83.5H174.5V85.9H170.1V94H167.2Z" />
          <path d="M199.5 94.3C195.4 94.3 192.8 92 192.8 88.75C192.8 85.5 195.4 83.2 199.5 83.2C203.6 83.2 206.2 85.5 206.2 88.75C206.2 92 203.6 94.3 199.5 94.3ZM199.5 91.8C201.9 91.8 203.3 90.6 203.3 88.75C203.3 86.9 201.9 85.7 199.5 85.7C197.1 85.7 195.7 86.9 195.7 88.75C195.7 90.6 197.1 91.8 199.5 91.8Z" />
          <path d="M236.2 94.3C233.1 94.3 230.8 93.3 229.6 91.9L231.4 90.1C232.5 91.2 234.2 91.9 236.3 91.9C238.4 91.9 239.5 91.3 239.5 90.4C239.5 89.6 238.7 89.2 236 88.9C232.3 88.5 230.2 87.6 230.2 85.6C230.2 83.5 232.4 82.2 235.9 82.2C238.6 82.2 240.6 82.9 241.9 84.1L240.2 85.9C239.1 85 237.6 84.5 235.8 84.5C234 84.5 233 85 233 85.8C233 86.6 233.9 86.9 236.6 87.2C240.3 87.6 242.4 88.5 242.4 90.6C242.4 92.9 240.1 94.3 236.2 94.3Z" />
        </g>
      </svg>

      {showTagline && (
        <div className="hidden xl:flex flex-col border-l border-white/10 pl-3">
          <span className="text-[10px] font-mono font-semibold uppercase tracking-[0.16em] text-zinc-300">
            Belém · Pará
          </span>
          <span className="text-[10px] text-zinc-500 leading-tight">
            Grupo Bira · Desde 1978
          </span>
        </div>
      )}
    </div>
  );
}
