
import React from 'react';

export const InheritanceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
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
    <circle cx="12" cy="5" r="2" />
    <path d="M12 7v5" />
    <path d="M5 12h14" />
    <path d="M5 12v6" />
    <path d="M19 12v6" />
    <rect x="3" y="18" width="4" height="4" rx="1" />
    <rect x="17" y="18" width="4" height="4" rx="1" />
    <path d="M12 12v6" />
    <rect x="10" y="18" width="4" height="4" rx="1" />
  </svg>
);
