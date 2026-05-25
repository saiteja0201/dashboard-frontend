export type LoanType = 'Personal' | 'Home' | 'Business' | 'Used Car' | 'Against Property' | 'Credit Card';

export type ApplicationStatus = 'Applied' | 'Under Review' | 'Bank Matched' | 'Approved' | 'Disbursed' | 'Rejected';

export interface LoanApplication {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  amount: number;
  tenureYears: number;
  loanType: LoanType;
  status: ApplicationStatus;
  creditScore: number;
  monthlyIncome: number;
  appliedDate: string;
  bankMatched?: string;
  employmentType: 'Salaried' | 'Self-Employed' | 'Business Owner';
}

export interface ActivityLog {
  id: string;
  applicationId?: string;
  customerName: string;
  action: string;
  timestamp: string;
  status: 'success' | 'warning' | 'info' | 'error';
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  read: boolean;
  timestamp: string;
  type: 'info' | 'success' | 'warning' | 'alert';
}

export interface PartnerBank {
  id: string;
  name: string;
  logo: string;
  minInterestRate: number;
  maxTenureYears: number;
  approvalRate: number;
}
