import React from 'react';

export const BrandLogo: React.FC = () => {
  return (
    <a href="/" className="brand-link" aria-label="Case Converted — Home">
      <svg
        width="30"
        height="30"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="navLogoBg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0F172A" />
            <stop offset="60%" stopColor="#312E81" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="navLogoBar" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="100%" stopColor="#10B981" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="14" fill="url(#navLogoBg)" stroke="#6366F1" strokeWidth="2" />
        <path d="M12 49 H52" stroke="url(#navLogoBar)" strokeWidth="4" strokeLinecap="round" />
        <text
          x="14"
          y="39"
          fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
          fontWeight="800"
          fontSize="25"
          fill="#F8FAFC"
        >
          A
        </text>
        <text
          x="34"
          y="39"
          fontFamily="system-ui, -apple-system, Segoe UI, sans-serif"
          fontWeight="800"
          fontSize="25"
          fill="#38BDF8"
        >
          a
        </text>
        <circle cx="50" cy="15" r="4" fill="#10B981" />
      </svg>
      <span className="brand-wordmark">
        <span>Case</span>
        <span className="brand-wordmark-accent">Converted</span>
      </span>
    </a>
  );
};
