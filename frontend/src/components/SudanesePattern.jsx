import React from 'react';

/**
 * Subtle geometric divider inspired by Sudanese palm-weave (السعف والطبق السوداني)
 * and interlocking open circles representing Nafeer & Lammah.
 * Used sparingly on section transitions; never overlaid on the official emblem.
 */
export default function SudanesePattern({ className = '' }) {
  return (
    <div className={`w-full overflow-hidden py-2 ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 1200 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-6 opacity-55"
        preserveAspectRatio="none"
      >
        <path
          d="M0 12 H470 M730 12 H1200"
          stroke="#164473"
          strokeOpacity="0.18"
          strokeWidth="1.2"
        />
        <g transform="translate(510, 2)">
          <circle cx="20" cy="10" r="8" stroke="#687C50" strokeWidth="1.5" strokeDasharray="36 8" />
          <circle cx="48" cy="10" r="8" stroke="#B66B4F" strokeWidth="1.5" strokeDasharray="36 8" />
          <circle cx="76" cy="10" r="8" stroke="#164473" strokeWidth="1.5" />
          <circle cx="104" cy="10" r="8" stroke="#70405F" strokeWidth="1.5" strokeDasharray="36 8" />
          <circle cx="132" cy="10" r="8" stroke="#D5AC57" strokeWidth="1.5" strokeDasharray="36 8" />
          <path d="M28 10 H40 M56 10 H68 M84 10 H96 M112 10 H124" stroke="#164473" strokeOpacity="0.35" strokeWidth="1.2" />
        </g>
      </svg>
    </div>
  );
}
