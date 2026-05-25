import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PARTNER_BANKS } from '../../constants/mockData';

export const Banks: React.FC = () => {
  // Double the list for infinite scrolling loop
  const scrollingBanks = [...PARTNER_BANKS, ...PARTNER_BANKS];

  // Map logos to original banking logos (using verified working Commons/Wikipedia SVG paths)
  const getLogoImg = (logo: string) => {
    switch (logo) {
      case 'SBI': return 'https://upload.wikimedia.org/wikipedia/commons/c/cc/SBI-logo.svg';
      case 'HDFC': return 'https://upload.wikimedia.org/wikipedia/commons/2/28/HDFC_Bank_Logo.svg';
      case 'ICICI': return 'https://upload.wikimedia.org/wikipedia/commons/1/12/ICICI_Bank_Logo.svg';
      case 'AXIS': return 'https://upload.wikimedia.org/wikipedia/commons/1/1a/Axis_Bank_logo.svg';
      case 'KOTAK': return 'https://upload.wikimedia.org/wikipedia/en/3/3b/Kotak_Mahindra_Bank_logo.svg';
      case 'PNB': return 'https://upload.wikimedia.org/wikipedia/commons/b/b2/Punjab_National_Bank_new_logo.svg';
      default: return '';
    }
  };

  return (
    <section id="partners" className="relative py-20 bg-brand-navy overflow-hidden">
      {/* Background glow lines */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-slate-750 to-transparent"></div>
      
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-12">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-100">
            Our Associated <span className="bg-gradient-to-r from-brand-blue to-brand-blue-royal bg-clip-text text-transparent">Banking Partners</span>
          </h2>
          <p className="text-slate-400 text-xs sm:text-sm mt-2">
            Finkuby integrates directly with India’s leading financial institutions to secure the lowest rates.
          </p>
        </div>
      </div>

      {/* Marquee Carousel Wrapper */}
      <div className="relative w-full flex items-center overflow-hidden py-4 bg-brand-navy-light/45 border-t border-b border-slate-750">
        
        {/* Soft edge masking gradients */}
        <div className="absolute top-0 bottom-0 left-0 w-24 bg-gradient-to-r from-brand-navy to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-24 bg-gradient-to-l from-brand-navy to-transparent z-10 pointer-events-none"></div>

        {/* The Marquee Row */}
        <div className="flex gap-6 animate-scroll-infinite min-w-max whitespace-nowrap">
          {scrollingBanks.map((bank, index) => (
            <div
              key={`${bank.id}-${index}`}
              className="w-76 bg-white border border-slate-750 rounded-2xl p-4 flex items-center justify-between hover:border-brand-blue/30 hover:shadow-lg transition-all group cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0 flex-1">
                {/* Real Bank Logo */}
                <div className="w-10 h-10 rounded-xl flex items-center justify-center overflow-hidden bg-white shrink-0 p-1 border border-slate-750">
                  <img src={getLogoImg(bank.logo)} alt={bank.name} className="w-full h-full object-contain" />
                </div>
                
                <div className="text-left min-w-0 flex-1">
                  <h4 className="text-xs sm:text-sm font-bold text-slate-100 group-hover:text-brand-blue transition-colors truncate" title={bank.name}>
                    {bank.name}
                  </h4>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">Rate</span>
                    <span className="text-[11px] text-brand-accent-emerald font-extrabold">{bank.minInterestRate}% p.a.</span>
                  </div>
                </div>
              </div>

              {/* Approval indicator */}
              <div className="text-right shrink-0 ml-3">
                <span className="text-[9px] text-slate-400 font-bold block uppercase tracking-wider">Approval</span>
                <span className="text-xs font-black text-slate-200 flex items-center gap-0.5 mt-1 justify-end whitespace-nowrap">
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-accent-emerald" />
                  {bank.approvalRate}%
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
