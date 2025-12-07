
import React from 'react';

export const GavelIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="m14 13-5 5" />
    <path d="m10.5 16.5 7-7" />
    <path d="m16 16 3-3" />
    <path d="M10 21h7" />
    <path d="m7 21-2-2" />
    <path d="m3.5 17.5 4-4" />
    <path d="m17 8 4-4" />
    <path d="m21.5 1.5-2.04 2.04c-1.3 1.3-3.41.97-4.38-.34-1.12-1.48-.3-3.78 1.4-4.83.64-.39 1.34-.58 2.03-.58 1.05 0 2.08.42 2.83 1.17.75.75 1.17 1.78 1.17 2.83 0 .69-.19 1.39-.58 2.03-1.05 1.7-3.35 2.52-4.83 1.4-.97-.97-1.64-3.09-.34-4.38L19 6" />
  </svg>
);
