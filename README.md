# Loan EMI Calculator
<img width="1740" height="827" alt="image" src="https://github.com/user-attachments/assets/0ced96dc-6972-420f-b830-c4bbd7ba54ef" />

A small, responsive loan EMI calculator built with React and JavaScript.

## Features

- Calculate monthly EMI using the standard reducing-balance EMI formula.
- Display principal amount, total interest and total amount payable.
- Accept loan tenure in years or months.
- Validate required fields and invalid values.
- Handle zero-interest loans.
- Responsive layout for desktop and mobile.

## Tech stack

- React
- JavaScript
- CSS
- Vite

## Run locally

1. Clone this repository.
2. Open the project folder in your terminal.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in your terminal.

## EMI formula

For a loan with a non-zero interest rate:

`EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)`

Where:

- `P` is the principal loan amount.
- `R` is the monthly interest rate (annual rate / 12 / 100).
- `N` is the loan tenure in months.

When the interest rate is zero, EMI is calculated as `P / N`.

## Notes

The calculator provides an estimate using a monthly reducing-balance calculation. Actual lender calculations, fees and repayment schedules may differ.
