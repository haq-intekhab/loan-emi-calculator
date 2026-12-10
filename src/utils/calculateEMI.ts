import type { LoanResult } from "../types/loan";

export function calculateEMI(
  principal: number,
  annualRate: number,
  tenure: number
): LoanResult {
  const monthlyRate = annualRate / 12 / 100;

  const emi =
    monthlyRate === 0
      ? principal / tenure
      : (principal *
          monthlyRate *
          Math.pow(1 + monthlyRate, tenure)) /
        (Math.pow(1 + monthlyRate, tenure) - 1);

  const totalPayment = emi * tenure;

  return {
    emi,
    principal,
    totalInterest: totalPayment - principal,
    totalPayment,
  };
}