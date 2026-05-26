import React from 'react';
import { Landmark, Mail, Phone, MapPin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-brand-navy-dark text-slate-400 border-t border-white/5 relative z-10 pt-16 pb-8">
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="md:col-span-4 space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-brand-blue to-brand-blue-electric flex items-center justify-center">
                <Landmark className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-black tracking-tight text-slate-100">FINKUBY</span>
            </Link>
            <p className="text-xs leading-relaxed text-slate-500">
              Smart Financial Solutions for Modern India. Finkuby is a technology platform that integrates with registered banks and NBFC lenders to deliver seamless credit solutions.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-brand-blue/30 hover:text-brand-blue transition-colors" aria-label="Twitter">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-brand-blue/30 hover:text-brand-blue transition-colors" aria-label="LinkedIn">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-900 border border-white/5 hover:border-brand-blue/30 hover:text-brand-blue transition-colors" aria-label="GitHub">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.464-1.11-1.464-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.831.092-.646.35-1.086.636-1.336-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.579.688.481C19.137 20.162 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest">Solutions</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Personal Loans</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Business Funding</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Home Purchase</a></li>
              <li><a href="#services" className="hover:text-brand-blue transition-colors">Used Car Finance</a></li>
            </ul>
          </div>

          {/* Column 3: Contact details */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest">Get In Touch</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-start gap-2.5">
                <Mail className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <span>support@finkuby.in</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <span>+91 22 6789 4321</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-brand-blue flex-shrink-0" />
                <span className="leading-tight">123, Financial Tower, Bandra Kurla Complex, Mumbai, MH - 400051</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-slate-100 uppercase tracking-widest">Newsletter</h4>
            <p className="text-xs text-slate-500">Subscribe for insights on interest trends and loan management.</p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="email@company.com"
                className="w-full bg-slate-900 border border-white/5 rounded-xl py-2.5 pl-4 pr-10 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-brand-blue"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1.5 p-1 bg-brand-blue hover:bg-brand-blue-royal text-white rounded-lg transition-colors"
              >
                <Send className="w-3 h-3" />
              </button>
            </form>
          </div>

        </div>

        {/* Legal Disclaimers & Copyright */}
        <div className="pt-8 border-t border-white/5 space-y-4 text-[10px] text-slate-600 font-medium">
          <p className="leading-relaxed">
            * Disclaimer: Finkuby (Finkuby Technologies Private Limited) is not an RBI-registered NBFC or bank. We operate as an online loan facilitator matching eligible applicants with registered lending institutions. Interest rates, loan tenures, and processing fees are determined solely by the partner lending institutions based on credit risk evaluation. Pre-approval estimations do not guarantee final credit disbursals.
          </p>
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-slate-500 font-semibold pt-4">
            <span>© {currentYear} Finkuby Technologies Pvt. Ltd. All rights reserved.</span>
            <div className="flex gap-4">
              <a href="#" className="hover:text-slate-400">Privacy Policy</a>
              <a href="#" className="hover:text-slate-400">Terms of Use</a>
              <a href="#" className="hover:text-slate-400">Cookie Settings</a>
              <Link to="/dashboard" className="text-brand-blue-electric hover:underline">Staff Access</Link>
            </div>
          </div>
        </div>

      </div>
    </footer>
  );
};
