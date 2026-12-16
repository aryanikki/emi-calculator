/**
 * Calculates monthly EMI and the total repayment breakdown.
 *
 * @param {number} principal - Loan amount.
 * @param {number} annualRate - Annual interest rate in percent.
 * @param {number} months - Loan tenure in months.
 * @returns {{ emi: number, totalInterest: number, totalPayment: number }}
 */
export function calculateEMI(principal, annualRate, months) {
  if (
    !Number.isFinite(principal) ||
    !Number.isFinite(annualRate) ||
    !Number.isFinite(months) ||
    principal <= 0 ||
    annualRate < 0 ||
    months <= 0
  ) {
    throw new Error("Please provide valid loan details.");
  }

  const monthlyRate = annualRate / 12 / 100;

  // When the interest rate is zero, divide the principal equally.
  const emi =
    monthlyRate === 0
      ? principal / months
      : (principal *
          monthlyRate *
          Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

  const totalPayment = emi * months;
  const totalInterest = totalPayment - principal;

  return {
    emi,
    totalInterest: Math.max(0, totalInterest),
    totalPayment,
  };
}