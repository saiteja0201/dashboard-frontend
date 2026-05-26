import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Sparkles, ArrowUpRight, TrendingUp, CheckCircle, Smartphone } from 'lucide-react';
import { GENERAL_STATS } from '../../constants/mockData';

export const Hero: React.FC = () => {
  // Stats for the landing page
  const stats = [
    { label: 'Happy Customers', value: GENERAL_STATS.totalCustomers, icon: CheckCircle, color: 'text-brand-accent-emerald' },
    { label: 'Approval Rate', value: GENERAL_STATS.approvalRate, icon: TrendingUp, color: 'text-brand-blue-electric' },
    { label: 'Total Loans', value: GENERAL_STATS.loansDisbursed, icon: Shield, color: 'text-brand-blue-indigo' },
  ];

  return (
    <section id="home" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-brand-navy bg-grid-overlay">
      {/* Background Glow Orbs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-brand-blue glow-orb"></div>
      <div className="absolute top-1/3 right-1/10 w-[500px] h-[500px] rounded-full bg-brand-blue-indigo glow-orb opacity-10"></div>
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] rounded-full bg-brand-blue-electric glow-orb opacity-5"></div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Heading and copy */}
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            
            {/* Tagline Badge */}
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border-white/10 text-brand-blue-electric text-xs font-semibold tracking-wide"
            >
              <Sparkles className="w-3.5 h-3.5 animate-pulse" />
              <span>Smart Credit Solutions for Modern India</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight"
            >
              Fueling India's Growth <br />
              With <span className="bg-gradient-to-r from-brand-blue-electric via-brand-blue to-brand-blue-indigo bg-clip-text text-transparent">Instant & Smarter</span> Loans
            </motion.h1>

            {/* Subtext */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-slate-400 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Finkuby connects businesses and individuals with top-tier banking partners instantly. Zero collateral hurdles, automated profiles, and disbursals in hours, not weeks.
            </motion.p>

            {/* Hero CTAs */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <a
                href="#calculator"
                className="w-full sm:w-auto text-center px-8 py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-blue-electric hover:from-brand-blue-indigo hover:to-brand-blue-electric text-white text-base font-bold shadow-glow-blue transition-all duration-300 hover:scale-102 hover:shadow-[0_0_30px_rgba(0,240,255,0.45)] flex items-center justify-center gap-2"
              >
                Apply Instantly
                <ArrowUpRight className="w-4 h-4 text-white" />
              </a>
              <a
                href="#workflow"
                className="w-full sm:w-auto text-center px-8 py-4 rounded-xl glass-panel-interactive border-white/10 hover:border-brand-blue-electric/30 hover:text-brand-blue text-base font-bold flex items-center justify-center gap-2"
              >
                How It Works
              </a>
            </motion.div>

            {/* Trust Badges */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="pt-6 border-t border-white/5 flex flex-wrap justify-center lg:justify-start items-center gap-6 text-slate-500 text-xs font-semibold"
            >
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-brand-accent-emerald" />
                <span>RBI Regulated Partners</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Smartphone className="w-4 h-4 text-brand-blue-electric" />
                <span>100% Paperless Process</span>
              </div>
            </motion.div>

          </div>

          {/* Right Column: Interactive Fintech Graphic Mockups */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            
            {/* Visual Back Orbs */}
            <div className="absolute w-72 h-72 rounded-full bg-brand-blue-electric/10 blur-3xl -z-10"></div>
            
            <div className="relative w-full max-w-[400px] h-[400px] flex items-center justify-center">
              
              {/* Card 1: Floating Credit Card mockup (Electric-glass) */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8, rotate: -15, y: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: 1, 
                  rotate: -8, 
                  y: [-10, -25, -10],
                }}
                transition={{ 
                  opacity: { duration: 0.8, delay: 0.2 },
                  scale: { duration: 0.8, delay: 0.2 },
                  rotate: { duration: 0.8, delay: 0.2 },
                  y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.8
                  }
                }}
                whileHover={{ rotate: -2, translateY: -30, transition: { duration: 0.3 } }}
                className="absolute z-20 w-72 h-44 rounded-2xl glass-panel border-white/15 hover:border-brand-blue-electric/40 hover:shadow-[0_0_30px_rgba(0,240,255,0.25)] p-6 flex flex-col justify-between shadow-premium cursor-pointer transition-colors"
                style={{
                  background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.95) 0%, rgba(30, 41, 59, 0.85) 100%)',
                }}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-[10px] text-slate-700 font-bold uppercase tracking-widest">Premium Credit Card</p>
                    <h3 className="text-lg font-bold tracking-wide mt-1 text-slate-800">FINKUBY</h3>
                  </div>
                  <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-blue-electric to-brand-blue flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                </div>

                <div>
                  <p className="text-slate-700 text-xs tracking-widest font-mono">••••  ••••  ••••  8826</p>
                  <div className="flex justify-between items-end mt-4">
                    <div>
                      <p className="text-[8px] text-slate-700 font-semibold uppercase">Card Holder</p>
                      <p className="text-xs font-semibold text-slate-800">ADITYA SHARMA</p>
                    </div>
                    <div className="w-7 h-5 rounded bg-amber-400/10 border border-amber-400/25 flex items-center justify-center">
                      <span className="text-[7px] text-amber-400 font-bold font-mono">CHIP</span>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Card 2: Loan Approval Status Mockup */}
              <motion.div
                initial={{ opacity: 0, x: 50, y: 80 }}
                animate={{ 
                  opacity: 1, 
                  x: 20, 
                  y: [50, 65, 50] 
                }}
                transition={{ 
                  opacity: { duration: 0.8, delay: 0.4 },
                  x: { duration: 0.8, delay: 0.4 },
                  y: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 1.2
                  }
                }}
                className="absolute z-30 w-64 h-40 rounded-2xl bg-white border border-brand-accent-emerald/20 hover:border-brand-accent-emerald/45 hover:shadow-[0_0_30px_rgba(16,185,129,0.15)] p-5 shadow-2xl flex flex-col justify-between transition-colors"
              >
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-brand-accent-emerald/10 flex items-center justify-center">
                      <CheckCircle className="w-3.5 h-3.5 text-brand-accent-emerald" />
                    </div>
                    <span className="text-xs font-semibold text-slate-300">Loan Status</span>
                  </div>
                  <span className="px-2 py-0.5 text-[9px] font-bold text-brand-accent-emerald bg-brand-accent-emerald/10 rounded-full">APPROVED</span>
                </div>

                <div className="space-y-1">
                  <p className="text-[9px] text-slate-500 font-bold uppercase">Assigned Lender</p>
                  <p className="text-sm font-bold text-slate-100 flex items-center gap-1.5">
                    SBI Financial
                    <span className="text-[10px] text-brand-blue-electric font-semibold">(8.4% p.a.)</span>
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-750 flex justify-between items-center text-xs">
                  <div>
                    <span className="text-slate-500 text-[9px] block">LOAN AMOUNT</span>
                    <span className="font-bold text-slate-100">₹15,00,000</span>
                  </div>
                  <div className="text-right">
                    <span className="text-slate-500 text-[9px] block">DISBURSAL</span>
                    <span className="font-bold text-brand-accent-emerald">Within 4 Hrs</span>
                  </div>
                </div>
              </motion.div>

              {/* Card 3: Backing Stats Ring or small bubble */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [-40, -55, -40],
                }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.6 },
                  scale: { duration: 0.8, delay: 0.6 },
                  y: {
                    duration: 7,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: 1.5
                  }
                }}
                className="absolute z-10 -top-10 -right-6 w-32 h-32 rounded-3xl bg-white border border-slate-750 hover:border-brand-blue-indigo/40 hover:shadow-[0_0_30px_rgba(99,102,241,0.15)] p-4 flex flex-col justify-between shadow-lg transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-blue-electric/15 flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-brand-blue-electric" />
                </div>
                <div>
                  <span className="text-slate-500 text-[9px] font-bold block uppercase tracking-wider">Fast Matching</span>
                  <span className="text-lg font-black text-slate-100">25+ Banks</span>
                </div>
              </motion.div>

            </div>

          </div>

        </div>

        {/* Floating stats banner along the bottom */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-[1300px] mx-auto">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 + idx * 0.1 }}
                className="glass-panel rounded-2xl p-6 flex items-center gap-4 border-slate-750 hover:border-brand-blue/20 transition-all cursor-pointer group"
              >
                <div className={`w-12 h-12 rounded-xl bg-slate-900 flex items-center justify-center border border-slate-750 group-hover:border-brand-blue/30 group-hover:scale-105 transition-all`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <div>
                  <span className="block text-2xl font-black text-slate-100 tracking-tight">{stat.value}</span>
                  <span className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mt-0.5">{stat.label}</span>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
