import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Users, 
  Activity, 
  Coins, 
  ShieldCheck, 
  ArrowUpRight, 
  ArrowDownRight,
  Landmark,
  Clock,
  Zap,
  Sliders
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import type { LoanType } from '../../types';

export const Overview: React.FC = () => {
  const { applications, activities } = useApp();
  const [selectedCibilSegment, setSelectedCibilSegment] = useState<'all' | 'excellent' | 'good' | 'fair' | 'poor'>('all');

  // Metrics Calculation
  const totalApplications = applications.length;
  const disbursedLoans = applications.filter(app => app.status === 'Disbursed');
  const totalDisbursedAmt = disbursedLoans.reduce((sum, app) => sum + app.amount, 0);
  const pendingReview = applications.filter(app => app.status === 'Applied' || app.status === 'Under Review').length;
  const avgCreditScore = totalApplications > 0 
    ? Math.round(applications.reduce((sum, app) => sum + app.creditScore, 0) / totalApplications) 
    : 750;

  // Credit Score Tiers Segmentation
  const cibilSegments = {
    excellent: applications.filter(app => app.creditScore >= 750),
    good: applications.filter(app => app.creditScore >= 700 && app.creditScore < 750),
    fair: applications.filter(app => app.creditScore >= 650 && app.creditScore < 700),
    poor: applications.filter(app => app.creditScore < 650),
  };

  const currentSegmentData = {
    all: {
      name: 'All Portfolios',
      avg: avgCreditScore,
      count: totalApplications,
      amount: applications.reduce((sum, app) => sum + app.amount, 0),
      color: 'text-brand-blue-electric',
      strokeColor: 'url(#cyan-indigo-grad)',
      range: '300-900',
      desc: 'Average across all active applications'
    },
    excellent: {
      name: 'Excellent Tiers',
      avg: cibilSegments.excellent.length > 0 
        ? Math.round(cibilSegments.excellent.reduce((sum, app) => sum + app.creditScore, 0) / cibilSegments.excellent.length) 
        : 785,
      count: cibilSegments.excellent.length,
      amount: cibilSegments.excellent.reduce((sum, app) => sum + app.amount, 0),
      color: 'text-brand-accent-emerald',
      strokeColor: '#10B981',
      range: '750+',
      desc: 'High creditworthiness, prime rates'
    },
    good: {
      name: 'Good Tiers',
      avg: cibilSegments.good.length > 0 
        ? Math.round(cibilSegments.good.reduce((sum, app) => sum + app.creditScore, 0) / cibilSegments.good.length) 
        : 720,
      count: cibilSegments.good.length,
      amount: cibilSegments.good.reduce((sum, app) => sum + app.amount, 0),
      color: 'text-brand-blue-electric',
      strokeColor: '#00F0FF',
      range: '700-749',
      desc: 'Moderate credit risk, standard offers'
    },
    fair: {
      name: 'Fair Tiers',
      avg: cibilSegments.fair.length > 0 
        ? Math.round(cibilSegments.fair.reduce((sum, app) => sum + app.creditScore, 0) / cibilSegments.fair.length) 
        : 670,
      count: cibilSegments.fair.length,
      amount: cibilSegments.fair.reduce((sum, app) => sum + app.amount, 0),
      color: 'text-brand-accent-amber',
      strokeColor: '#F59E0B',
      range: '650-699',
      desc: 'Higher yield, strict documentation'
    },
    poor: {
      name: 'Poor/Subprime',
      avg: cibilSegments.poor.length > 0 
        ? Math.round(cibilSegments.poor.reduce((sum, app) => sum + app.creditScore, 0) / cibilSegments.poor.length) 
        : 580,
      count: cibilSegments.poor.length,
      amount: cibilSegments.poor.reduce((sum, app) => sum + app.amount, 0),
      color: 'text-brand-accent-rose',
      strokeColor: '#F43F5E',
      range: '<650',
      desc: 'Subprime tier, elevated rejection risk'
    }
  };

  const activeSegment = currentSegmentData[selectedCibilSegment];

  // Radial Gauge Calculations
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  // CIBIL Score goes from 300 to 900 (span of 600)
  const scorePercent = Math.max(0, Math.min(100, ((activeSegment.avg - 300) / 600) * 100));
  const strokeDashoffset = circumference - (scorePercent / 100) * circumference;

  // Portfolio type distribution
  const typeCounts = applications.reduce((acc, app) => {
    acc[app.loanType] = (acc[app.loanType] || 0) + 1;
    return acc;
  }, {} as Record<LoanType, number>);

  const types = Object.keys(typeCounts) as LoanType[];
  const typeValues = Object.values(typeCounts);
  const totalTypeCount = typeValues.reduce((sum, val) => sum + val, 0);

  // Lead velocity chart calculations
  const dateCounts = applications.reduce((acc, app) => {
    acc[app.appliedDate] = (acc[app.appliedDate] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const sortedDates = Object.keys(dateCounts).sort().slice(-6);
  const dateValues = sortedDates.map(d => dateCounts[d]);
  const maxVal = dateValues.length > 0 ? Math.max(...dateValues, 1) : 5;

  // KPI configurations
  const kpis = [
    {
      title: 'Disbursed Capital',
      value: `₹${(totalDisbursedAmt / 10000000).toFixed(2)} Cr`,
      change: '+14.2% MoM',
      isPositive: true,
      icon: Coins,
      theme: 'cyan',
      glow: 'neon-glow-cyan border-brand-blue-electric/20',
      iconStyle: 'text-brand-blue-electric bg-brand-blue-electric/10'
    },
    {
      title: 'Active Accounts',
      value: totalApplications.toString(),
      change: '+12 new today',
      isPositive: true,
      icon: Users,
      theme: 'emerald',
      glow: 'neon-glow-emerald border-brand-accent-emerald/20',
      iconStyle: 'text-brand-accent-emerald bg-brand-accent-emerald/10'
    },
    {
      title: 'In Desk Review',
      value: pendingReview.toString(),
      change: 'TAT 9.8 Mins',
      isPositive: true,
      icon: Clock,
      theme: 'amber',
      glow: 'neon-glow-amber border-brand-accent-amber/20',
      iconStyle: 'text-brand-accent-amber bg-brand-accent-amber/10'
    },
    {
      title: 'Composite CIBIL',
      value: avgCreditScore.toString(),
      change: 'Prime Index',
      isPositive: true,
      icon: ShieldCheck,
      theme: 'indigo',
      glow: 'neon-glow-indigo border-brand-blue-indigo/20',
      iconStyle: 'text-brand-blue-indigo bg-brand-blue-indigo/10'
    }
  ];

  const colors = ['#3B82F6', '#10B981', '#6366F1', '#F59E0B', '#00F0FF', '#F43F5E'];

  return (
    <div className="space-y-10 animate-fade-in pb-12">
      
      {/* Top Banner and Quick Status */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-white/5 pb-6">
        <div>
          <div className="flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-blue opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-blue"></span>
            </span>
            <span className="text-[10px] font-black uppercase text-brand-blue tracking-widest">System Control Console</span>
          </div>
          <h2 className="text-3xl font-black text-slate-100 tracking-tight mt-1">Command Overview</h2>
          <p className="text-slate-400 text-xs mt-1">Real-time portfolio metrics, AI scoring matchmaking, and active logs feed.</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Security Protocol</span>
            <span className="text-xs text-brand-accent-emerald font-semibold">Active AES-256</span>
          </div>
          <div className="h-10 w-[1px] bg-slate-750 hidden sm:block"></div>
          <div className="bg-slate-900 border border-slate-750 px-4 py-2 rounded-2xl flex items-center gap-2">
            <Sliders className="w-4 h-4 text-brand-blue" />
            <span className="text-xs font-bold text-slate-300">Sync: Realtime</span>
          </div>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, idx) => {
          const Icon = kpi.icon;
          return (
            <motion.div
              key={kpi.title}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className={`glass-panel-interactive border rounded-3xl p-6 relative overflow-hidden group ${kpi.glow}`}
            >
              {/* Card Accent Glow Strip */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
              
              <div className="flex justify-between items-start">
                <div className="space-y-2">
                  <span className="text-slate-400 text-[10px] font-black uppercase tracking-widest block">{kpi.title}</span>
                  <span className="text-3xl font-black text-slate-100 tracking-tight block">{kpi.value}</span>
                </div>
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center border border-slate-750 ${kpi.iconStyle} group-hover:scale-110 transition-transform`}>
                  <Icon className="w-5.5 h-5.5" />
                </div>
              </div>
              <div className="flex items-center gap-1.5 mt-5 text-[10px] font-bold">
                {kpi.isPositive ? (
                  <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-brand-accent-emerald/10 text-brand-accent-emerald">
                    <ArrowUpRight className="w-3 h-3" />
                    <span>{kpi.change}</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-brand-accent-rose/10 text-brand-accent-rose">
                    <ArrowDownRight className="w-3 h-3" />
                    <span>{kpi.change}</span>
                  </div>
                )}
                <span className="text-slate-500">vs. trailing week</span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Main Interactive Row: Credit Health & Lead Velocities */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
        
        {/* Interactive Credit health / CIBIL Dial */}
        <div className="xl:col-span-5 glass-panel border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          {/* Neon background sweep */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-brand-blue-electric/5 blur-3xl -z-10"></div>
                   <div className="space-y-1">
            <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-brand-blue" />
              CIBIL Credit Matrix
            </h3>
            <p className="text-slate-400 text-xs">Interactive analysis of portfolio credit score groupings.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around gap-6 my-6">
            {/* SVG Circular Dial */}
            <div className="relative flex items-center justify-center">
              <svg width="170" height="170" className="-rotate-90">
                <defs>
                  <linearGradient id="cyan-indigo-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0EA5E9" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                  <filter id="glow-filter">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge>
                      <feMergeNode in="coloredBlur"/>
                      <feMergeNode in="SourceGraphic"/>
                    </feMerge>
                  </filter>
                </defs>
                {/* Background Ring */}
                <circle
                  cx="85"
                  cy="85"
                  r={radius}
                  fill="none"
                  stroke="#F1F5F9"
                  strokeWidth="12"
                />
                {/* Foreground Score Ring */}
                <motion.circle
                  cx="85"
                  cy="85"
                  r={radius}
                  fill="none"
                  stroke={activeSegment.strokeColor}
                  strokeWidth="12"
                  strokeDasharray={circumference}
                  initial={{ strokeDashoffset: circumference }}
                  animate={{ strokeDashoffset }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  strokeLinecap="round"
                  filter="url(#glow-filter)"
                />
              </svg>
              {/* Inner score label */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSegment.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    className="space-y-0.5"
                  >
                    <span className={`text-3xl font-black tracking-tighter ${activeSegment.color}`}>
                      {activeSegment.avg}
                    </span>
                    <span className="block text-[8px] text-slate-500 font-bold uppercase tracking-wider">Avg CIBIL</span>
                    <span className="block text-[10px] text-slate-300 font-extrabold px-2 py-0.5 bg-slate-900 rounded-md border border-slate-750 mt-1">
                      {activeSegment.range}
                    </span>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* List of segment triggers */}
            <div className="flex flex-col gap-2 w-full sm:w-auto">
              {(['all', 'excellent', 'good', 'fair', 'poor'] as const).map((seg) => {
                const isSelected = selectedCibilSegment === seg;
                const segInfo = currentSegmentData[seg];
                
                return (
                  <button
                    key={seg}
                    onClick={() => setSelectedCibilSegment(seg)}
                    className={`flex items-center justify-between gap-4 px-3 py-2 rounded-xl text-left transition-all border ${
                      isSelected 
                        ? 'bg-slate-900 border-slate-750 shadow-md scale-102' 
                        : 'border-transparent hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                       <div className={`w-2.5 h-2.5 rounded-full ${
                        seg === 'all' ? 'bg-gradient-to-tr from-brand-blue-electric to-brand-blue-indigo' :
                        seg === 'excellent' ? 'bg-brand-accent-emerald' :
                        seg === 'good' ? 'bg-brand-blue-electric' :
                        seg === 'fair' ? 'bg-brand-accent-amber' : 'bg-brand-accent-rose'
                      }`} />
                      <div>
                        <span className="text-[11px] font-bold text-slate-100 block -mb-0.5">{segInfo.name}</span>
                        <span className="text-[9px] text-slate-500 font-medium">{segInfo.count} accounts</span>
                      </div>
                    </div>
                    <ChevronRightIcon className={`w-3.5 h-3.5 text-slate-500 transition-transform ${isSelected ? 'translate-x-0.5 text-brand-blue' : ''}`} />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Segment details explanation */}
          <div className="border-t border-slate-750 pt-4 flex items-center justify-between text-xs mt-2">
            <div>
              <span className="text-slate-500 font-bold text-[9px] uppercase tracking-wider block">Target Pool Volume</span>
              <span className="font-extrabold text-slate-100 text-sm">₹{(activeSegment.amount / 100000).toLocaleString('en-IN')} Lakhs</span>
            </div>
            <div className="text-right">
              <span className="text-slate-500 font-bold text-[9px] uppercase tracking-wider block">Risk Rating</span>
              <span className={`font-extrabold ${activeSegment.color}`}>{activeSegment.desc}</span>
            </div>
          </div>

        </div>

        {/* Lead Velocity and intake chart */}
        <div className="xl:col-span-7 glass-panel border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-brand-blue/5 blur-3xl -z-10"></div>
          
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-brand-blue" />
                Intake Velocity
              </h3>
              <p className="text-slate-400 text-xs">Total lead counts processed daily by Finkuby CRM.</p>
            </div>
            <div className="flex gap-1.5 p-1 bg-slate-900 border border-slate-750 rounded-xl text-[10px] font-bold">
              <span className="px-2.5 py-1 rounded-lg bg-brand-blue/10 text-brand-blue">Daily</span>
              <span className="px-2.5 py-1 text-slate-500 hover:text-brand-blue cursor-pointer transition-colors">Weekly</span>
            </div>
          </div>

          <div className="relative h-60 flex items-end justify-between px-2 pt-6 border-b border-white/5">
            {/* Coordinate Grid Overlay */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-20 z-0">
              <div className="w-full border-t border-white/10"></div>
              <div className="w-full border-t border-white/10"></div>
              <div className="w-full border-t border-white/10"></div>
              <div className="w-full border-t border-white/10"></div>
            </div>

            {sortedDates.map((date, idx) => {
              const val = dateCounts[date] || 0;
              const hPct = `${(val / maxVal) * 80}%`;
              return (
                <div key={date} className="flex flex-col items-center gap-3 w-1/6 group cursor-pointer z-10">
                  {/* Tooltip on hover */}
                  <div className="opacity-0 group-hover:opacity-100 bg-slate-100 border border-slate-750 text-slate-950 text-[9px] font-black px-2 py-1 rounded-lg transition-opacity duration-200 -translate-y-1.5 shadow-xl flex items-center gap-1">
                    <Zap className="w-3 h-3 text-brand-blue-electric" />
                    <span>{val} Lead{val > 1 ? 's' : ''}</span>
                  </div>
                  
                  {/* Bar shape with neon capsule head */}
                  <div className="w-10 relative flex flex-col justify-end h-full">
                    <motion.div 
                      initial={{ height: 0 }}
                      animate={{ height: hPct }}
                      transition={{ duration: 0.8, delay: idx * 0.08, ease: 'easeOut' }}
                      className="w-full rounded-t-xl bg-gradient-to-t from-brand-blue/15 via-brand-blue/40 to-brand-blue-electric relative overflow-hidden"
                    >
                      {/* Highlight reflection */}
                      <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent w-1/2"></div>
                      {/* Neon top cap */}
                      <div className="absolute top-0 left-0 right-0 h-1 bg-white shadow-[0_0_10px_rgba(255,255,255,1)]"></div>
                    </motion.div>
                  </div>
                  
                  {/* Date label */}
                  <span className="text-[10px] text-slate-500 font-bold tracking-wider uppercase mb-1">
                    {date.split('-').slice(1).join('/')}
                  </span>
                </div>
              );
            })}

            {sortedDates.length === 0 && (
              <div className="absolute inset-0 flex items-center justify-center text-slate-500 text-xs">
                No application data logged yet.
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Bottom Grid: Portfolio Shares & Audit Trail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Portfolio Pie/Donut Chart */}
        <div className="lg:col-span-5 glass-panel border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue-indigo/5 blur-3xl -z-10"></div>
          
          <div className="space-y-1 mb-6">
            <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
              <Landmark className="w-5 h-5 text-brand-blue-indigo" />
              Lending Spread
            </h3>
            <p className="text-slate-400 text-xs">Loan product allocations in active credit queues.</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-around py-4 gap-6">
            {/* SVG Donut */}
            <div className="relative">
              <svg width="150" height="150" className="-rotate-90">
                <circle
                  cx="75"
                  cy="75"
                  r="52"
                  fill="transparent"
                  stroke="#F1F5F9"
                  strokeWidth="14"
                />
                {types.map((type, idx) => {
                  const val = typeCounts[type];
                  const ratio = val / totalTypeCount;
                  const circ = 2 * Math.PI * 52;
                  const strokeDash = circ * ratio;
                  
                  let offset = 0;
                  for (let i = 0; i < idx; i++) {
                    offset += (typeCounts[types[i]] / totalTypeCount) * circ;
                  }

                  return (
                    <circle
                      key={type}
                      cx="75"
                      cy="75"
                      r="52"
                      fill="transparent"
                      stroke={colors[idx % colors.length]}
                      strokeWidth="14"
                      strokeDasharray={`${strokeDash} ${circ}`}
                      strokeDashoffset={-offset}
                      strokeLinecap="round"
                      className="transition-all duration-300 hover:stroke-[18px]"
                      style={{ transformOrigin: 'center' }}
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-black text-slate-100">{totalTypeCount}</span>
                <span className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">Leads</span>
              </div>
            </div>

            {/* Legend */}
            <div className="space-y-2 text-[10px] w-full sm:w-auto">
              {types.map((type, idx) => {
                const count = typeCounts[type];
                const pct = ((count / totalTypeCount) * 100).toFixed(0);
                return (
                  <div key={type} className="flex items-center justify-between sm:justify-start gap-4 font-bold border-b border-white/3 py-1 last:border-0">
                    <div className="flex items-center gap-2">
                      <div className="w-2.5 h-2.5 rounded-md" style={{ backgroundColor: colors[idx % colors.length] }}></div>
                      <span className="text-slate-400">{type}:</span>
                    </div>
                    <span className="text-slate-100 font-black">{count} ({pct}%)</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Audit Trail List */}
        <div className="lg:col-span-7 glass-panel border-white/5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-brand-accent-emerald/5 blur-3xl -z-10"></div>
          
          <div className="flex justify-between items-center mb-6">
            <div className="space-y-1">
              <h3 className="text-base font-black text-slate-100 flex items-center gap-2">
                <Activity className="w-5 h-5 text-brand-accent-emerald" />
                Live Audit Logs
              </h3>
              <p className="text-slate-400 text-xs">Real-time ledger events and administrative actions.</p>
            </div>
            <div className="px-2 py-0.5 rounded bg-brand-accent-emerald/10 border border-brand-accent-emerald/20 text-[9px] text-brand-accent-emerald font-black uppercase tracking-wider">
              Live Feed
            </div>
          </div>

          <div className="space-y-3.5 flex-1 max-h-[220px] overflow-y-auto pr-1">
            {activities.slice(0, 5).map((log, idx) => {
              let statusColor = 'bg-brand-blue/10 border-brand-blue/20 text-brand-blue';
              if (log.status === 'success') statusColor = 'bg-brand-accent-emerald/10 border-brand-accent-emerald/20 text-brand-accent-emerald';
              if (log.status === 'warning') statusColor = 'bg-brand-accent-amber/10 border-brand-accent-amber/20 text-brand-accent-amber';
              if (log.status === 'error') statusColor = 'bg-brand-accent-rose/10 border-brand-accent-rose/20 text-brand-accent-rose';

              return (
                <motion.div 
                  key={log.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="flex items-center justify-between p-3 bg-slate-900 border border-slate-750 rounded-2xl transition-all text-xs gap-4 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    {/* Status Pill Badge */}
                    <span className={`px-2 py-0.5 rounded-lg border font-black text-[8px] uppercase tracking-wider shrink-0 ${statusColor}`}>
                      {log.status === 'info' ? 'Log' : log.status}
                    </span>
                    
                    <div className="truncate">
                      <span className="font-extrabold text-slate-100 group-hover:text-brand-blue transition-colors">{log.customerName}</span>
                      <span className="text-slate-400 ml-2 font-medium">{log.action}</span>
                    </div>
                  </div>

                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider shrink-0">{log.timestamp}</span>
                </motion.div>
              );
            })}
          </div>

        </div>

      </div>

    </div>
  );
};

// Quick helper component for chevron inside triggers
const ChevronRightIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
  </svg>
);
