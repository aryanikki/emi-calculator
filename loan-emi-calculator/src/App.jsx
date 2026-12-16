import { useState } from "react";
import LoanForm from "./components/LoanForm";
import EMIResult from "./components/EMIResult";
import { calculateEMI } from "./utils/calculateEMI";
import "./App.css";

const initialValues = {
  amount: "",
  rate: "",
  tenure: "",
  tenureUnit: "years",
};

function validateField(name, value) {
  if (name === "amount") {
    if (value.trim() === "") {
      return "Please enter a loan amount.";
    }
    const amount = Number(value);
    if (!Number.isFinite(amount) || amount <= 0) {
      return "Loan amount must be greater than zero.";
    }
    return "";
  }

  if (name === "rate") {
    if (value.trim() === "") {
      return "Please enter an interest rate.";
    }
    const rate = Number(value);
    if (!Number.isFinite(rate) || rate < 0) {
      return "Interest rate cannot be negative.";
    }
    return "";
  }

  if (name === "tenure") {
    if (value.trim() === "") {
      return "Please enter the loan tenure.";
    }
    const tenure = Number(value);
    if (!Number.isFinite(tenure) || tenure <= 0) {
      return "Tenure must be greater than zero.";
    }
    return "";
  }

  return "";
}

function validateInputs(inputValues) {
  const nextErrors = {};
  for (const field of ["amount", "rate", "tenure"]) {
    const error = validateField(field, inputValues[field]);
    if (error) {
      nextErrors[field] = error;
    }
  }
  return nextErrors;
}

function App() {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [result, setResult] = useState(null);

  const isFormValid = Object.keys(validateInputs(values)).length === 0;

  function handleChange(event) {
    const { name, value } = event.target;

    if (
      name !== "tenureUnit" &&
      (value.includes("-") || (value !== "" && Number(value) < 0))
    ) {
      return;
    }

    setValues((currentValues) => ({
      ...currentValues,
      [name]: value,
    }));

      if (name !== "tenureUnit") {
        setErrors((currentErrors) => ({
          ...currentErrors,
          [name]: validateField(name, value),
        }));
      }
    }

    function handleCalculate(event) {
      event.preventDefault();

      const validationErrors = validateInputs(values);
      setErrors(validationErrors);

      if (Object.keys(validationErrors).length > 0) {
        setResult(null);
        return;
      }

      const months =
        Number(values.tenure) *
        (values.tenureUnit === "years" ? 12 : 1);

      const calculation = calculateEMI(
        Number(values.amount),
        Number(values.rate),
        months
      );

      setResult(calculation);
    }

    function handleReset() {
      setValues(initialValues);
      setErrors({});
      setResult(null);
    }

    return (
      <main className="page">
        <header className="page-header">
          <div className="calculator-mark" aria-hidden="true">
            <span className="calculator-screen" />
            <span className="calculator-keys">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>

          <h1>Loan EMI Calculator</h1>
          <p>Plan your loan repayments with ease</p>
        </header>

        <section className="calculator-layout" aria-label="Loan EMI calculator">
          <LoanForm
            values={values}
            errors={errors}
            isFormValid={isFormValid}
            onChange={handleChange}
            onSubmit={handleCalculate}
            onReset={handleReset}
          />

          <EMIResult
            result={result}
            principal={result ? Number(values.amount) : 0}
          />
        </section>

        <p className="page-note">
          This calculator provides an estimate. Actual loan terms may vary.
        </p>
      </main>
    );
  }

  export default App;