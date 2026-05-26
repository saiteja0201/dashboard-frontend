import React from 'react';
import { ArrowUpRight, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const CTA: React.FC = () => {
  return (
    <section className="relative py-20 bg-brand-navy-dark overflow-hidden">
      {/* Background orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] rounded-full bg-brand-blue/15 glow-orb"></div>

      <div className="max-w-[1300px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div 
          className="relative rounded-[32px] p-8 sm:p-12 md:p-16 overflow-hidden border border-white/10 shadow-premium text-center space-y-8"
          style={{
            background: 'linear-gradient(135deg, rgba(22, 27, 43, 0.9) 0%, rgba(11, 15, 25, 0.9) 100%)',
          }}
        >
          {/* Top badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-brand-blue-electric text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5 text-brand-blue-electric" />
            <span>Apply in under 2 minutes • 100% Secure</span>
          </div>

          {/* Heading */}
          <div className="space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight text-white">
              Empower Your Financial <br />
              Future <span className="bg-gradient-to-r from-brand-blue-electric via-brand-blue to-brand-blue-indigo bg-clip-text text-transparent">With Finkuby</span>
            </h2>
            <p className="text-blue-100/80 text-sm sm:text-base leading-relaxed">
              Don’t let paperwork hold your dreams back. Get matched with top Indian lenders offering optimized interest rates, and secure disbursals in record time.
            </p>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#calculator"
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-blue-electric hover:from-brand-blue-indigo hover:to-brand-blue-electric text-white font-bold text-sm tracking-wide shadow-glow-blue transition-all duration-300 hover:scale-102 hover:shadow-[0_0_30px_rgba(0,240,255,0.45)] flex items-center justify-center gap-1.5"
            >
              Get Started Now
              <ArrowUpRight className="w-4 h-4 text-white" />
            </a>
            
            <Link
              to="/dashboard"
              className="w-full sm:w-auto px-8 py-4 rounded-xl glass-panel-interactive border-white/5 text-slate-350 hover:text-brand-blue font-bold text-sm flex items-center justify-center gap-2"
            >
              <UserCheck className="w-4 h-4 text-brand-blue" />
              CRM Staff Dashboard
            </Link>
          </div>

          {/* Verification pillars */}
          <div className="pt-8 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-4 text-[11px] text-blue-200 font-bold uppercase tracking-wider">
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-accent-emerald" />
              <span>RBI Regulated</span>
            </div>
            <div className="flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-blue-electric" />
              <span>256-bit Encryption</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 col-span-2 sm:col-span-1">
              <ShieldCheck className="w-4 h-4 text-brand-blue-indigo" />
              <span>No Hidden Charges</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
