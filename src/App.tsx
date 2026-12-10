
import { useState } from "react";

import LoanForm from "./components/LoanForm";
import EMIResult from "./components/EMIResult";

import type { LoanInput, LoanResult } from "./types/loan";
import { calculateEMI } from "./utils/calculateEMI";

import "./index.css";

function App() {
  const [result, setResult] = useState<LoanResult | null>(null);

  const handleCalculate = (input: LoanInput) => {
    const calculatedResult = calculateEMI(
      Number(input.amount),
      Number(input.interestRate),
      Number(input.tenure)
    );

    setResult(calculatedResult);
  };

  const handleFormChange = () => {
    setResult(null);
  };

  return (
    <main className="app-container">
      <div className="calculator">
        <header className="app-header">
          <h1>Loan EMI Calculator</h1>
          <p>Calculate your monthly loan repayments easily.</p>
        </header>

        <LoanForm
          onCalculate={handleCalculate}
          onFormChange={handleFormChange}
        />

        {result && <EMIResult result={result} />}

        <footer>
          <p>
            Calculations are estimates and may exclude additional fees.
          </p>
        </footer>
      </div>
    </main>
  );
}

export default App;
