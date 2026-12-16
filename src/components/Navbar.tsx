import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Menu,
  X,
  ShoppingCart,
  LayoutDashboard,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/womens-health', label: "Women's Health" },
  { to: '/pregnancy-care', label: 'Pregnancy Care' },
  { to: '/book-appointment', label: 'Book Appointment' },
  { to: '/connect', label: 'Hervana Connect' },
  { to: '/assistant', label: 'AI Health Assistant' },
  { to: '/sustainability', label: 'Sustainability' },
  { to: '/partnerships', label: 'Partnerships' },
  { to: '/about', label: 'About Us' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { cart, resetDemoData, startLiveDemo } = useApp();
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors whitespace-nowrap ${
      isActive
        ? 'text-[#285C40] font-semibold underline underline-offset-4 decoration-[#A8C3A0] decoration-2'
        : 'text-[#24352B]/80 hover:text-[#285C40]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#A8C3A0]/30 bg-[#FAF8F2]/95 backdrop-blur-md">
      {/* Top Demo Banner */}
      <div className="bg-[#285C40] px-4 py-1.5 text-center text-xs text-[#FAF8F2] flex flex-wrap items-center justify-center gap-3">
        <span className="inline-flex items-center gap-1.5">
          <Sparkles className="h-3.5 w-3.5 text-[#F4DCE3]" />
          <span>
            Interactive Startup Prototype — Simulated OPD Queue, Illustrative Products & LocalStorage Persistence
          </span>
        </span>
        <button
          onClick={startLiveDemo}
          className="inline-flex items-center gap-1 rounded-full bg-[#F4DCE3] px-3 py-0.5 text-[11px] font-bold text-[#24352B] hover:bg-white transition"
        >
          Start Live Demo
        </button>
        <button
          onClick={resetDemoData}
          className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-medium hover:bg-white/25 transition"
        >
          <RotateCcw className="h-3 w-3" />
          Reset Demo Data
        </button>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-5" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <Link
            to="/dashboard"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#285C40]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#285C40] hover:bg-[#DCE8D8]/40 transition"
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            My Dashboard
          </Link>

          <Link
            to="/cart"
            aria-label="Shopping Cart"
            className="relative inline-flex items-center gap-1.5 rounded-full bg-[#285C40] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#1E4731] transition"
          >
            <ShoppingCart className="h-4 w-4" />
            <span className="hidden sm:inline">Cart</span>
            {cartCount > 0 && (
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F4DCE3] px-1.5 text-[11px] font-bold text-[#24352B]">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="xl:hidden rounded-lg p-2 text-[#24352B] hover:bg-[#DCE8D8]/50"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-[#A8C3A0]/30 bg-[#FAF8F2] px-4 py-4 space-y-2">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `block rounded-lg px-3 py-2 text-sm font-medium ${
                    isActive
                      ? 'bg-[#285C40] text-white'
                      : 'text-[#24352B] hover:bg-[#DCE8D8]/60'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/dashboard"
              onClick={() => setMobileOpen(false)}
              className={({ isActive }) =>
                `block rounded-lg px-3 py-2 text-sm font-medium ${
                  isActive
                    ? 'bg-[#285C40] text-white'
                    : 'text-[#24352B] hover:bg-[#DCE8D8]/60'
                }`
              }
            >
              My Dashboard
            </NavLink>
          </div>
        </div>
      )}
    </header>
  );
};
