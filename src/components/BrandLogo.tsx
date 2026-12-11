import React from 'react';

export const BrandLogo: React.FC = () => {
  return (
    <a href="/" className="brand-link" aria-label="Case Converted — Home">
      <svg
        width="32"
        height="32"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="navLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5B21B6" />
            <stop offset="55%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
          <linearGradient id="navLogoBar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#F97316" />
            <stop offset="100%" stopColor="#5EEAD4" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="16" fill="url(#navLogoBg)" />
        <path d="M12 49 H52" stroke="url(#navLogoBar)" strokeWidth="4" strokeLinecap="round" />
        <text
          x="13"
          y="39"
          fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
          fontWeight="800"
          fontSize="25"
          fill="#FFFFFF"
        >
          A
        </text>
        <text
          x="34"
          y="39"
          fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
          fontWeight="800"
          fontSize="25"
          fill="#99F6E4"
        >
          a
        </text>
        <circle cx="50" cy="15" r="4" fill="#F97316" />
      </svg>
      <span className="brand-wordmark">
        <span>Case</span>
        <span className="brand-wordmark-accent">Converted</span>
      </span>
    </a>
  );
};
