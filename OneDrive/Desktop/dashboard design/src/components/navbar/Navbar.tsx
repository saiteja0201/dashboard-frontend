import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Landmark, ArrowRight } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const isDashboard = location.pathname.startsWith('/dashboard');

  if (isDashboard) return null; // Let the dashboard render its own header/nav

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Workflow', href: '#workflow' },
    { name: 'Calculator', href: '#calculator' },
    { name: 'Partners', href: '#partners' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5 backdrop-blur-md">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-blue-electric flex items-center justify-center shadow-glow-blue group-hover:scale-105 transition-all">
                <Landmark className="w-5 h-5 text-slate-950 stroke-[2.5]" />
              </div>
              <div>
                <span className="text-2xl font-black tracking-tight bg-gradient-to-r from-slate-100 via-slate-300 to-brand-blue-electric bg-clip-text text-transparent">
                  FINKUBY
                </span>
                <span className="block text-[9px] text-brand-blue-electric tracking-widest font-bold -mt-1 uppercase">
                  Modern India
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-8 ml-auto mr-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-slate-300 hover:text-brand-blue transition-colors relative py-2 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-brand-blue-electric transition-all group-hover:w-full"></span>
              </a>
            ))}
          </div>

          {/* Action Button */}
          <div className="hidden md:flex items-center gap-4">
            <Link
              to="/dashboard"
              className="px-4 py-2 text-xs font-semibold tracking-wider text-slate-300 hover:text-brand-blue transition-colors border border-slate-750 hover:border-brand-blue-electric/40 rounded-lg flex items-center gap-1.5 bg-slate-950/60"
            >
              CRM Dashboard
              <ArrowRight className="w-3 h-3 text-brand-blue-electric" />
            </Link>
            <a
              href="#calculator"
              className="relative group px-5 py-2.5 rounded-xl overflow-hidden bg-gradient-to-r from-brand-blue-indigo via-brand-blue to-brand-blue-electric text-white text-sm font-semibold shadow-glow-blue transition-all duration-300 hover:scale-102 hover:shadow-[0_0_25px_rgba(0,240,255,0.55)]"
            >
              <span className="relative z-10">Apply Now</span>
              <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-brand-blue-electric to-brand-blue-indigo transition-transform duration-300"></div>
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center gap-3">
            <Link
              to="/dashboard"
              className="px-3 py-1.5 text-[11px] font-semibold text-slate-300 border border-slate-800 rounded-lg bg-slate-900/50"
            >
              CRM
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-400 hover:text-brand-blue p-2 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden glass-panel border-b border-white/5 animate-fade-in">
          <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3 bg-brand-navy-light">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-3 rounded-lg text-base font-medium text-slate-300 hover:text-brand-blue hover:bg-slate-750 transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 pb-2 px-3 border-t border-white/5 flex flex-col gap-3">
              <Link
                to="/dashboard"
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-xl border border-slate-700 text-sm font-semibold text-slate-300 hover:text-brand-blue bg-slate-900/50"
              >
                CRM Staff Dashboard
              </Link>
              <a
                href="#calculator"
                onClick={() => setIsOpen(false)}
                className="w-full text-center px-4 py-2.5 rounded-xl bg-brand-blue text-white text-sm font-semibold shadow-glow-blue"
              >
                Apply Now
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};
