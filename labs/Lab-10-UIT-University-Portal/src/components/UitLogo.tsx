import React, { useState } from 'react';

interface UitLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

export const UitLogo: React.FC<UitLogoProps> = ({
  className = '',
  size = 'md',
  showText = true,
}) => {
  const [imageError, setImageError] = useState(false);

  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-14 h-14',
  };

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      {/* Logo Graphic: Official Logo image with high-fidelity vector shield fallback */}
      <div className={`relative ${sizeClasses[size]} shrink-0 rounded-lg overflow-hidden flex items-center justify-center bg-white shadow-sm border border-slate-200/80 p-0.5`}>
        {!imageError ? (
          <img
            src="https://www.hec.gov.pk/english/universities/PublishingImages/UITU%20Logo.png"
            alt="UIT University Official Logo"
            className="w-full h-full object-contain"
            onError={() => setImageError(true)}
            referrerPolicy="no-referrer"
          />
        ) : (
          /* High-Fidelity Official UIT Crest Vector */
          <svg viewBox="0 0 100 100" className="w-full h-full" fill="none">
            {/* Outer Shield */}
            <path
              d="M50 4 L88 18 V50 C88 74 50 96 50 96 C50 96 12 74 12 50 V18 Z"
              fill="#002b66"
              stroke="#f5a81c"
              strokeWidth="3.5"
            />
            {/* Inner Border Shield */}
            <path
              d="M50 11 L82 22 V48 C82 68 50 88 50 88 C50 88 18 68 18 48 V22 Z"
              fill="#001f4d"
            />
            {/* Gear / Cog of Technology */}
            <circle cx="50" cy="45" r="18" stroke="#f5a81c" strokeWidth="3" strokeDasharray="6 3" />
            <circle cx="50" cy="45" r="10" fill="#002b66" stroke="#f5a81c" strokeWidth="2" />
            {/* Open Book of Knowledge */}
            <path
              d="M32 62 Q50 56 50 66 Q50 56 68 62 L66 74 Q50 68 50 76 Q50 68 34 74 Z"
              fill="#ffffff"
            />
            {/* Book Spine */}
            <line x1="50" y1="64" x2="50" y2="76" stroke="#f5a81c" strokeWidth="2" />
            {/* UIT Monogram */}
            <text
              x="50"
              y="49"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="12"
              fontWeight="900"
              fontFamily="Outfit, sans-serif"
            >
              UIT
            </text>
            {/* Star at Top */}
            <polygon
              points="50,15 52,20 57,20 53,23 55,28 50,25 45,28 47,23 43,20 48,20"
              fill="#f5a81c"
            />
          </svg>
        )}
      </div>

      {showText && (
        <div className="flex flex-col text-left">
          <div className="flex items-center gap-1.5">
            <span className="font-display font-extrabold text-sm sm:text-base tracking-tight text-[#002b66]">
              UIT UNIVERSITY
            </span>
          </div>
          <span className="text-[10px] font-mono tracking-wider text-slate-500 font-semibold uppercase">
            Student Portal
          </span>
        </div>
      )}
    </div>
  );
};
