# Loan EMI Calculator

A responsive loan EMI calculator built with React, TypeScript, and CSS. It calculates monthly loan installments, total interest, and total repayment based on the loan amount, annual interest rate, and tenure.

## Features

- Calculate monthly EMI using the reducing-balance formula.
- Calculate total interest and total repayment.
- Numeric-only input fields with decimal support where applicable.
- Input validation with clear error messages.
- Handles zero-interest loans.
- Clears outdated results when inputs change.
- Responsive design.
- Reusable React components and TypeScript interfaces.

## Tech Stack

- React
- TypeScript
- Vite
- CSS

## Getting Started

Clone the repository:

```bash
git clone <your-repository-url>
```

Navigate to the project:

```bash
cd loan-emi-calculator
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL provided by Vite.

## EMI Formula

EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)

Where:
- P = Principal loan amount
- R = Monthly interest rate
- N = Loan tenure in months

For zero-interest loans, EMI = P / N.

## Project Structure

```text
src/
├── components/
│   ├── LoanForm.tsx
│   ├── EMIResult.tsx
│   └── ResultCard.tsx
├── types/
│   └── loan.ts
├── utils/
│   ├── calculateEMI.ts
│   ├── validateLoan.ts
│   └── formatCurrency.ts
├── App.tsx
├── main.tsx
└── index.css
```

## License

MIT