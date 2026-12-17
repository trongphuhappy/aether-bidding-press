import React from 'react';
import type { CoverArtMotif } from '@domain/entities/Book';

interface BookCoverMotifSvgProps {
  motif: CoverArtMotif;
  ink: string;
  accent: string;
}

/**
 * Tactile engraved book-jacket artwork overlays inspired by Stripe Press print craftsmanship.
 */
export const BookCoverMotifSvg: React.FC<BookCoverMotifSvgProps> = ({ motif, ink, accent }) => {
  switch (motif) {
    case 'mountains':
      return (
        <svg viewBox="0 0 300 280" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 118 L48 82 L88 98 L142 34 L196 86 L240 58 L300 104 L300 280 L0 280 Z"
            fill={ink}
            opacity="0.93"
          />
          <path
            d="M0 160 L60 112 L118 136 L176 74 L232 118 L300 84 L300 280 L0 280 Z"
            fill={accent}
            opacity="0.48"
          />
          <path
            d="M28 280 C76 236, 128 212, 154 168 C172 138, 146 112, 144 40"
            fill="none"
            stroke="#E8DBB5"
            strokeWidth="2.2"
            strokeDasharray="4 4"
            opacity="0.85"
          />
          <g stroke="#C6D199" strokeWidth="0.9" opacity="0.35">
            <line x1="20" y1="150" x2="280" y2="150" />
            <line x1="10" y1="185" x2="290" y2="185" />
            <line x1="0" y1="220" x2="300" y2="220" />
            <line x1="0" y1="252" x2="300" y2="252" />
          </g>
        </svg>
      );

    case 'marbled':
      return (
        <svg viewBox="0 0 300 280" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0 40 C70 90, 120 10, 190 64 C240 104, 270 40, 300 72 L300 280 L0 280 Z"
            fill={accent}
            opacity="0.24"
          />
          <path
            d="M0 95 C65 40, 145 140, 215 90 C255 60, 280 95, 300 82"
            fill="none"
            stroke={ink}
            strokeWidth="2.4"
            opacity="0.7"
          />
          <path
            d="M0 140 C85 95, 130 190, 225 135 C265 110, 285 150, 300 138"
            fill="none"
            stroke={accent}
            strokeWidth="2"
            opacity="0.85"
          />
          <path
            d="M0 188 C95 145, 155 235, 240 175 C270 155, 285 190, 300 180"
            fill="none"
            stroke={ink}
            strokeWidth="1.6"
            opacity="0.55"
          />
          <path
            d="M0 232 C70 202, 165 268, 255 224 C275 215, 290 235, 300 230"
            fill="none"
            stroke={accent}
            strokeWidth="2.4"
            opacity="0.6"
          />
        </svg>
      );

    case 'blueprint':
      return (
        <svg viewBox="0 0 300 280" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <g stroke={ink} strokeWidth="0.6" opacity="0.28">
            {Array.from({ length: 10 }).map((_, i) => (
              <line key={`v-${i}`} x1={i * 32} y1="0" x2={i * 32} y2="280" />
            ))}
            {Array.from({ length: 9 }).map((_, i) => (
              <line key={`h-${i}`} x1="0" y1={i * 32} x2="300" y2={i * 32} />
            ))}
          </g>
          <circle cx="150" cy="146" r="82" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.78" />
          <circle cx="150" cy="146" r="54" fill="none" stroke={accent} strokeWidth="1.2" strokeDasharray="5 4" opacity="0.8" />
          <rect x="92" y="88" width="116" height="116" fill="none" stroke={ink} strokeWidth="1" opacity="0.55" />
          <line x1="40" y1="146" x2="260" y2="146" stroke={ink} strokeWidth="1" opacity="0.6" />
          <line x1="150" y1="36" x2="150" y2="256" stroke={ink} strokeWidth="1" opacity="0.6" />
        </svg>
      );

    case 'bridge':
      return (
        <svg viewBox="0 0 300 280" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <line x1="0" y1="196" x2="300" y2="196" stroke={ink} strokeWidth="2.2" opacity="0.82" />
          <line x1="94" y1="42" x2="94" y2="250" stroke={ink} strokeWidth="3.2" opacity="0.9" />
          <line x1="212" y1="68" x2="212" y2="250" stroke={accent} strokeWidth="2.6" opacity="0.8" />
          {[-72, -52, -32, -14, 18, 38, 58, 78, 96].map((dx, i) => (
            <line
              key={i}
              x1="94"
              y1={54 + Math.abs(dx) * 0.4}
              x2={94 + dx}
              y2="196"
              stroke={ink}
              strokeWidth="1"
              opacity="0.55"
            />
          ))}
          {[-56, -34, -14, 16, 36, 56, 76].map((dx, i) => (
            <line
              key={`r-${i}`}
              x1="212"
              y1={78 + Math.abs(dx) * 0.45}
              x2={212 + dx}
              y2="196"
              stroke={accent}
              strokeWidth="0.9"
              opacity="0.5"
            />
          ))}
          <path d="M0 226 Q75 216 150 226 T300 226" fill="none" stroke={accent} strokeWidth="1.2" opacity="0.45" />
          <path d="M0 244 Q75 236 150 244 T300 244" fill="none" stroke={ink} strokeWidth="1" opacity="0.35" />
        </svg>
      );

    case 'colonnade':
      return (
        <svg viewBox="0 0 300 280" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <line x1="20" y1="48" x2="280" y2="48" stroke={ink} strokeWidth="2" opacity="0.8" />
          <line x1="20" y1="242" x2="280" y2="242" stroke={ink} strokeWidth="2.5" opacity="0.8" />
          {[42, 92, 142, 192, 242].map((x) => (
            <g key={x}>
              <rect x={x} y="56" width="18" height="186" fill={ink} opacity="0.16" />
              <line x1={x} y1="56" x2={x} y2="242" stroke={ink} strokeWidth="1.2" opacity="0.65" />
              <line x1={x + 18} y1="56" x2={x + 18} y2="242" stroke={accent} strokeWidth="1" opacity="0.55" />
            </g>
          ))}
          <path d="M42 110 A25 25 0 0 1 92 110" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.7" />
          <path d="M142 110 A25 25 0 0 1 192 110" fill="none" stroke={ink} strokeWidth="1.5" opacity="0.7" />
        </svg>
      );

    case 'botanical':
      return (
        <svg viewBox="0 0 300 280" className="w-full h-full" preserveAspectRatio="none" aria-hidden="true">
          <g stroke={ink} fill="none" strokeWidth="1.2" opacity="0.65">
            <circle cx="150" cy="140" r="95" strokeDasharray="3 5" />
            <ellipse cx="150" cy="140" rx="95" ry="38" />
            <ellipse cx="150" cy="140" rx="38" ry="95" />
            <ellipse cx="150" cy="140" rx="75" ry="75" transform="rotate(45 150 140)" stroke={accent} />
          </g>
          <circle cx="150" cy="140" r="14" fill={accent} opacity="0.75" />
          <circle cx="150" cy="45" r="4" fill={ink} />
          <circle cx="150" cy="235" r="4" fill={ink} />
          <circle cx="55" cy="140" r="4" fill={ink} />
          <circle cx="245" cy="140" r="4" fill={ink} />
        </svg>
      );
  }
};
