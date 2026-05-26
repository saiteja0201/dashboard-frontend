import React from 'react';
import { motion } from 'framer-motion';
import { User, Home, Briefcase, Car, Building2, CreditCard, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import type { LoanType } from '../../types';

interface ServiceItem {
  type: LoanType;
  title: string;
  icon: React.ComponentType<any>;
  description: string;
  interestRate: string;
  maxAmount: string;
  features: string[];
  color: string;
}

export const Services: React.FC = () => {
  const services: ServiceItem[] = [
    {
      type: 'Personal',
      title: 'Personal Loan',
      icon: User,
      description: 'Quick funds for medical emergencies, travel, weddings, or debt consolidation.',
      interestRate: 'from 10.5% p.a.',
      maxAmount: 'Up to ₹40 Lakhs',
      features: ['No end-use restriction', 'Instant pre-approval', 'Minimal documentation'],
      color: 'from-blue-500/20 to-brand-blue/10 border-brand-blue/30',
    },
    {
      type: 'Home',
      title: 'Home Loan',
      icon: Home,
      description: 'Finance your dream home with low rates and flexible repayment options.',
      interestRate: 'from 8.4% p.a.',
      maxAmount: 'Up to ₹10 Crores',
      features: ['Balance transfer facility', 'Zero prepayment charges', 'Long tenure up to 30 years'],
      color: 'from-emerald-500/20 to-brand-accent-emerald/10 border-brand-accent-emerald/30',
    },
    {
      type: 'Business',
      title: 'Business Loan',
      icon: Briefcase,
      description: 'Expand your company operations, manage inventory, or invest in new equipment.',
      interestRate: 'from 11.2% p.a.',
      maxAmount: 'Up to ₹75 Lakhs',
      features: ['Collateral-free funding', 'Flexible repayment structures', 'Fast disbursal in 48 hours'],
      color: 'from-purple-500/20 to-brand-blue-indigo/10 border-brand-blue-indigo/30',
    },
    {
      type: 'Used Car',
      title: 'Used Car Loan',
      icon: Car,
      description: 'Get behind the wheel of your favorite pre-owned vehicle hassle-free.',
      interestRate: 'from 9.5% p.a.',
      maxAmount: 'Up to 90% Valuation',
      features: ['Instant valuation service', 'Repayment tenure up to 7 years', 'Quick transfer support'],
      color: 'from-amber-500/20 to-brand-accent-amber/10 border-brand-accent-amber/30',
    },
    {
      type: 'Against Property',
      title: 'Loan Against Property',
      icon: Building2,
      description: 'Unlock the hidden equity in your residential or commercial property.',
      interestRate: 'from 9.0% p.a.',
      maxAmount: 'Up to ₹15 Crores',
      features: ['High-value loan amounts', 'Repay while using property', 'Simple eligibility criteria'],
      color: 'from-cyan-500/20 to-brand-blue-electric/10 border-brand-blue-electric/30',
    },
    {
      type: 'Credit Card',
      title: 'Premium Credit Cards',
      icon: CreditCard,
      description: 'Elevate your lifestyle with cards that reward every transaction.',
      interestRate: 'Pre-approved deals',
      maxAmount: 'Up to ₹15 Lakhs Limit',
      features: ['Airport lounge access', 'Fuel surcharge waivers', '10x rewards on spending'],
      color: 'from-rose-500/20 to-brand-accent-rose/10 border-brand-accent-rose/30',
    },
  ];

  return (
    <section id="services" className="relative py-24 bg-brand-navy-dark">
      {/* Background glow lines */}
      <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent"></div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue-electric text-xs font-bold tracking-wider uppercase">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Our Offerings</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Flexible Credit Solutions <br />
            For <span className="bg-gradient-to-r from-slate-100 via-brand-blue-royal to-brand-blue bg-clip-text text-transparent">Every Need</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Choose from a wide variety of financial products designed to give you maximum leverage with minimum hassle.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-panel rounded-3xl p-8 hover:shadow-premium relative overflow-hidden group border-white/5 hover:border-brand-blue-electric/30 transition-all duration-300`}
              >
                {/* Accent Background Gradient Glow */}
                <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${service.color} blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-300`}></div>

                {/* Top: Icon & Value Indicators */}
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-brand-navy-lighter border border-white/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="w-7 h-7 text-brand-blue-electric" />
                  </div>
                  <div className="text-right">
                    <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider">Interest Rate</span>
                    <span className="text-sm font-extrabold text-brand-accent-emerald flex items-center gap-1 mt-0.5 justify-end">
                      <Zap className="w-3.5 h-3.5 fill-current" />
                      {service.interestRate}
                    </span>
                  </div>
                </div>

                {/* Core Title & description */}
                <h3 className="text-xl font-bold mb-3 text-slate-100 group-hover:text-brand-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Info Pills */}
                <div className="mb-6 pt-4 border-t border-white/5 space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-slate-500 font-medium">MAX LIMIT</span>
                    <span className="font-bold text-slate-200">{service.maxAmount}</span>
                  </div>
                </div>

                {/* Feature Bulletpoints */}
                <ul className="space-y-2 mb-8">
                  {service.features.map((feature, fIdx) => (
                    <li key={fIdx} className="flex items-center gap-2 text-xs text-slate-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand-blue-electric"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Learn More Button */}
                <a
                  href="#calculator"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-blue-electric group-hover:text-brand-blue transition-colors"
                >
                  Apply & Check Eligibility
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1.5 transition-transform" />
                </a>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
