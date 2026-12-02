import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-gutter-lg py-12 grid grid-cols-1 md:grid-cols-4 gap-gutter-xl">
        <div className="flex flex-col gap-3">
          <span className="font-headline text-headline-sm text-on-surface">
            Sugar Rush Café
          </span>
          <p className="font-body text-body-sm text-on-surface-variant">
            Life is Sweeter Here! Handcrafted cakes, waffles, pastries, and specialty coffees made fresh daily.
          </p>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-title text-title-sm text-on-surface mb-1">Explore</h4>
          <Link to="/menu" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            Our Menu
          </Link>
          <Link to="/about" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            About Us
          </Link>
          <Link to="/gallery" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            Gallery
          </Link>
          <Link to="/reservation" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            Reserve a Table
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-title text-title-sm text-on-surface mb-1">Account</h4>
          <Link to="/profile" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            My Profile
          </Link>
          <Link to="/cart" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            Shopping Cart
          </Link>
          <Link to="/login" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            Login / Sign Up
          </Link>
          <Link to="/admin" className="font-body text-body-sm text-on-surface-variant hover:text-accent-deep">
            Admin Portal
          </Link>
        </div>

        <div className="flex flex-col gap-2">
          <h4 className="font-title text-title-sm text-on-surface mb-1">Visit Us</h4>
          <p className="font-body text-body-sm text-on-surface-variant">
            14 Rosewater Lane, Bandra West, Mumbai
          </p>
          <p className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Open Daily: 9:00 AM – 11:00 PM
          </p>
          <p className="font-body text-body-sm text-accent-deep tabular-nums">
            +91 98204 55123
          </p>
        </div>
      </div>

      <div className="border-t border-secondary-container py-4 text-center">
        <p className="font-body text-body-sm text-on-surface-variant">
          © 2026 Sugar Rush Café. Baked with love.
        </p>
      </div>
    </footer>
  );
};
