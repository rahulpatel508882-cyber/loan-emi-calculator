import { useMemo, useState } from 'react';

const money = new Intl.NumberFormat('en-IN', {
  style: 'currency', currency: 'INR', maximumFractionDigits: 0,
});

/** A simple loan EMI calculator. Tenure is entered in months. */
export default function LoanEmiCalculator() {
  const [amount, setAmount] = useState('500000');
  const [rate, setRate] = useState('8.5');
  const [months, setMonths] = useState('60');
  const [submitted, setSubmitted] = useState(false);

  const errors = {
    amount: amount.trim() === '' || !Number.isFinite(Number(amount)) || Number(amount) <= 0
      ? 'Enter a loan amount greater than 0.' : '',
    rate: rate.trim() === '' || !Number.isFinite(Number(rate)) || Number(rate) < 0 || Number(rate) > 100
      ? 'Enter an annual rate from 0 to 100%.' : '',
    months: months.trim() === '' || !Number.isInteger(Number(months)) || Number(months) <= 0 || Number(months) > 600
      ? 'Enter tenure from 1 to 600 months.' : '',
  };

  const result = useMemo(() => {
    if (errors.amount || errors.rate || errors.months) return null;
    const principal = Number(amount);
    const monthlyRate = Number(rate) / 12 / 100;
    const term = Number(months);
    const emi = monthlyRate === 0
      ? principal / term
      : principal * monthlyRate * (1 + monthlyRate) ** term / ((1 + monthlyRate) ** term - 1);
    const totalPayment = emi * term;
    return { emi, totalInterest: totalPayment - principal, totalPayment };
  }, [amount, rate, months]);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <section className="calculator" aria-labelledby="title">
      <div className="intro">
        <span className="eyebrow">PLAN YOUR LOAN</span>
        <h1 id="title">Loan EMI Calculator</h1>
        <p>Enter your loan details to estimate your monthly payment.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="amount">Loan amount (₹)</label>
          <input id="amount" type="number" min="1" step="any" inputMode="decimal" value={amount}
            onChange={e => setAmount(e.target.value)} aria-invalid={submitted && !!errors.amount} />
          {submitted && errors.amount && <small className="error">{errors.amount}</small>}
        </div>
        <div className="field">
          <label htmlFor="rate">Annual interest rate (%)</label>
          <input id="rate" type="number" min="0" max="100" step="any" inputMode="decimal" value={rate}
            onChange={e => setRate(e.target.value)} aria-invalid={submitted && !!errors.rate} />
          {submitted && errors.rate && <small className="error">{errors.rate}</small>}
        </div>
        <div className="field">
          <label htmlFor="months">Tenure (months)</label>
          <input id="months" type="number" min="1" max="600" step="1" inputMode="numeric" value={months}
            onChange={e => setMonths(e.target.value)} aria-invalid={submitted && !!errors.months} />
          {submitted && errors.months && <small className="error">{errors.months}</small>}
        </div>
        <button type="submit">Calculate EMI</button>
      </form>

      <div className="results" aria-live="polite">
        <div className="emi-card">
          <span>Monthly EMI</span>
          <strong>{result ? money.format(result.emi) : '—'}</strong>
        </div>
        <div className="result-row"><span>Total interest</span><strong>{result ? money.format(result.totalInterest) : '—'}</strong></div>
        <div className="result-row"><span>Total payment</span><strong>{result ? money.format(result.totalPayment) : '—'}</strong></div>
      </div>
      <p className="note">Estimate only. Actual lender charges, fees and payment dates may change the amount.</p>
    </section>
  );
}
