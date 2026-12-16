import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const { showToast } = useApp();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Invalid email', 'Please enter a valid email address.', 'error');
      return;
    }
    showToast('Subscribed (Demo)', `${email} added to Hervana updates.`);
    setEmail('');
  };

  return (
    <footer className="border-t border-[#A8C3A0]/40 bg-[#24352B] text-[#FAF8F2]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="space-y-4">
            <div className="inline-block rounded-xl bg-[#FAF8F2] px-3 py-2">
              <Logo showTagline />
            </div>
            <p className="text-sm text-[#DCE8D8]/85 leading-relaxed">
              Empowering women across urban and rural India with sustainable menstrual care,
              accessible reproductive healthcare, and intelligent health technology.
            </p>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-3">
              Platform
            </h3>
            <ul className="space-y-2 text-sm text-[#DCE8D8]/80">
              <li><Link to="/shop" className="hover:text-white">Sustainable Store</Link></li>
              <li><Link to="/book-appointment" className="hover:text-white">OPD Booking & Queue</Link></li>
              <li><Link to="/assistant" className="hover:text-white">Hervana Sakhi AI</Link></li>
              <li><Link to="/womens-health" className="hover:text-white">Menstrual Tracker</Link></li>
              <li><Link to="/pregnancy-care" className="hover:text-white">Pregnancy Care</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-3">
              Impact & Governance
            </h3>
            <ul className="space-y-2 text-sm text-[#DCE8D8]/80">
              <li><Link to="/sustainability" className="hover:text-white">Sustainability Analytics</Link></li>
              <li><Link to="/partnerships" className="hover:text-white">Hospital & College Portal</Link></li>
              <li><Link to="/about" className="hover:text-white">Innovation & Roadmap</Link></li>
              <li><Link to="/dashboard" className="hover:text-white">Privacy & Data Controls</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-serif text-base font-semibold text-white mb-3">
              Stay Updated
            </h3>
            <p className="text-xs text-[#DCE8D8]/80 mb-3">
              Join our newsletter for menstrual health education & sustainability updates.
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-lg bg-white/10 px-3 py-2 text-sm text-white placeholder:text-[#DCE8D8]/50 border border-white/20 focus:outline-none focus:border-[#A8C3A0]"
              />
              <button
                type="submit"
                className="rounded-lg bg-[#A8C3A0] px-4 py-2 text-sm font-semibold text-[#24352B] hover:bg-white transition shrink-0"
              >
                Join
              </button>
            </form>
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 text-xs text-[#DCE8D8]/70 flex flex-col sm:flex-row justify-between gap-3">
          <p>
            © {new Date().getFullYear()} Hervana (Prototype MVP). Care for Her, Care for Earth.
          </p>
          <p>
            Disclaimer: Educational & demonstration prototype. Does not provide medical diagnosis or
            real hospital integration.
          </p>
        </div>
      </div>
    </footer>
  );
};
