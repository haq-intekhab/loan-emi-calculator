
import { useState } from "react";
import type { SubmitEvent } from "react";

import type { LoanInput, LoanErrors } from "../types/loan";
import { validateLoan } from "../utils/validateLoan";

interface LoanFormProps {
  onCalculate: (input: LoanInput) => void;
  onFormChange: () => void;
}

function LoanForm({ onCalculate, onFormChange }: LoanFormProps) {
  const [form, setForm] = useState<LoanInput>({
    amount: "",
    interestRate: "",
    tenure: "",
  });

  const [errors, setErrors] = useState<LoanErrors>({});

  const handleChange = (field: keyof LoanInput, value: string) => {
  // Tenure accepts integers only; amount and interest accept decimals.
  const sanitizedValue =
    field === "tenure"
      ? value.replace(/\D/g, "")
      : value.replace(/[^\d.]/g, "").replace(/(\..*)\./g, "$1");

  setForm((prev) => ({
    ...prev,
    [field]: sanitizedValue,
  }));

  onFormChange();

  setErrors((prev) => ({
    ...prev,
    [field]: undefined,
  }));
};

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validateLoan(form);

    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    onCalculate(form);
  };

  return (
    <form onSubmit={handleSubmit} className="loan-form" noValidate>
      {/* Loan Amount */}
      <div className="form-group">
        <label htmlFor="amount">Loan Amount (₹)</label>

        <input
          id="amount"
          type="text"
          inputMode="decimal"
          value={form.amount}
          onChange={(e) => handleChange("amount", e.target.value)}
          placeholder="Enter loan amount"
          autoComplete="off"
          aria-invalid={!!errors.amount}
          aria-describedby={errors.amount ? "amount-error" : undefined}
        />

        {errors.amount && (
          <p id="amount-error" className="error">
            {errors.amount}
          </p>
        )}
      </div>

      {/* Interest Rate */}
      <div className="form-group">
        <label htmlFor="interestRate">Annual Interest Rate (%)</label>

        <input
          id="interestRate"
          type="text"
          inputMode="decimal"
          value={form.interestRate}
          onChange={(e) => handleChange("interestRate", e.target.value)}
          placeholder="Enter annual interest rate"
          autoComplete="off"
          aria-invalid={!!errors.interestRate}
          aria-describedby={
            errors.interestRate ? "interest-error" : undefined
          }
        />

        {errors.interestRate && (
          <p id="interest-error" className="error">
            {errors.interestRate}
          </p>
        )}
      </div>

      {/* Loan Tenure */}
      <div className="form-group">
        <label htmlFor="tenure">Loan Tenure (Months)</label>

        <input
          id="tenure"
          type="text"
          inputMode="numeric"
          value={form.tenure}
          onChange={(e) => handleChange("tenure", e.target.value)}
          placeholder="Enter tenure in months"
          autoComplete="off"
          aria-invalid={!!errors.tenure}
          aria-describedby={errors.tenure ? "tenure-error" : undefined}
        />

        {errors.tenure && (
          <p id="tenure-error" className="error">
            {errors.tenure}
          </p>
        )}
      </div>

      <button type="submit" className="calculate-btn">
        Calculate EMI
      </button>
    </form>
  );
}

export default LoanForm;
