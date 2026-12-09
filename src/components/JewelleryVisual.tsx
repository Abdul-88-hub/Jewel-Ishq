import { useState } from 'react';
import type { VisualPlateType } from '../types/jewellery.ts';

interface JewelleryVisualProps {
  src?: string;
  plateType?: VisualPlateType;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
  imgClassName?: string;
  loading?: 'eager' | 'lazy';
}

function AtelierSvgArtwork({ plateType }: { plateType: VisualPlateType }) {
  if (plateType === 'royal-bridal-choker') {
    return (
      <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="chokerGlow" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#F2E9D8" />
            <stop offset="100%" stopColor="#EFE6DE" />
          </radialGradient>
        </defs>
        <rect width="320" height="400" fill="url(#chokerGlow)" />
        <rect x="20" y="20" width="280" height="360" fill="none" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1" />
        <path
          d="M72 128 C95 190, 225 190, 248 128"
          fill="none"
          stroke="#A9854F"
          strokeWidth="2.2"
        />
        <path
          d="M84 140 C108 196, 212 196, 236 140"
          fill="none"
          stroke="#51263F"
          strokeWidth="1.4"
          strokeDasharray="3 4"
        />
        {[100, 124, 148, 172, 196, 220].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy={176 + (i === 2 || i === 3 ? 12 : 4)} r="6" fill="#C5A46D" fillOpacity="0.3" stroke="#A9854F" strokeWidth="1.2" />
            <circle cx={cx} cy={193 + (i === 2 || i === 3 ? 12 : 4)} r="2.5" fill="#FBF8F4" stroke="#A9854F" strokeWidth="0.9" />
          </g>
        ))}
        <path d="M160 198 L173 218 L160 238 L147 218 Z" fill="#51263F" fillOpacity="0.88" stroke="#C5A46D" strokeWidth="1.5" />
        <circle cx="160" cy="249" r="4" fill="#FBF8F4" stroke="#A9854F" strokeWidth="1" />
        <circle cx="96" cy="264" r="14" fill="none" stroke="#A9854F" strokeWidth="1.3" />
        <circle cx="96" cy="264" r="5" fill="#51263F" fillOpacity="0.75" />
        <circle cx="224" cy="264" r="14" fill="none" stroke="#A9854F" strokeWidth="1.3" />
        <circle cx="224" cy="264" r="5" fill="#51263F" fillOpacity="0.75" />
      </svg>
    );
  }

  if (plateType === 'matha-patti-jhumka') {
    return (
      <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="400" fill="#F7EDEF" />
        <rect x="20" y="20" width="280" height="360" fill="none" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1" />
        <line x1="160" y1="68" x2="160" y2="120" stroke="#A9854F" strokeWidth="1.5" strokeDasharray="2 3" />
        <circle cx="160" cy="142" r="22" fill="#FBF8F4" stroke="#A9854F" strokeWidth="1.6" />
        <circle cx="160" cy="142" r="9" fill="#51263F" fillOpacity="0.85" />
        <path d="M98 205 C112 205, 118 225, 118 225 L78 225 C78 225, 84 205, 98 205 Z" fill="#C5A46D" fillOpacity="0.28" stroke="#A9854F" strokeWidth="1.4" />
        <path d="M222 205 C236 205, 242 225, 242 225 L202 225 C202 225, 208 205, 222 205 Z" fill="#C5A46D" fillOpacity="0.28" stroke="#A9854F" strokeWidth="1.4" />
        {[82, 92, 102, 112].map((x) => (
          <circle key={x} cx={x} cy="233" r="2.6" fill="#FBF8F4" stroke="#A9854F" strokeWidth="1" />
        ))}
        {[206, 216, 226, 236].map((x) => (
          <circle key={x} cx={x} cy="233" r="2.6" fill="#FBF8F4" stroke="#A9854F" strokeWidth="1" />
        ))}
      </svg>
    );
  }

  if (plateType === 'layered-wedding-haar') {
    return (
      <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
        <rect width="320" height="400" fill="#F2E9D8" />
        <rect x="20" y="20" width="280" height="360" fill="none" stroke="#A9854F" strokeOpacity="0.4" strokeWidth="1" />
        <path d="M90 105 C115 170, 205 170, 230 105" fill="none" stroke="#A9854F" strokeWidth="1.5" />
        <path d="M78 115 C105 215, 215 215, 242 115" fill="none" stroke="#51263F" strokeWidth="1.6" />
        <path d="M68 125 C96 262, 224 262, 252 125" fill="none" stroke="#A9854F" strokeWidth="1.8" />
        <circle cx="160" cy="232" r="16" fill="#FBF8F4" stroke="#A9854F" strokeWidth="1.5" />
        <circle cx="160" cy="232" r="6" fill="#51263F" />
        <circle cx="160" cy="257" r="4" fill="#B98291" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 320 400" className="w-full h-full" aria-hidden="true">
      <rect width="320" height="400" fill="#FBF8F4" />
      <rect x="20" y="20" width="280" height="360" fill="none" stroke="#C5A46D" strokeOpacity="0.45" strokeWidth="1" />
      {[118, 202].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="128" r="10" fill="none" stroke="#A9854F" strokeWidth="1.5" />
          <line x1={cx} y1="138" x2={cx} y2="178" stroke="#A9854F" strokeWidth="1.4" />
          <path d={`M${cx} 178 L${cx + 12} 214 L${cx} 252 L${cx - 12} 214 Z`} fill="#51263F" fillOpacity="0.14" stroke="#51263F" strokeWidth="1.4" />
          <circle cx={cx} cy="264" r="3.5" fill="#C5A46D" />
        </g>
      ))}
    </svg>
  );
}

export function JewelleryVisual({
  src,
  plateType = 'royal-bridal-choker',
  alt,
  title,
  subtitle,
  className = '',
  imgClassName = '',
  loading = 'lazy',
}: JewelleryVisualProps) {
  const [hasError, setHasError] = useState(false);

  if (src && !hasError) {
    return (
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    );
  }

  return (
    <div className={`relative w-full h-full overflow-hidden bg-beige ${className}`} role="img" aria-label={alt}>
      <AtelierSvgArtwork plateType={plateType} />
      {(title || subtitle) && (
        <div className="absolute inset-x-6 bottom-6 text-center pointer-events-none">
          {subtitle && (
            <p className="text-[11px] tracking-[0.14em] uppercase text-ink-secondary mb-1">
              {subtitle}
            </p>
          )}
          {title && (
            <p className="font-serif text-lg text-plum leading-snug">
              {title}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
