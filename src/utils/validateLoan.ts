
import type { LoanInput, LoanErrors } from "../types/loan";

export function validateLoan(input: LoanInput): LoanErrors {
  const errors: LoanErrors = {};

  const amount = Number(input.amount);
  const rate = Number(input.interestRate);
  const tenure = Number(input.tenure);

  const decimalPattern = /^\d+(\.\d+)?$/;
  const integerPattern = /^\d+$/;

  // Amount validation
  if (
    !decimalPattern.test(input.amount.trim()) ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    errors.amount = "Enter a valid loan amount greater than 0.";
  }

  // Interest rate validation
  if (
    !decimalPattern.test(input.interestRate.trim()) ||
    !Number.isFinite(rate) ||
    rate < 0 ||
    rate > 100
  ) {
    errors.interestRate =
      "Interest rate must be between 0 and 100.";
  }

  // Tenure validation
  if (
    !integerPattern.test(input.tenure.trim()) ||
    !Number.isFinite(tenure) ||
    tenure < 1 ||
    tenure > 600
  ) {
    errors.tenure = "Tenure must be between 1 and 600 months.";
  }

  return errors;
}
