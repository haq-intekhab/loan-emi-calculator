export interface LoanInput {
  amount: string;
  interestRate: string;
  tenure: string;
}

export interface LoanResult {
  emi: number;
  principal: number;
  totalInterest: number;
  totalPayment: number;
}

export interface LoanErrors {
  amount?: string;
  interestRate?: string;
  tenure?: string;
}