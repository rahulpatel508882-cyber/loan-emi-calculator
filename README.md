# Loan EMI Calculator

A small, beginner-friendly React app that calculates a loan's monthly EMI, total interest and total repayment.

## Run locally

1. Install [Node.js](https://nodejs.org/) (18 or newer recommended).
2. Open this folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL printed by Vite.

## Inputs

- **Loan amount:** principal in Indian rupees; must be greater than 0.
- **Annual interest rate:** percentage per year; accepts 0–100.
- **Tenure:** whole number of months; accepts 1–600.

The calculator handles a 0% interest rate separately to avoid division by zero. It validates inputs and displays the monthly EMI, total interest and total payment.

## Formula

For a monthly interest rate `r`, principal `P`, and number of monthly payments `n`:

`EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)`

For 0% interest, `EMI = P / n`.

## Tech

React + Vite. No additional UI libraries.
