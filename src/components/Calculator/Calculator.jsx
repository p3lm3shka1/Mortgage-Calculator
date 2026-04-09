import { useState, useRef } from "react";

import Results from "../Results/Results";

import "./Calculator.scss";

import iconCalculator from "../../assets/images/icon-calculator.svg";

const Calculator = () => {
  const [results, setResults] = useState(null);
  const [errors, setErrors] = useState({});
  const [focusedField, setFocusedField] = useState(null);

  const amountRef = useRef(null);
  const termRef = useRef(null);
  const rateRef = useRef(null);

  const validate = (formData) => {
    const newErrors = {};

    const amount = formData.get("amount")?.trim();
    const term = formData.get("term")?.trim();
    const rate = formData.get("rate")?.trim();
    const mortgageType = formData.get("mortgageType");

    if (!amount) {
      newErrors.amount = "This field is required";
    }

    if (!term) {
      newErrors.term = "This field is required";
    }

    if (!rate) {
      newErrors.rate = "This field is required";
    }

    if (!mortgageType) {
      newErrors.mortgageType = "This field is required";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const newErrors = validate(formData);
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      if (newErrors.amount) amountRef.current?.focus();
      else if (newErrors.term) termRef.current?.focus();
      else if (newErrors.rate) rateRef.current?.focus();
      return;
    }

    const amount = Number(formData.get("amount").replace(/,/g, ""));
    const term = Number(formData.get("term"));
    const rate = Number(formData.get("rate")) / 100 / 12;
    const months = term * 12;
    const type = formData.get("mortgageType");

    if (type === "repayment") {
      const monthly =
        (amount * (rate * Math.pow(1 + rate, months))) /
        (Math.pow(1 + rate, months) - 1);
      setResults({ monthly, total: monthly * months });
    } else {
      const monthly = amount * rate;
      setResults({ monthly, total: monthly * months + amount });
    }
  };

  return (
    <div className="app">
      <form
        className="calculator"
        onSubmit={handleSubmit}
        onReset={() => {
          setResults(null);
          setErrors({});
          setFocusedField(null);
        }}
      >
        <div className="calculator__header">
          <h1 className="calculator__title">Mortgage Calculator</h1>
          <button type="reset" className="calculator__clear">
            Clear All
          </button>
        </div>

        <div className="calculator__field">
          <label className="calculator__label">Mortgage Amount</label>
          <div
            className={`calculator__input-wrapper calculator__input-wrapper--prefix
              ${errors.amount ? "calculator__input-wrapper--error" : ""}
              ${focusedField === "amount" ? "calculator__input-wrapper--focused" : ""}`}
          >
            <span
              className={`calculator__addon calculator__addon--prefix
                ${errors.amount ? "calculator__addon--error" : ""}
                ${focusedField === "amount" ? "calculator__addon--focused" : ""}`}
            >
              £
            </span>
            <input
              ref={amountRef}
              type="text"
              name="amount"
              className="calculator__input"
              onFocus={() => setFocusedField("amount")}
              onBlur={() => setFocusedField(null)}
            />
          </div>
          {errors.amount && (
            <span className="calculator__error">{errors.amount}</span>
          )}
        </div>

        <div className="calculator__row">
          <div className="calculator__field calculator__field--half">
            <label className="calculator__label">Mortgage Term</label>
            <div
              className={`calculator__input-wrapper calculator__input-wrapper--suffix
                ${errors.term ? "calculator__input-wrapper--error" : ""}
                ${focusedField === "term" ? "calculator__input-wrapper--focused" : ""}`}
            >
              <input
                ref={termRef}
                type="number"
                name="term"
                className="calculator__input"
                onFocus={() => setFocusedField("term")}
                onBlur={() => setFocusedField(null)}
              />
              <span
                className={`calculator__addon calculator__addon--suffix
                  ${errors.term ? "calculator__addon--error" : ""}
                  ${focusedField === "term" ? "calculator__addon--focused" : ""}`}
              >
                years
              </span>
            </div>
            {errors.term && (
              <span className="calculator__error">{errors.term}</span>
            )}
          </div>

          <div className="calculator__field calculator__field--half">
            <label className="calculator__label">Interest Rate</label>
            <div
              className={`calculator__input-wrapper calculator__input-wrapper--suffix
                ${errors.rate ? "calculator__input-wrapper--error" : ""}
                ${focusedField === "rate" ? "calculator__input-wrapper--focused" : ""}`}
            >
              <input
                ref={rateRef}
                type="number"
                name="rate"
                step="0.01"
                className="calculator__input"
                onFocus={() => setFocusedField("rate")}
                onBlur={() => setFocusedField(null)}
              />
              <span
                className={`calculator__addon calculator__addon--suffix
                  ${errors.rate ? "calculator__addon--error" : ""}
                  ${focusedField === "rate" ? "calculator__addon--focused" : ""}`}
              >
                %
              </span>
            </div>
            {errors.rate && (
              <span className="calculator__error">{errors.rate}</span>
            )}
          </div>
        </div>

        <div className="calculator__field">
          <label className="calculator__label">Mortgage Type</label>
          <label
            className={`calculator__radio-option ${focusedField === "repayment" ? "calculator__radio-option--active" : ""}`}
          >
            <input
              type="radio"
              name="mortgageType"
              value="repayment"
              className="calculator__radio"
              onChange={() => setFocusedField("repayment")}
            />
            <span className="calculator__radio-label">Repayment</span>
          </label>
          <label
            className={`calculator__radio-option ${focusedField === "interest" ? "calculator__radio-option--active" : ""}`}
          >
            <input
              type="radio"
              name="mortgageType"
              value="interest"
              className="calculator__radio"
              onChange={() => setFocusedField("interest")}
            />
            <span className="calculator__radio-label">Interest Only</span>
          </label>
          {errors.mortgageType && (
            <span className="calculator__error">{errors.mortgageType}</span>
          )}
        </div>

        <button type="submit" className="calculator__submit">
          <img src={iconCalculator} alt="calculator icon" />
          <span>Calculate Repayments</span>
        </button>
      </form>

      <Results results={results} />
    </div>
  );
};

export default Calculator;
