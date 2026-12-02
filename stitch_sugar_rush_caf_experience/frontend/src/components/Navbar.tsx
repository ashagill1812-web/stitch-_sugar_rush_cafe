import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Our Menu' },
  { to: '/about', label: 'About Us' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/reservation', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const { cartCount, currentUser } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur-sm border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg h-20 flex items-center justify-between gap-gutter-md">
        <BrandLogo />

        <nav className="hidden lg:flex items-center gap-gutter-lg" aria-label="Primary navigation">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                isActive
                  ? 'font-label text-label-lg text-accent-deep border-b-2 border-accent-deep pb-1'
                  : 'font-label text-label-lg text-on-surface hover:text-accent-deep transition-colors duration-state-change'
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          {currentUser ? (
            <Link
              to="/profile"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-md">{currentUser.name}</span>
            </Link>
          ) : (
            <Link
              to="/login"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface hover:bg-primary-container transition-colors duration-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                person
              </span>
              <span className="font-label text-label-md">Login / Sign Up</span>
            </Link>
          )}

          <Link
            to="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-primary-container text-on-primary-container hover:bg-primary transition-colors duration-state-change"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              shopping_bag
            </span>
            <span
              aria-hidden="true"
              className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-accent-deep text-on-accent-deep tabular-nums"
            >
              <span className="font-label text-label-sm">{cartCount}</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface-container-lowest text-on-surface"
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              {mobileOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-surface-container-lowest border-t border-outline-variant px-4 py-4">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `font-label text-label-lg py-1 ${
                    isActive ? 'text-accent-deep' : 'text-on-surface'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <Link
              to={currentUser ? '/profile' : '/login'}
              onClick={() => setMobileOpen(false)}
              className="font-label text-label-lg text-on-surface py-1"
            >
              {currentUser ? `${currentUser.name} (Profile)` : 'Login / Sign Up'}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
