// src/components/Logo.jsx
import React from "react";

const Logo = ({ size = 64, className = "" }) => {
  const strokeWidth = 1.6;
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      aria-hidden="true"
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MindStride logo"
      >
        {/* Brain outline */}
        <g fill="none" stroke="#2CE7E1" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 18c-3 0-6 3-6 7 0 3 1 6 4 8M44 18c3 0 6 3 6 7 0 3-1 6-4 8" />
          <path d="M32 10c-5 0-10 4-10 9 0 1 .2 2 .5 2.8M32 10c5 0 10 4 10 9 0 1-.2 2-.5 2.8" />
          <path d="M22 42c0 3 5 6 10 6s10-3 10-6" />
          <path d="M18 29c-1 6 1 10 6 12" />
          <path d="M46 29c1 6-1 10-6 12" />
        </g>

        {/* Inner lines */}
        <g fill="none" stroke="#2CE7E1" strokeWidth={strokeWidth - 0.4} strokeLinecap="round" strokeLinejoin="round" opacity="0.9">
          <path d="M26 18c0 3-1 5-4 7" />
          <path d="M38 18c0 3 1 5 4 7" />
          <path d="M29 44c0-2 1-4 3-5" />
        </g>

        {/* Small lightning/shock */}
        <g transform="translate(44,8) rotate(10)">
          <path d="M4 0 L0 10 L5 9 L2 18" fill="none" stroke="#C57CFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <polygon points="4,0 6,0 2,6" fill="#C57CFF" opacity="0.95" />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
