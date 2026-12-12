import { useState } from 'react';
import './App.css';

function App() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [tenure, setTenure] = useState('5');
  const [tenureType, setTenureType] = useState('years'); // 'years' | 'months'
  const [errors, setErrors] = useState({});

  const validateInputs = (P, R, T) => {
    const nextErrors = {};
    if (!Number.isFinite(P) || P <= 0) {
      nextErrors.amount = 'Loan amount must be greater than 0.';
    }
    if (!Number.isFinite(R) || R <= 0 || R > 100) {
      nextErrors.rate = 'Interest rate must be between 0.1% and 100%.';
    }
    if (!Number.isFinite(T) || T <= 0) {
      nextErrors.tenure = 'Tenure must be greater than 0.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const calculateEMI = () => {
    const P = parseFloat(amount);
    const annualRate = parseFloat(rate);
    const rawTenure = parseFloat(tenure);

    if (
      !Number.isFinite(P) ||
      !Number.isFinite(annualRate) ||
      !Number.isFinite(rawTenure) ||
      P <= 0 ||
      annualRate <= 0 ||
      rawTenure <= 0
    ) {
      return { emi: 0, totalInterest: 0, totalPayment: 0 };
    }

    const r = annualRate / 12 / 100;
    const n = tenureType === 'years' ? rawTenure * 12 : rawTenure;

    const emi = (P * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    const totalPayment = emi * n;
    const totalInterest = totalPayment - P;

    return {
      emi: Math.round(emi),
      totalInterest: Math.round(totalInterest),
      totalPayment: Math.round(totalPayment),
    };
  };

  const handleInputChange = (setter, field, value) => {
    setter(value);
    const P = field === 'amount' ? parseFloat(value) : parseFloat(amount);
    const R = field === 'rate' ? parseFloat(value) : parseFloat(rate);
    const T = field === 'tenure' ? parseFloat(value) : parseFloat(tenure);
    validateInputs(P, R, T);
  };

  const { emi, totalInterest, totalPayment } = calculateEMI();
  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="container">
      <div className="calculator-card">
        <h2>Loan EMI Calculator</h2>
        <p className="subtitle">Sample React Component</p>

        <div className="input-group">
          <label htmlFor="amount">Loan Amount</label>
          <input
            id="amount"
            type="number"
            value={amount}
            onChange={(e) => handleInputChange(setAmount, 'amount', e.target.value)}
            placeholder="e.g. 500000"
          />
          {errors.amount && <span className="error">{errors.amount}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="rate">Interest Rate (% per annum)</label>
          <input
            id="rate"
            type="number"
            step="0.1"
            value={rate}
            onChange={(e) => handleInputChange(setRate, 'rate', e.target.value)}
            placeholder="e.g. 8.5"
          />
          {errors.rate && <span className="error">{errors.rate}</span>}
        </div>

        <div className="input-group">
          <label htmlFor="tenure">Loan Tenure</label>
          <div className="tenure-row">
            <input
              id="tenure"
              type="number"
              value={tenure}
              onChange={(e) => handleInputChange(setTenure, 'tenure', e.target.value)}
              placeholder="e.g. 5"
            />
            <select
              value={tenureType}
              onChange={(e) => setTenureType(e.target.value)}
              aria-label="Tenure unit"
            >
              <option value="years">Years</option>
              <option value="months">Months</option>
            </select>
          </div>
          {errors.tenure && <span className="error">{errors.tenure}</span>}
        </div>

        {!hasErrors && (
          <div className="results">
            <div className="result-item highlight">
              <span>Monthly EMI</span>
              <strong>{emi.toLocaleString()}</strong>
            </div>
            <div className="result-item">
              <span>Total Interest Payable</span>
              <strong>{totalInterest.toLocaleString()}</strong>
            </div>
            <div className="result-item">
              <span>Total Payment</span>
              <strong>{totalPayment.toLocaleString()}</strong>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;