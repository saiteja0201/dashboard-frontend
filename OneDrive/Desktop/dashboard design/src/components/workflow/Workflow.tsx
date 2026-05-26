import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, FileCheck, CheckCircle2, RefreshCw, Landmark, ArrowRight, Zap } from 'lucide-react';

interface StepItem {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ComponentType<any>;
  glowColor: string;
}

export const Workflow: React.FC = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps: StepItem[] = [
    {
      id: 'step-1',
      num: '01',
      title: 'Submit Application',
      subtitle: 'Takes less than 2 minutes',
      description: 'Fill in basic details and income specifications. No paperwork, just a simple digital form.',
      icon: Send,
      glowColor: 'bg-brand-blue/30 shadow-glow-blue'
    },
    {
      id: 'step-2',
      num: '02',
      title: 'Profile Evaluation',
      subtitle: 'Instant credit scan',
      description: 'Our advanced AI engines verify parameters, credit score, and match risk metrics in real-time.',
      icon: FileCheck,
      glowColor: 'bg-brand-blue-indigo/30 shadow-[0_0_20px_rgba(99,102,241,0.5)]'
    },
    {
      id: 'step-3',
      num: '03',
      title: 'Quick Approval',
      subtitle: 'Soft approval in seconds',
      description: 'Get immediate confirmation of approved limits and eligible rates from lending partners.',
      icon: CheckCircle2,
      glowColor: 'bg-brand-accent-emerald/30 shadow-[0_0_20px_rgba(16,185,129,0.5)]'
    },
    {
      id: 'step-4',
      num: '04',
      title: 'Bank Matching',
      subtitle: 'Compare & Select offer',
      description: 'Choose the best offer from 25+ matched RBI-registered banks (SBI, HDFC, ICICI, etc.).',
      icon: Landmark,
      glowColor: 'bg-brand-blue-electric/30 shadow-glow-electric'
    },
    {
      id: 'step-5',
      num: '05',
      title: 'Loan Disbursal',
      subtitle: 'Direct credit in 4 hours',
      description: 'Once digitally signed via e-NACH, funds are directly credited to your registered bank account.',
      icon: Zap,
      glowColor: 'bg-brand-accent-rose/30 shadow-[0_0_20px_rgba(244,63,94,0.5)]'
    }
  ];

  return (
    <section id="workflow" className="relative py-24 bg-brand-navy">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] rounded-full bg-brand-blue-indigo/5 glow-orb"></div>

      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-blue-indigo/10 border border-brand-blue-indigo/25 text-brand-blue-indigo text-xs font-bold tracking-wider uppercase">
            <RefreshCw className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '3s' }} />
            <span>Workflow Model</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            How Finkuby <span className="bg-gradient-to-r from-brand-blue-electric via-brand-blue to-brand-blue-indigo bg-clip-text text-transparent">Accelerates</span> Capital
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Five simple, automated milestones from submitting your request to money arriving in your bank.
          </p>
        </div>

        {/* Desktop Pipeline Visual */}
        <div className="hidden lg:block relative mb-16">
          {/* Connector Line */}
          <div className="absolute top-[48px] left-[6%] right-[6%] h-[2px] bg-slate-800 -z-10">
            {/* Animated progress overlay */}
            <motion.div 
              className="h-full bg-gradient-to-r from-brand-blue via-brand-blue-electric to-brand-accent-emerald"
              initial={{ width: '0%' }}
              whileInView={{ width: `${(activeStep / (steps.length - 1)) * 100}%` }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: 'easeInOut' }}
            />
          </div>

          {/* Steps Horizontal Row */}
          <div className="grid grid-cols-5 gap-4">
            {steps.map((step, idx) => {
              const StepIcon = step.icon;
              const isActive = idx <= activeStep;
              const isSelected = idx === activeStep;

              return (
                <div 
                  key={step.id} 
                  className="flex flex-col items-center text-center cursor-pointer group"
                  onClick={() => setActiveStep(idx)}
                >
                  {/* Circle Indicator */}
                  <motion.div
                    className={`w-24 h-24 rounded-3xl flex items-center justify-center border transition-all duration-300 relative z-10 ${
                      isSelected 
                        ? 'border-brand-blue-electric bg-white shadow-glow-electric scale-105 z-20' 
                        : isActive 
                        ? 'border-brand-blue bg-white' 
                        : 'border-slate-800 bg-white group-hover:border-slate-600'
                    }`}
                  >
                    <StepIcon className={`w-8 h-8 transition-colors ${
                      isSelected ? 'text-brand-blue-electric' : isActive ? 'text-brand-blue' : 'text-slate-600 group-hover:text-slate-400'
                    }`} />
                  </motion.div>

                  {/* Num & Title */}
                  <div className="mt-6 space-y-1 px-2">
                    <span className={`text-[10px] font-black tracking-widest uppercase block ${
                      isSelected ? 'text-brand-blue' : 'text-slate-500'
                    }`}>
                      Stage {step.num}
                    </span>
                    <h3 className={`text-base font-bold transition-colors ${
                      isSelected ? 'text-slate-100 font-extrabold' : 'text-slate-400'
                    }`}>
                      {step.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 font-semibold">{step.subtitle}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Step Detail Panel (Desktop only) */}
        <div className="hidden lg:block max-w-5xl mx-auto">
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="glass-panel rounded-3xl p-8 flex items-center justify-between border-white/5 relative overflow-hidden"
          >
            {/* Corner glowing badge */}
            <div className={`absolute top-0 right-0 w-40 h-40 ${steps[activeStep].glowColor} blur-[50px] opacity-20`}></div>
            
            <div className="space-y-4 max-w-xl">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/5 border border-white/10 text-xs font-bold text-slate-350">
                Active Step {steps[activeStep].num}
              </span>
              <h4 className="text-2xl font-bold text-slate-100">{steps[activeStep].title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{steps[activeStep].description}</p>
            </div>
            
            <div className="flex flex-col items-center justify-center p-6 border-l border-white/5 min-w-[200px]">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-2">Automation rating</span>
              <span className="text-3xl font-black bg-gradient-to-r from-brand-blue-electric to-brand-accent-emerald bg-clip-text text-transparent">
                {activeStep === 0 ? '100% Digital' : activeStep === 1 ? 'Under 10s' : activeStep === 2 ? 'Pre-Approved' : activeStep === 3 ? 'AI Matched' : '4-Hour Disbursal'}
              </span>
              <button 
                onClick={() => setActiveStep((prev) => (prev + 1) % steps.length)}
                className="mt-6 px-4 py-2 bg-slate-900 border border-slate-800 hover:border-brand-blue/30 rounded-xl text-xs font-bold flex items-center gap-1 text-slate-300 hover:text-brand-blue transition-all"
              >
                Next Step
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>

        {/* Mobile Vertical Timeline */}
        <div className="lg:hidden space-y-6 max-w-md mx-auto">
          {steps.map((step, idx) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel rounded-2xl p-6 flex gap-4 border-white/5"
              >
                <div className="flex-shrink-0">
                  <div className="w-12 h-12 rounded-xl bg-brand-navy-light border border-white/10 flex items-center justify-center">
                    <StepIcon className="w-5 h-5 text-brand-blue-electric" />
                  </div>
                  <span className="block text-center text-xs font-black text-slate-500 mt-2">#{step.num}</span>
                </div>
                <div className="space-y-1.5">
                  <h3 className="text-base font-bold text-slate-100">{step.title}</h3>
                  <p className="text-[10px] font-bold text-brand-blue-electric uppercase tracking-wider">{step.subtitle}</p>
                  <p className="text-slate-400 text-xs leading-relaxed">{step.description}</p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
