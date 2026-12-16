const currencyFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 2,
});

function formatCurrency(value) {
  return currencyFormatter.format(value || 0);
}

function EMIResult({ result, principal }) {
  const hasResult = Boolean(result);
  const totalPayment = hasResult ? result.totalPayment : 0;
  const principalPercent =
    totalPayment > 0 ? Math.round((principal / totalPayment) * 100) : 0;
  const interestPercent = totalPayment > 0 ? 100 - principalPercent : 0;

  return (
    <section className="result-panel" aria-live="polite">
      <p className="result-eyebrow">YOUR MONTHLY EMI</p>
      <h2 className="emi-amount">
        {hasResult ? formatCurrency(result.emi) : "₹0.00"}
      </h2>
      <p className="result-caption">
        {hasResult ? "Your estimated monthly payment" : "Your result will appear here"}
      </p>

      <div className="result-divider" />

      <div className="breakdown-visual" aria-hidden="true">
        <div className="breakdown-bar">
          {hasResult && (
            <>
              <span
                className="breakdown-principal"
                style={{ width: `${principalPercent}%` }}
              />
              <span
                className="breakdown-interest"
                style={{ width: `${interestPercent}%` }}
              />
            </>
          )}
        </div>
        <div className="breakdown-legend">
          <span>
            <i className="legend-dot principal-dot" />
            Principal {hasResult ? `${principalPercent}%` : ""}
          </span>
          <span>
            <i className="legend-dot interest-dot" />
            Interest {hasResult ? `${interestPercent}%` : ""}
          </span>
        </div>
      </div>

      <div className="result-row">
        <span>Principal Amount</span>
        <strong>{formatCurrency(hasResult ? principal : 0)}</strong>
      </div>
      <div className="result-row">
        <span>Total Interest</span>
        <strong>{formatCurrency(hasResult ? result.totalInterest : 0)}</strong>
      </div>
      <div className="result-row total-row">
        <span>Total Amount Payable</span>
        <strong>{formatCurrency(hasResult ? result.totalPayment : 0)}</strong>
      </div>

      <p className="result-note">
        {hasResult
          ? "Estimated EMI based on the entered loan details. Actual payments may vary depending on lender terms and applicable charges.."
          : "Enter your loan details and select Calculate EMI to see the breakdown."}
      </p>
    </section>
  );
}

export default EMIResult;