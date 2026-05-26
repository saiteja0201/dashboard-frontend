import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calculator as CalcIcon, IndianRupee, Sparkles, CheckCircle } from 'lucide-react';
import { useApp } from '../../store/AppContext';
import type { LoanType } from '../../types';

export const Calculator: React.FC = () => {
  const { addApplication } = useApp();
  
  // Slider states
  const [amount, setAmount] = useState(1500000); // 15 Lakhs
  const [interestRate, setInterestRate] = useState(8.5); // 8.5%
  const [tenureYears, setTenureYears] = useState(5); // 5 Years
  const [loanType, setLoanType] = useState<LoanType>('Personal');
  
  const handleLoanTypeChange = (type: LoanType) => {
    setLoanType(type);
    if (type === 'Personal') {
      setAmount(500000); // 5 Lakhs
      setInterestRate(10.5);
      setTenureYears(5);
    } else if (type === 'Home') {
      setAmount(5000000); // 50 Lakhs
      setInterestRate(8.5);
      setTenureYears(20);
    } else if (type === 'Business') {
      setAmount(2000000); // 20 Lakhs
      setInterestRate(12.0);
      setTenureYears(5);
    }
  };
  
  // Lead application modal state
  const [showApplyModal, setShowApplyModal] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [income, setIncome] = useState('85000');
  const [creditScore, setCreditScore] = useState('750');
  const [employmentType, setEmploymentType] = useState<'Salaried' | 'Self-Employed' | 'Business Owner'>('Salaried');
  const [isSubmitted, setIsSubmitted] = useState(false);

  // EMI Math
  const P = amount;
  const r = (interestRate / 12) / 100;
  const n = tenureYears * 12;
  
  let emi = 0;
  if (r > 0) {
    emi = P * r * (Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  } else {
    emi = P / n;
  }

  const totalAmount = emi * n;
  const totalInterest = totalAmount - P;

  // Pie chart variables
  const interestRatio = totalInterest / totalAmount;
  const principalRatio = P / totalAmount;
  const strokeWidth = 20;
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const interestStrokeDash = circumference * interestRatio;
  const principalStrokeDash = circumference * principalRatio;

  const handleApplySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !email || !phone) return;

    addApplication({
      customerName,
      email,
      phone,
      amount,
      tenureYears,
      loanType,
      creditScore: parseInt(creditScore) || 700,
      monthlyIncome: parseInt(income) || 60000,
      employmentType
    });

    setIsSubmitted(true);
    setTimeout(() => {
      setShowApplyModal(false);
      setIsSubmitted(false);
      setCustomerName('');
      setEmail('');
      setPhone('');
    }, 2000);
  };

  return (
    <section id="calculator" className="relative py-24 bg-brand-navy-dark">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-brand-blue-electric glow-orb opacity-10"></div>
      
      <div className="max-w-[1680px] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-accent-amber/10 border border-brand-accent-amber/25 text-brand-accent-amber text-xs font-bold tracking-wider uppercase">
            <CalcIcon className="w-3.5 h-3.5" />
            <span>Interactive Tool</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Calculate Your <span className="bg-gradient-to-r from-slate-100 via-brand-blue-royal to-brand-blue bg-clip-text text-transparent">Monthly Outlays</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            Drag the sliders to adjust parameters and get instant breakdown of interest rates and total payable amounts.
          </p>
        </div>

        {/* Calculator Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-[1300px] mx-auto">
          
          {/* Sliders Input Panel */}
          <div className="lg:col-span-7 bg-white border border-slate-750 rounded-3xl p-6 sm:p-8 space-y-8">
            <h3 className="text-lg font-bold text-slate-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-blue" />
              Adjust Loan Details
            </h3>

            {/* Loan Type Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest block">Select Loan Product</label>
              <div className="grid grid-cols-3 gap-2">
                {(['Personal', 'Home', 'Business'] as LoanType[]).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => handleLoanTypeChange(type)}
                    className={`py-2 px-3 rounded-xl border text-xs font-semibold transition-all ${
                      loanType === type
                        ? 'border-brand-blue bg-brand-blue/10 text-brand-blue'
                        : 'border-slate-750 bg-slate-900 text-slate-400 hover:border-slate-600'
                    }`}
                  >
                    {type} Loan
                  </button>
                ))}
              </div>
            </div>

            {/* Slider 1: Loan Amount */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-350">Loan Amount</span>
                <span className="text-lg font-extrabold text-slate-100 flex items-center bg-slate-900 px-3 py-1 rounded-xl border border-slate-750">
                  <IndianRupee className="w-3.5 h-3.5 text-brand-blue" />
                  {amount.toLocaleString('en-IN')}
                </span>
              </div>
              <input
                type="range"
                min="50000"
                max="10000000"
                step="50000"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-brand-blue"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>₹50K</span>
                <span>₹50 Lakhs</span>
                <span>₹1 Cr</span>
              </div>
            </div>

            {/* Slider 2: Interest Rate */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-350">Interest Rate (% p.a.)</span>
                <span className="text-lg font-extrabold text-slate-100 bg-slate-900 px-3 py-1 rounded-xl border border-slate-750">
                  {interestRate}%
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="20"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-brand-blue"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>5%</span>
                <span>12.5%</span>
                <span>20%</span>
              </div>
            </div>

            {/* Slider 3: Loan Tenure */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm font-semibold text-slate-350">Loan Tenure</span>
                <span className="text-lg font-extrabold text-slate-100 bg-slate-900 px-3 py-1 rounded-xl border border-slate-750">
                  {tenureYears} {tenureYears === 1 ? 'Year' : 'Years'}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="30"
                step="1"
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full h-1.5 rounded-lg bg-slate-800 appearance-none cursor-pointer accent-brand-blue"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-bold">
                <span>1 Year</span>
                <span>15 Years</span>
                <span>30 Years</span>
              </div>
            </div>

          </div>

          {/* Results Premium Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-brand-blue-royal to-brand-blue-indigo rounded-3xl p-6 sm:p-8 flex flex-col justify-between shadow-premium relative overflow-hidden text-white">
            
            {/* Visual Glass highlights */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-3xl rounded-full"></div>
            
            <div className="space-y-6 relative z-10">
              <h3 className="text-sm font-bold text-white/80 uppercase tracking-widest">{loanType} Loan EMI Payable</h3>
              
              <div className="space-y-1">
                <span className="text-white/60 text-xs block">ESTIMATED INSTALMENT</span>
                <div className="text-4xl sm:text-5xl font-black text-white tracking-tight flex items-baseline gap-1">
                  <span className="text-2xl font-bold text-brand-blue-electric">₹</span>
                  {Math.round(emi).toLocaleString('en-IN')}
                  <span className="text-xs font-semibold text-white/65">/mo</span>
                </div>
              </div>

              {/* Dynamic SVG Donut Chart */}
              <div className="flex items-center gap-6 py-4 border-t border-b border-white/10">
                <svg width="140" height="140" className="rotate-[-90deg]">
                  {/* Background Circle */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke="rgba(255, 255, 255, 0.15)"
                    strokeWidth={strokeWidth}
                  />
                  {/* Principal Circle segment */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke="#00F0FF"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    strokeDashoffset={0}
                  />
                  {/* Interest Circle segment */}
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="transparent"
                    stroke="#F59E0B"
                    strokeWidth={strokeWidth}
                    strokeDasharray={`${interestStrokeDash} ${circumference}`}
                    strokeDashoffset={-principalStrokeDash}
                    strokeLinecap="round"
                  />
                </svg>

                <div className="space-y-3 flex-1 text-xs">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-brand-blue-electric"></div>
                    <div className="flex-1">
                      <span className="text-white/70 block text-[9px] uppercase">Principal Amount</span>
                      <span className="font-bold text-white">₹{amount.toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded bg-[#F59E0B]"></div>
                    <div className="flex-1">
                      <span className="text-white/70 block text-[9px] uppercase">Interest Payable</span>
                      <span className="font-bold text-white">₹{Math.round(totalInterest).toLocaleString('en-IN')}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Summary Stats */}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-white/70 block">TOTAL PAYABLE</span>
                  <span className="font-extrabold text-sm text-white">₹{Math.round(totalAmount).toLocaleString('en-IN')}</span>
                </div>
                <div>
                  <span className="text-white/70 block">REPAYMENT PERIOD</span>
                  <span className="font-extrabold text-sm text-white">{tenureYears * 12} Installments</span>
                </div>
              </div>

            </div>

            {/* Direct CRM Integration Button */}
            <button
              onClick={() => setShowApplyModal(true)}
              className="mt-8 w-full py-4 rounded-2xl bg-white hover:bg-slate-50 text-brand-blue-royal font-bold text-sm tracking-wide shadow-md transition-all duration-300 hover:scale-102 flex items-center justify-center gap-2 relative z-10"
            >
              Apply for this Loan
            </button>

          </div>

        </div>

      </div>

      {/* Slide-over Apply Modal for CRM Integration */}
      <AnimatePresence>
        {showApplyModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-50/80 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg glass-panel border-slate-750 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden"
            >
              {/* Decorative glows */}
              <div className="absolute top-0 right-0 w-36 h-36 bg-brand-blue/15 blur-3xl"></div>

              {isSubmitted ? (
                <div className="flex flex-col items-center justify-center py-10 space-y-4 text-center">
                  <div className="w-16 h-16 rounded-full bg-brand-accent-emerald/10 border border-brand-accent-emerald/20 flex items-center justify-center">
                    <CheckCircle className="w-8 h-8 text-brand-accent-emerald" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100">Application Received!</h3>
                  <p className="text-slate-400 text-sm max-w-xs">
                    Your loan profile has been logged. You can view it in the staff **CRM Dashboard** instantly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} className="space-y-6">
                  
                  {/* Header */}
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-bold text-slate-100">Submit Loan Request</h3>
                      <p className="text-xs text-slate-400 mt-1">
                        Applying for: <span className="text-brand-blue font-semibold">₹{(amount/100000).toFixed(1)}L {loanType} Loan</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowApplyModal(false)}
                      className="text-slate-400 hover:text-brand-blue px-2 py-1 rounded border border-slate-750 hover:border-slate-500 text-xs font-semibold"
                    >
                      Close
                    </button>
                  </div>

                  {/* Form Grid */}
                  <div className="space-y-4">
                    
                    {/* Customer Name */}
                    <div className="grid grid-cols-1 gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Full Name</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Aditya Sharma"
                        className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-blue"
                      />
                    </div>

                    {/* Email and Phone */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid grid-cols-1 gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Email Address</label>
                        <input
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="aditya@example.com"
                          className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="+91 98765 43210"
                          className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                    </div>

                    {/* Monthly Income & Credit Score */}
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid grid-cols-1 gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Monthly Income (₹)</label>
                        <input
                          type="number"
                          required
                          value={income}
                          onChange={(e) => setIncome(e.target.value)}
                          placeholder="85000"
                          className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                      <div className="grid grid-cols-1 gap-1.5">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Credit (CIBIL) Score</label>
                        <input
                          type="number"
                          required
                          min="300"
                          max="900"
                          value={creditScore}
                          onChange={(e) => setCreditScore(e.target.value)}
                          placeholder="750"
                          className="w-full bg-slate-900 border border-slate-750 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-blue"
                        />
                      </div>
                    </div>

                    {/* Employment Type */}
                    <div className="grid grid-cols-1 gap-1.5">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Employment Status</label>
                      <div className="grid grid-cols-3 gap-2">
                        {(['Salaried', 'Self-Employed', 'Business Owner'] as const).map((type) => (
                          <button
                            key={type}
                            type="button"
                            onClick={() => setEmploymentType(type)}
                            className={`py-2 px-1 text-center rounded-xl border text-[11px] font-semibold transition-all ${
                              employmentType === type
                                ? 'border-brand-blue bg-brand-blue/10 text-brand-blue'
                                : 'border-slate-750 bg-slate-900 text-slate-400 hover:border-slate-600'
                            }`}
                          >
                            {type}
                          </button>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Submit button */}
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl bg-brand-blue hover:bg-brand-blue-royal text-white font-bold text-sm tracking-wide shadow-glow-blue transition-colors flex items-center justify-center gap-1.5"
                  >
                    Confirm & Send to Pipeline
                  </button>

                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
