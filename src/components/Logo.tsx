import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ className = '', showTagline = false }) => {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="38"
        height="38"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="Hervana Logo"
        className="shrink-0"
      >
        <rect width="48" height="48" rx="14" fill="#285C40" />
        {/* Leaf silhouette */}
        <path
          d="M24 10C15.5 10 11 17 11 24C11 31.5 17 37 24 38C31 37 37 31.5 37 24C37 17 32.5 10 24 10Z"
          fill="#A8C3A0"
          fillOpacity="0.28"
        />
        {/* Feminine healthcare symbol + leaf vein */}
        <circle cx="24" cy="20" r="6.5" stroke="#FAF8F2" strokeWidth="2.5" />
        <path
          d="M24 26.5V36M20 32H28"
          stroke="#F4DCE3"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <path
          d="M32 13C28 13.5 25.5 16 24.5 18.5"
          stroke="#A8C3A0"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <div className="leading-tight">
        <span className="font-serif text-xl font-bold tracking-tight text-[#285C40]">
          Hervana
        </span>
        {showTagline && (
          <p className="text-[11px] font-medium tracking-wide text-[#4E6356]">
            Care for Her, Care for Earth
          </p>
        )}
      </div>
    </div>
  );
};
