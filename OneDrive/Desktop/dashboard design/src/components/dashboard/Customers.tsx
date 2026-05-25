import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Trash2, 
  Mail, 
  Phone, 
  Calendar, 
  Landmark,
  Download,
  AlertTriangle,
  UserCheck
} from 'lucide-react';
import { useApp } from '../../store/AppContext';
import type { ApplicationStatus } from '../../types';

export const Customers: React.FC = () => {
  const { applications, deleteApplication, updateApplicationStatus } = useApp();
  
  // Search & Filters state
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');

  // Available filters for dropdowns
  const loanTypes = ['All', 'Personal', 'Home', 'Business', 'Used Car', 'Against Property', 'Credit Card'];
  const statusTypes = ['All', 'Applied', 'Under Review', 'Bank Matched', 'Approved', 'Disbursed', 'Rejected'];

  // Filter logic
  const filteredApps = applications.filter((app) => {
    const matchesSearch = 
      app.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      app.id.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesType = selectedType === 'All' || app.loanType === selectedType;
    const matchesStatus = selectedStatus === 'All' || app.status === selectedStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  // Export helper (simple CSV download)
  const handleExport = () => {
    const headers = 'ID,Name,Email,Phone,Amount,Type,Status,CIBIL,Income,Date\n';
    const rows = filteredApps.map(app => 
      `"${app.id}","${app.customerName}","${app.email}","${app.phone}",${app.amount},"${app.loanType}","${app.status}",${app.creditScore},${app.monthlyIncome},"${app.appliedDate}"`
    ).join('\n');
    
    const blob = new Blob([headers + rows], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('href', url);
    a.setAttribute('download', `finkuby_leads_${new Date().toISOString().split('T')[0]}.csv`);
    a.click();
  };

  const getStatusBadge = (status: ApplicationStatus) => {
    switch (status) {
      case 'Applied': return 'bg-brand-blue/10 border-brand-blue-electric/25 text-brand-blue-electric neon-border-cyan';
      case 'Under Review': return 'bg-brand-accent-amber/10 border-brand-accent-amber/25 text-brand-accent-amber neon-border-amber';
      case 'Bank Matched': return 'bg-brand-blue-indigo/10 border-brand-blue-indigo/25 text-brand-blue-indigo neon-border-indigo';
      case 'Approved': return 'bg-brand-accent-emerald/10 border-brand-accent-emerald/25 text-brand-accent-emerald neon-border-emerald';
      case 'Disbursed': return 'bg-brand-blue/10 border-brand-blue/25 text-brand-blue';
      case 'Rejected': return 'bg-brand-accent-rose/10 border-brand-accent-rose/25 text-brand-accent-rose neon-border-rose';
      default: return 'bg-slate-800/40 border-slate-700/20 text-slate-400';
    }
  };

  // CIBIL Range bar calculation
  const getCibilPercentage = (score: number) => {
    // Range 300 to 900 = 600 points
    return Math.max(0, Math.min(100, ((score - 300) / 600) * 100));
  };

  const getCibilBarColor = (score: number) => {
    if (score >= 750) return 'bg-brand-accent-emerald shadow-[0_0_8px_rgba(16,185,129,0.5)]';
    if (score >= 700) return 'bg-brand-blue-electric shadow-[0_0_8px_rgba(0,240,255,0.5)]';
    if (score >= 650) return 'bg-brand-accent-amber shadow-[0_0_8px_rgba(245,158,11,0.5)]';
    return 'bg-brand-accent-rose shadow-[0_0_8px_rgba(244,63,94,0.5)]';
  };

  const avatarGradients = [
    'from-brand-blue to-brand-blue-electric',
    'from-brand-blue-indigo to-brand-blue',
    'from-brand-blue-indigo to-brand-accent-emerald',
    'from-brand-blue-electric to-brand-accent-emerald',
  ];

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Header & Export Action */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-100 tracking-tight">Customer Database</h2>
          <p className="text-slate-400 text-xs mt-1">Audit customer records, contact points, and credit assessments.</p>
        </div>
        <button
          onClick={handleExport}
          className="px-5 py-2.5 bg-slate-900 border border-slate-750 hover:border-brand-blue/30 rounded-2xl text-xs font-black text-slate-300 hover:text-brand-blue transition-all flex items-center gap-2 hover:shadow-[0_0_15px_rgba(59,130,246,0.05)]"
        >
          <Download className="w-4 h-4 text-brand-blue" />
          Export Data Matrix ({filteredApps.length})
        </button>
      </div>

      {/* Interactive Search Filters Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 bg-white border border-slate-750 rounded-3xl p-5 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-blue/2 blur-3xl -z-10"></div>
        
        {/* Input search */}
        <div className="lg:col-span-6 relative">
          <Search className="absolute left-4 top-3.5 w-4.5 h-4.5 text-slate-500" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search by ID, name, email matrix..."
            className="w-full bg-slate-900 border border-slate-750 rounded-2xl py-3 pl-11 pr-4 text-xs text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-blue transition-colors"
          />
        </div>

        {/* Dropdown 1: Loan Types */}
        <div className="lg:col-span-3 flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="w-full bg-slate-900 border border-slate-750 rounded-2xl py-3 px-4 text-xs text-slate-350 focus:outline-none focus:border-brand-blue transition-colors"
          >
            {loanTypes.map(t => (
              <option key={t} value={t}>{t === 'All' ? 'All Loans' : `${t} Loans`}</option>
            ))}
          </select>
        </div>

        {/* Dropdown 2: Statuses */}
        <div className="lg:col-span-3 flex items-center gap-3">
          <Filter className="w-4 h-4 text-slate-500 shrink-0" />
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="w-full bg-slate-900 border border-slate-750 rounded-2xl py-3 px-4 text-xs text-slate-350 focus:outline-none focus:border-brand-blue transition-colors"
          >
            {statusTypes.map(s => (
              <option key={s} value={s}>{s === 'All' ? 'All Statuses' : s}</option>
            ))}
          </select>
        </div>

      </div>

      {/* Expanded Table Grid */}
      <div className="glass-panel border-slate-750 rounded-3xl overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[900px]">
            <thead>
              <tr className="border-b border-slate-750 text-[9px] text-slate-500 font-black uppercase tracking-widest bg-slate-900/30">
                <th className="py-5 px-6">Customer Coordinate</th>
                <th className="py-5 px-5">Financial Details</th>
                <th className="py-5 px-5">CIBIL Risk Health</th>
                <th className="py-5 px-5">Milestone Timeline</th>
                <th className="py-5 px-6 text-center">Operation Control</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-750 text-xs text-slate-300">
              {filteredApps.map((app, idx) => {
                const grad = avatarGradients[idx % avatarGradients.length];
                
                return (
                  <tr key={app.id} className="hover:bg-slate-900 transition-colors duration-200">
                    
                    {/* Customer Info */}
                    <td className="py-4.5 px-6">
                      <div className="flex items-center gap-3.5">
                        <div className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${grad} flex items-center justify-center font-black text-white text-xs shadow-md shrink-0`}>
                          {app.customerName.split(' ').map(n => n[0]).join('')}
                        </div>
                        <div className="min-w-0">
                          <span className="font-extrabold text-slate-100 block text-sm leading-tight">{app.customerName}</span>
                          <div className="flex flex-col gap-0.5 mt-1 text-[10px] text-slate-500 font-bold">
                            <span className="flex items-center gap-1.5 truncate">
                              <Mail className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                              {app.email}
                            </span>
                            <span className="flex items-center gap-1.5">
                              <Phone className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                              {app.phone}
                            </span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Financial details */}
                    <td className="py-4.5 px-5">
                      <span className="font-black text-slate-100 block text-sm">₹{app.amount.toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-slate-400 font-semibold block mt-0.5">{app.loanType} Loan • {app.tenureYears} Yrs</span>
                      {app.bankMatched && (
                        <span className="inline-flex items-center gap-1 text-[9px] text-brand-blue font-black bg-brand-blue/5 border border-brand-blue/15 px-1.5 py-0.5 rounded-md mt-1.5">
                          <Landmark className="w-3 h-3 text-brand-blue shrink-0" />
                          {app.bankMatched}
                        </span>
                      )}
                    </td>

                    {/* CIBIL Score Risk Health */}
                    <td className="py-4.5 px-5 min-w-[180px]">
                      <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 mb-1.5">
                        <span>CIBIL Score: <strong className="text-slate-100 font-extrabold">{app.creditScore}</strong></span>
                        <span className={app.creditScore >= 750 ? 'text-brand-accent-emerald' : app.creditScore >= 700 ? 'text-brand-blue' : 'text-brand-accent-amber'}>
                          {app.creditScore >= 750 ? 'Prime A+' : app.creditScore >= 700 ? 'Prime B' : 'Subprime'}
                        </span>
                      </div>
                      {/* Custom indicator bar */}
                      <div className="w-full bg-slate-900 border border-slate-750 h-2 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${getCibilBarColor(app.creditScore)}`} 
                          style={{ width: `${getCibilPercentage(app.creditScore)}%` }}
                        />
                      </div>
                    </td>

                    {/* Status Badge */}
                    <td className="py-4.5 px-5">
                      <span className={`px-3 py-1 rounded-full border text-[9px] font-black uppercase tracking-wider inline-block ${getStatusBadge(app.status)}`}>
                        {app.status}
                      </span>
                      <div className="flex items-center gap-1.5 text-[9px] text-slate-500 font-bold uppercase tracking-wider mt-2">
                        <Calendar className="w-3 h-3 shrink-0" />
                        {app.appliedDate}
                      </div>
                    </td>

                    {/* Action Panel */}
                    <td className="py-4.5 px-6 text-center">
                      <div className="flex justify-center items-center gap-2">
                        {app.status === 'Applied' && (
                          <button
                            onClick={() => updateApplicationStatus(app.id, 'Under Review')}
                            className="px-3 py-1.5 bg-slate-900 hover:bg-brand-blue border border-slate-750 hover:border-brand-blue text-[10px] font-black text-slate-300 hover:text-white rounded-xl transition-all flex items-center gap-1"
                          >
                            <UserCheck className="w-3 h-3" />
                            Review
                          </button>
                        )}
                        
                        <button
                          onClick={() => deleteApplication(app.id)}
                          className="p-2 rounded-xl border border-slate-750 hover:border-brand-accent-rose/20 text-slate-500 hover:text-brand-accent-rose hover:bg-brand-accent-rose/5 transition-colors shrink-0"
                          title="Purge record"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>

                  </tr>
                );
              })}

              {filteredApps.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-16 text-center text-slate-500 font-black uppercase tracking-widest text-xs">
                    <AlertTriangle className="w-7 h-7 mx-auto mb-2 text-slate-600" />
                    No customer profiles logged
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
