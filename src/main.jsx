import React from 'react';
import { createRoot } from 'react-dom/client';
import LoanEmiCalculator from './LoanEmiCalculator.jsx';
import './styles.css';

function App() {
  return <main className="page"><LoanEmiCalculator /></main>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
