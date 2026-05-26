import type { LoanApplication, PartnerBank, ActivityLog, SystemNotification } from '../types';

export const PARTNER_BANKS: PartnerBank[] = [
  { id: '1', name: 'State Bank of India', logo: 'SBI', minInterestRate: 8.4, maxTenureYears: 30, approvalRate: 92 },
  { id: '2', name: 'HDFC Bank', logo: 'HDFC', minInterestRate: 8.5, maxTenureYears: 25, approvalRate: 94 },
  { id: '3', name: 'ICICI Bank', logo: 'ICICI', minInterestRate: 8.6, maxTenureYears: 25, approvalRate: 91 },
  { id: '4', name: 'Axis Bank', logo: 'AXIS', minInterestRate: 8.7, maxTenureYears: 30, approvalRate: 89 },
  { id: '5', name: 'Kotak Mahindra', logo: 'KOTAK', minInterestRate: 8.55, maxTenureYears: 25, approvalRate: 93 },
  { id: '6', name: 'Punjab National Bank', logo: 'PNB', minInterestRate: 8.8, maxTenureYears: 20, approvalRate: 85 },
];

export const INITIAL_APPLICATIONS: LoanApplication[] = [
  {
    id: 'LNK-2026-9081',
    customerName: 'Aditya Sharma',
    email: 'aditya.sharma@gmail.com',
    phone: '+91 98765 43210',
    amount: 1500000,
    tenureYears: 5,
    loanType: 'Business',
    status: 'Disbursed',
    creditScore: 785,
    monthlyIncome: 120000,
    appliedDate: '2026-05-18',
    bankMatched: 'HDFC Bank',
    employmentType: 'Business Owner'
  },
  {
    id: 'LNK-2026-9082',
    customerName: 'Priya Patel',
    email: 'priya.patel@outlook.com',
    phone: '+91 91234 56789',
    amount: 4500000,
    tenureYears: 15,
    loanType: 'Home',
    status: 'Approved',
    creditScore: 810,
    monthlyIncome: 180000,
    appliedDate: '2026-05-19',
    bankMatched: 'State Bank of India',
    employmentType: 'Salaried'
  },
  {
    id: 'LNK-2026-9083',
    customerName: 'Rohan Verma',
    email: 'rohan.verma@techcorp.in',
    phone: '+91 88990 12345',
    amount: 750000,
    tenureYears: 3,
    loanType: 'Personal',
    status: 'Bank Matched',
    creditScore: 715,
    monthlyIncome: 85000,
    appliedDate: '2026-05-20',
    bankMatched: 'ICICI Bank',
    employmentType: 'Salaried'
  },
  {
    id: 'LNK-2026-9084',
    customerName: 'Ananya Rao',
    email: 'ananya.rao@rediffmail.com',
    phone: '+91 77665 44321',
    amount: 1200000,
    tenureYears: 7,
    loanType: 'Against Property',
    status: 'Under Review',
    creditScore: 690,
    monthlyIncome: 95000,
    appliedDate: '2026-05-21',
    employmentType: 'Self-Employed'
  },
  {
    id: 'LNK-2026-9085',
    customerName: 'Amit Singh',
    email: 'amit.singh@gmail.com',
    phone: '+91 95432 10987',
    amount: 600000,
    tenureYears: 4,
    loanType: 'Used Car',
    status: 'Applied',
    creditScore: 740,
    monthlyIncome: 60000,
    appliedDate: '2026-05-21',
    employmentType: 'Salaried'
  },
  {
    id: 'LNK-2026-9086',
    customerName: 'Deepa Nair',
    email: 'deepa.nair@nairconsultants.com',
    phone: '+91 96112 34567',
    amount: 2500000,
    tenureYears: 6,
    loanType: 'Business',
    status: 'Under Review',
    creditScore: 765,
    monthlyIncome: 210000,
    appliedDate: '2026-05-20',
    employmentType: 'Business Owner'
  },
  {
    id: 'LNK-2026-9087',
    customerName: 'Vikram Malhotra',
    email: 'vikram.m@financecorp.co.in',
    phone: '+91 99110 88776',
    amount: 300000,
    tenureYears: 2,
    loanType: 'Credit Card',
    status: 'Approved',
    creditScore: 825,
    monthlyIncome: 140000,
    appliedDate: '2026-05-19',
    bankMatched: 'Kotak Mahindra',
    employmentType: 'Salaried'
  },
  {
    id: 'LNK-2026-9088',
    customerName: 'Sanjay Dutt',
    email: 'sanjay.dutt@gmail.com',
    phone: '+91 98989 12345',
    amount: 5000000,
    tenureYears: 20,
    loanType: 'Home',
    status: 'Rejected',
    creditScore: 580,
    monthlyIncome: 75000,
    appliedDate: '2026-05-17',
    employmentType: 'Self-Employed'
  }
];

export const RECENT_ACTIVITIES: ActivityLog[] = [
  { id: 'act-001', customerName: 'Rohan Verma', action: 'Matched with ICICI Bank for 7.5L Personal Loan', timestamp: '10 mins ago', status: 'success' },
  { id: 'act-002', customerName: 'Amit Singh', action: 'Submitted application for 6L Used Car Loan', timestamp: '34 mins ago', status: 'info' },
  { id: 'act-003', customerName: 'Sanjay Dutt', action: 'Credit assessment flagged: low credit score (580)', timestamp: '1 hour ago', status: 'error' },
  { id: 'act-004', customerName: 'Aditya Sharma', action: 'Loan disbursed by HDFC Bank (15L)', timestamp: '2 hours ago', status: 'success' },
  { id: 'act-005', customerName: 'Priya Patel', action: 'Application approved by State Bank of India (45L)', timestamp: '4 hours ago', status: 'success' }
];

export const SYSTEM_NOTIFICATIONS: SystemNotification[] = [
  { id: 'not-001', title: 'New Loan Application', message: 'Amit Singh has submitted an application for a Used Car Loan.', read: false, timestamp: '34 mins ago', type: 'info' },
  { id: 'not-002', title: 'Approval Flagged', message: 'Sanjay Dutt\'s application was auto-rejected due to low credit rating.', read: false, timestamp: '1 hour ago', type: 'alert' },
  { id: 'not-003', title: 'Disbursal Completed', message: 'Funds of 15,00,000 INR have been disbursed to Aditya Sharma\'s bank account.', read: true, timestamp: '2 hours ago', type: 'success' },
  { id: 'not-004', title: 'Verification Required', message: 'Ananya Rao has uploaded documents for verification.', read: true, timestamp: '4 hours ago', type: 'warning' }
];

export const GENERAL_STATS = {
  totalCustomers: '10,500+',
  approvalRate: '92.4%',
  loansDisbursed: '₹350 Cr+',
  partnerBanksCount: '25+',
  yearsOfTrust: '5+'
};
