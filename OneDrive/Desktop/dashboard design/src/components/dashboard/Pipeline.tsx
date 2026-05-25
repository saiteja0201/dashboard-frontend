import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Landmark, 
  Ban, 
  ChevronRight,
  Sparkles,
  Zap,
  CheckCircle,
  HelpCircle,
  Cpu
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import type { LoanApplication, ApplicationStatus } from '../../types';
import { PARTNER_BANKS } from '../../constants/mockData';

export const Pipeline: React.FC = () => {
  const { applications, updateApplicationStatus } = useApp();
  
  // Selection states for manual bank matching
  const [matchingAppId, setMatchingAppId] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanStep, setScanStep] = useState(0);

  // Pipeline Columns
  const columns: { status: ApplicationStatus; color: string; bg: string; borderGlow: string }[] = [
    { status: 'Applied', color: 'text-brand-blue-electric', bg: 'bg-brand-blue-electric/5', borderGlow: 'hover:border-brand-blue-electric/30 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)]' },
    { status: 'Under Review', color: 'text-brand-accent-amber', bg: 'bg-brand-accent-amber/5', borderGlow: 'hover:border-brand-accent-amber/30 hover:shadow-[0_0_15px_rgba(245,158,11,0.08)]' },
    { status: 'Bank Matched', color: 'text-brand-blue-indigo', bg: 'bg-brand-blue-indigo/5', borderGlow: 'hover:border-brand-blue-indigo/30 hover:shadow-[0_0_15px_rgba(99,102,241,0.08)]' },
    { status: 'Approved', color: 'text-brand-accent-emerald', bg: 'bg-brand-accent-emerald/5', borderGlow: 'hover:border-brand-accent-emerald/30 hover:shadow-[0_0_15px_rgba(16,185,129,0.08)]' },
    { status: 'Disbursed', color: 'text-brand-blue', bg: 'bg-brand-blue/5', borderGlow: 'hover:border-brand-blue/30 hover:shadow-[0_0_15px_rgba(37,99,235,0.08)]' }
  ];

  // AI Scanner Steps simulation
  useEffect(() => {
    let interval: any;
    if (isScanning) {
      setScanStep(0);
      interval = setInterval(() => {
        setScanStep((prev) => {
          if (prev >= 3) {
            clearInterval(interval);
            setTimeout(() => {
              setIsScanning(false);
            }, 500);
            return prev;
          }
          return prev + 1;
        });
      }, 500);
    }
    return () => clearInterval(interval);
  }, [isScanning]);

  const handleAdvance = (app: LoanApplication) => {
    if (app.status === 'Applied') {
      updateApplicationStatus(app.id, 'Under Review');
    } else if (app.status === 'Under Review') {
      setMatchingAppId(app.id);
      setIsScanning(true);
    } else if (app.status === 'Bank Matched') {
      updateApplicationStatus(app.id, 'Approved');
    } else if (app.status === 'Approved') {
      updateApplicationStatus(app.id, 'Disbursed');
    }
  };

  const handleSelectBank = (appId: string, bankName: string) => {
    updateApplicationStatus(appId, 'Bank Matched', bankName);
    setMatchingAppId(null);
  };

  const handleReject = (appId: string) => {
    updateApplicationStatus(appId, 'Rejected');
  };

  const getCreditScoreColor = (score: number) => {
    if (score >= 750) return 'text-brand-accent-emerald bg-brand-accent-emerald/10 border-brand-accent-emerald/20';
    if (score >= 700) return 'text-brand-blue-electric bg-brand-blue-electric/10 border-brand-blue-electric/20';
    if (score >= 650) return 'text-brand-accent-amber bg-brand-accent-amber/10 border-brand-accent-amber/20';
    return 'text-brand-accent-rose bg-brand-accent-rose/10 border-brand-accent-rose/20';
  };


  // Mock bank affinity matching calculations
  const getBankMatchAffinity = (score: number, bankId: string) => {
    const seed = parseInt(bankId) || 1;
    // Calculate a realistic percentage match based on score
    const base = score >= 750 ? 94 : score >= 700 ? 86 : 74;
    const offset = (seed * 7) % 7;
    return Math.min(99, base + offset);
  };

  const scanLogs = [
    'Initializing AI Credit assessment engine...',
    'Scrutinizing CIBIL historical payment profile...',
    'Querying bank lending rules & risk profiles...',
    'Matching debt-to-income and interest spreads...',
  ];

  // Filter out Rejected loans so they don't clutter the active pipeline
  const activeApps = applications.filter(app => app.status !== 'Rejected');

  return (
    <div className="space-y-8 animate-fade-in relative">
      
      {/* Header */}
      <div>
        <h2 className="text-3xl font-black text-slate-100 tracking-tight">Lead Pipeline</h2>
        <p className="text-slate-400 text-xs mt-1">Manage active credit folders and progress folders through the matchmaking timeline.</p>
      </div>

      {/* Board Columns Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 items-start">
        {columns.map((col) => {
          const colApps = activeApps.filter(app => app.status === col.status);
          
          return (
            <div 
              key={col.status}
              className={`rounded-3xl border border-slate-750 pb-6 flex flex-col max-h-[80vh] glass-panel-interactive transition-all duration-300 ${col.bg}`}
            >
              {/* Column Header */}
              <div className="p-4 border-b border-slate-750 flex items-center justify-between bg-slate-900/30 rounded-t-3xl">
                <span className={`text-[10px] font-black uppercase tracking-widest ${col.color}`}>
                  {col.status}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black text-slate-400 bg-slate-900 border border-slate-750">
                  {colApps.length}
                </span>
              </div>

              {/* Card Queue */}
              <div className="flex-1 overflow-y-auto p-3.5 space-y-4 min-h-[220px] scrollbar-thin">
                <AnimatePresence>
                  {colApps.map((app, idx) => (
                    <motion.div
                      key={app.id}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.3, delay: idx * 0.05 }}
                      className={`bg-white border border-slate-750 rounded-2xl p-4 shadow-md space-y-3.5 relative transition-all duration-300 group ${col.borderGlow}`}
                    >
                      {/* Top Row: Client Name and CIBIL */}
                      <div className="flex justify-between items-start gap-2">
                        <div className="min-w-0">
                          <h4 className="text-xs font-black text-slate-100 truncate group-hover:text-brand-blue transition-colors">{app.customerName}</h4>
                          <span className="text-[9px] text-slate-500 font-mono tracking-tight block mt-0.5">{app.id}</span>
                        </div>
                        <span className={`px-2 py-0.5 rounded-md border text-[9px] font-black shrink-0 ${getCreditScoreColor(app.creditScore)}`}>
                          CIBIL {app.creditScore}
                        </span>
                      </div>

                      {/* Financial details */}
                      <div className="bg-slate-900 border border-slate-750 rounded-xl p-2.5 flex justify-between items-center text-[10px]">
                        <div>
                          <span className="text-slate-500 font-bold block uppercase text-[8px] tracking-wider">Loan Specs</span>
                          <span className="text-slate-350 font-bold">{app.loanType}</span>
                        </div>
                        <div className="text-right">
                          <span className="text-slate-500 font-bold block uppercase text-[8px] tracking-wider">Capital</span>
                          <span className="text-brand-blue font-black">₹{(app.amount / 100000).toFixed(1)} Lakh</span>
                        </div>
                      </div>

                      {/* Bank match info */}
                      {app.bankMatched && (
                        <div className="flex items-center gap-2 px-3 py-2 bg-brand-blue-indigo/5 border border-brand-blue-indigo/20 rounded-xl text-[10px] text-slate-300">
                          <Landmark className="w-3.5 h-3.5 text-brand-blue-indigo shrink-0" />
                          <span className="truncate font-bold">{app.bankMatched}</span>
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="pt-3 border-t border-slate-750 flex gap-2 justify-between items-center">
                        <button
                          onClick={() => handleReject(app.id)}
                          className="p-2 rounded-xl border border-slate-750 hover:border-brand-accent-rose/20 text-slate-500 hover:text-brand-accent-rose hover:bg-brand-accent-rose/5 transition-colors shrink-0"
                          title="Reject/Archive application"
                        >
                          <Ban className="w-3.5 h-3.5" />
                        </button>

                        {app.status !== 'Disbursed' && (
                          <button
                            onClick={() => handleAdvance(app)}
                            className="flex-1 py-2 rounded-xl bg-slate-900 hover:bg-brand-blue border border-slate-750 hover:border-brand-blue text-[10px] font-black text-slate-300 hover:text-white transition-all flex items-center justify-center gap-1 hover:shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                          >
                            <span>
                              {app.status === 'Applied' ? 'Assess' : app.status === 'Under Review' ? 'Run AI Matcher' : app.status === 'Bank Matched' ? 'Issue Approval' : 'Disburse Capital'}
                            </span>
                            <ChevronRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {colApps.length === 0 && (
                  <div className="text-center py-10 text-slate-500 text-[10px] font-black uppercase tracking-wider">
                    Queue Cleared
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Slide-over bank match modal */}
      <AnimatePresence>
        {matchingAppId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-panel border-slate-750 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Colored ambient orb */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/15 blur-3xl -z-10"></div>
              
              {isScanning ? (
                /* Scanning Screen Animation */
                <div className="py-10 flex flex-col items-center justify-center space-y-8 relative min-h-[360px]">
                  {/* Sweep scanline animation */}
                  <div className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-brand-blue to-transparent opacity-80 animate-radar-sweep pointer-events-none"></div>
                  
                  <div className="w-20 h-20 rounded-full border-2 border-brand-blue/20 flex items-center justify-center relative">
                    {/* Pulsing indicator ring */}
                    <div className="absolute inset-0 rounded-full border border-brand-blue indicator-pulse"></div>
                    <Cpu className="w-8 h-8 text-brand-blue animate-pulse" />
                  </div>
                  
                  <div className="text-center space-y-2">
                    <h3 className="text-lg font-black text-slate-100 tracking-tight flex items-center justify-center gap-2">
                      <Sparkles className="w-5 h-5 text-brand-blue" />
                      AI Matchmaker Active
                    </h3>
                    <p className="text-xs text-slate-400">Performing eligibility scoring against corporate risk rules.</p>
                  </div>

                  {/* Loading logs tracker */}
                  <div className="w-full max-w-sm bg-slate-900 border border-slate-750 rounded-2xl p-4 space-y-2 font-mono text-[9px] text-slate-400">
                    {scanLogs.map((log, idx) => {
                      const isDone = idx < scanStep;
                      const isActive = idx === scanStep;
                      return (
                        <div key={idx} className="flex items-center justify-between">
                          <span className={`${isActive ? 'text-brand-blue font-bold' : isDone ? 'text-slate-500' : 'text-slate-600'}`}>
                            {isActive ? '> ' : ''}
                            {log}
                          </span>
                          {isDone ? (
                            <CheckCircle className="w-3.5 h-3.5 text-brand-accent-emerald" />
                          ) : isActive ? (
                            <div className="w-3 h-3 rounded-full border-2 border-brand-blue border-t-transparent animate-spin"></div>
                          ) : (
                            <HelpCircle className="w-3.5 h-3.5 text-slate-700" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Bank List Offer Screen */
                <div className="space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <Zap className="w-4 h-4 text-brand-blue" />
                        <span className="text-[10px] font-black text-brand-blue uppercase tracking-wider">Scoring Complete</span>
                      </div>
                      <h3 className="text-xl font-black text-slate-100 tracking-tight mt-1">Matched Banking Offers</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Select a matched banking partner to submit application <span className="font-mono text-slate-350">{matchingAppId}</span>.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-3 max-h-[380px] overflow-y-auto pr-1">
                    {(() => {
                      const currentApp = applications.find(a => a.id === matchingAppId);
                      const score = currentApp?.creditScore || 750;
                      
                      return PARTNER_BANKS.map((bank) => {
                        const affinity = getBankMatchAffinity(score, bank.id);
                        
                        return (
                          <button
                            key={bank.id}
                            onClick={() => handleSelectBank(matchingAppId, bank.name)}
                            className="flex items-center justify-between p-4 bg-slate-900 border border-slate-750 hover:border-brand-blue/30 rounded-2xl text-left hover:bg-slate-800 transition-all group"
                          >
                            <div className="flex items-center gap-3.5">
                              <div className="w-10 h-10 rounded-xl bg-white border border-slate-750 flex items-center justify-center font-black text-[10px] text-slate-200">
                                {bank.logo}
                              </div>
                              <div>
                                <h4 className="text-xs font-black text-slate-100 group-hover:text-brand-blue transition-colors">{bank.name}</h4>
                                <span className="text-[10px] text-slate-500 font-semibold block mt-0.5">Interest from <span className="text-slate-100 font-extrabold">{bank.minInterestRate}%</span> p.a.</span>
                              </div>
                            </div>
                            
                            <div className="text-right flex items-center gap-4">
                              <div>
                                <span className="text-[9px] text-slate-500 font-bold block uppercase tracking-wider">Affinity</span>
                                <span className={`text-[11px] font-black ${
                                  affinity >= 90 ? 'text-brand-accent-emerald' : 
                                  affinity >= 80 ? 'text-brand-blue' : 'text-brand-accent-amber'
                                }`}>
                                  {affinity}% Match
                                </span>
                              </div>
                              <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-brand-blue group-hover:translate-x-0.5 transition-all" />
                            </div>
                          </button>
                        );
                      })
                    })()}
                  </div>

                  <button
                    onClick={() => setMatchingAppId(null)}
                    className="w-full py-3 rounded-2xl border border-slate-750 text-xs font-bold text-slate-400 hover:text-brand-blue hover:bg-slate-800 transition-colors"
                  >
                    Close Matchmaker
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
};
