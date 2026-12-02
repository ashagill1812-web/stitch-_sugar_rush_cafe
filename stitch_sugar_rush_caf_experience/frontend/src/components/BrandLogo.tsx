import React from 'react';
import { Link } from 'react-router-dom';

export const BrandLogo: React.FC = () => {
  return (
    <Link to="/" className="flex items-center gap-3 shrink-0 group">
      <div className="w-11 h-11 rounded-full bg-primary-container border border-outline-variant flex items-center justify-center shadow-sm">
        <svg
          className="w-6 h-6 text-accent-deep"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          aria-hidden="true"
        >
          <path
            d="M12 3c-2.5 0-4.5 1.5-5 3.5C5 7 3.5 8.8 4 11c.5 2 2.5 3 4.5 3h7c2 0 4-1 4.5-3 .5-2.2-1-4-3-4.5C16.5 4.5 14.5 3 12 3z"
            fill="#F7B7C8"
          />
          <path
            d="M6.5 14l1.5 6.5a1.5 1.5 0 001.5 1.2h5a1.5 1.5 0 001.5-1.2L17.5 14"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="4" r="1.5" fill="#E96B83" stroke="none" />
        </svg>
      </div>
      <div className="flex flex-col">
        <span className="font-headline text-headline-sm text-on-surface leading-none">
          Sugar Rush Café
        </span>
        <span className="font-body text-body-sm text-accent-deep italic">
          Life is Sweeter Here!
        </span>
      </div>
    </Link>
  );
};
