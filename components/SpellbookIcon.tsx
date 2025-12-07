import React from 'react';

export const SpellbookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
    <path d="M12 6h4" />
    <path d="M12 10h4" />
    <path d="M8 14h.01" />
    <path d="M8 10h.01" />
    <path d="M8 6h.01" />
    <path d="M15.5 16.5 17 15l2 2" /> 
  </svg>
);