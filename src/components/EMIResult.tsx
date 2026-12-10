import type { LoanResult } from "../types/loan";
import { formatCurrency } from "../utils/formatCurrency";
import ResultCard from "./ResultCard";

interface EMIResultProps {
  result: LoanResult;
}

function EMIResult({ result }: EMIResultProps) {
  return (
    <section className="result-section">
      <h2>Loan Summary</h2>

      <ResultCard
        label="Monthly EMI"
        value={formatCurrency(result.emi)}
        highlight
      />

      <div className="result-grid">
        <ResultCard
          label="Principal Amount"
          value={formatCurrency(result.principal)}
        />

        <ResultCard
          label="Total Interest"
          value={formatCurrency(result.totalInterest)}
        />

        <ResultCard
          label="Total Payment"
          value={formatCurrency(result.totalPayment)}
        />
      </div>
    </section>
  );
}

export default EMIResult;