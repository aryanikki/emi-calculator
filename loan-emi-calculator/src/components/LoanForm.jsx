function LoanForm({ values, errors, isFormValid, onChange, onSubmit, onReset }) {
  function handlePreventNegativeKey(event) {
    if (event.key === "-" || event.key === "Subtract") {
      event.preventDefault();
    }
  }

  return (
    <form className="form-panel" onSubmit={onSubmit} noValidate>
      <div className="form-heading">

        <h2>Loan Details</h2>
      </div>

      <div className="field">
        <label htmlFor="amount">Loan Amount (₹)</label>
        <div className="input-with-prefix">
          <span aria-hidden="true">₹</span>
          <input
            id="amount"
            name="amount"
            type="number"
            min="1"
            step="any"
            placeholder="e.g. 500000"
            value={values.amount}
            onChange={onChange}
            onKeyDown={handlePreventNegativeKey}
            aria-invalid={Boolean(errors.amount)}
            aria-describedby={errors.amount ? "amount-error" : undefined}
          />
        </div>
        {errors.amount && (
          <small className="error" id="amount-error">{errors.amount}</small>
        )}
      </div>

      <div className="field">
        <label htmlFor="rate">Interest Rate (% p.a.)</label>
        <div className="input-with-suffix">
          <input
            id="rate"
            name="rate"
            type="number"
            min="0"
            step="any"
            placeholder="e.g. 10"
            value={values.rate}
            onChange={onChange}
            onKeyDown={handlePreventNegativeKey}
            aria-invalid={Boolean(errors.rate)}
            aria-describedby={errors.rate ? "rate-error" : undefined}
          />
          <span aria-hidden="true">%</span>
        </div>
        {errors.rate && (
          <small className="error" id="rate-error">{errors.rate}</small>
        )}
      </div>

      <div className="field">
        <label htmlFor="tenure">Loan Tenure</label>
        <div className="tenure-row">
          <input
            id="tenure"
            name="tenure"
            type="number"
            min="1"
            step="1"
            placeholder={values.tenureUnit === "months" ? "e.g. 60" : "e.g. 5"}
            value={values.tenure}
            onChange={onChange}
            onKeyDown={handlePreventNegativeKey}
            aria-invalid={Boolean(errors.tenure)}
            aria-describedby={errors.tenure ? "tenure-error" : undefined}
          />
          <select
            name="tenureUnit"
            value={values.tenureUnit}
            onChange={onChange}
            aria-label="Tenure unit"
          >
            <option value="years">Year(s)</option>
            <option value="months">Month(s)</option>
          </select>
        </div>
        {errors.tenure && (
          <small className="error" id="tenure-error">{errors.tenure}</small>
        )}
      </div>

      <div className="form-actions">
        <button
          className="calculate-button"
          type="submit"
          disabled={!isFormValid}
        >
          Calculate EMI
          <span aria-hidden="true">→</span>
        </button>
        <button className="reset-button" type="button" onClick={onReset}>
          Reset
        </button>
      </div>
    </form>
  );
}

export default LoanForm;