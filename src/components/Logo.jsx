// src/components/Logo.jsx
import React from "react";

/**
 * Brain + lightning logo component.
 *
 * Props:
 *  - size (number)         : px size (width and height). Default 72.
 *  - strokeWidth (number)  : brain outline stroke width. Default 1.8
 *  - brainColor (string)   : cyan brain color. Default '#2CE7E1'
 *  - boltColor (string)    : purple bolt color. Default '#C57CFF'
 *  - className (string)    : optional wrapper className
 */
const Logo = ({
  size = 72,
  strokeWidth = 1.8,
  brainColor = "#2CE7E1",
  boltColor = "#C57CFF",
  className = "",
}) => {
  return (
    <div
      className={`flex items-center justify-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="MindStride logo"
      >
        {/* Outer brain shape */}
        <g fill="none" stroke={brainColor} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
          {/* left lobe */}
          <path d="M19 20c-3.5 0-6.6 2.6-7.4 6.1-.9 4 0 7.8 3 10 2 1.4 3 3.6 3 6 0 4 3.5 7 8 7 2.6 0 4.8-.7 6-1.6" />
          {/* right lobe */}
          <path d="M45 20c3.5 0 6.6 2.6 7.4 6.1.9 4 0 7.8-3 10-2 1.4-3 3.6-3 6 0 4-3.5 7-8 7-2.6 0-4.8-.7-6-1.6" />
          {/* top connector */}
          <path d="M19 20c3-6 9-9 13-9 6 0 12 4 14 9" />
          {/* bottom connector */}
          <path d="M20 48c2-2 4-3 6-3 4 0 6 3 9 3s5-3 9-3c2 0 4 1 6 3" />
        </g>

        {/* inner vein/curves for detail */}
        <g fill="none" stroke={brainColor} strokeWidth={strokeWidth - 0.6} strokeLinecap="round" strokeLinejoin="round" opacity="0.92">
          <path d="M24 26c-1 2-1 4 1 6s4 3 6 3" />
          <path d="M40 26c1 2 1 4-1 6s-4 3-6 3" />
          <path d="M30 18c0 2-1 3-2 4" />
          <path d="M34 18c0 2 1 3 2 4" />
        </g>

        {/* subtle inner fill using low-opacity cyan to give depth */}
        <g>
          <ellipse cx="28" cy="36" rx="6" ry="5" fill={brainColor} opacity="0.06" />
          <ellipse cx="38" cy="36" rx="6" ry="5" fill={brainColor} opacity="0.06" />
        </g>

        {/* Lightning / shock accent (top-right) */}
        <g transform="translate(40,6) rotate(12)">
          {/* bolt shadow */}
          <path
            d="M6 0 L0 12 L5 11 L2 22"
            fill="none"
            stroke={boltColor}
            strokeWidth={2.2}
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.98"
          />
          {/* small filled triangle tip to make it look sharp */}
          <polygon points="6,0 8,0 3,7" fill={boltColor} opacity="0.98" />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
