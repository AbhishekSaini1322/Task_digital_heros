# EMI Calculator

A modern, responsive **EMI (Equated Monthly Installment) Calculator** built with React.js, Bootstrap, and Recharts. Calculate monthly installments, total interest, and view a principal vs interest breakdown — all in real time.

## Features

- **Loan inputs** — Loan Amount (₹), Annual Interest Rate (%), Loan Tenure (Years)
- **Instant results** — Monthly EMI, Total Interest Payable, Total Payment
- **Pie chart** — Principal vs Total Interest breakdown (Recharts)
- **Validation** — Required fields, no negative values, user-friendly error messages
- **Reset button** — Clear all inputs with one click
- **INR formatting** — Indian Rupee currency display
- **Responsive UI** — Optimized for mobile, tablet, and desktop
- **Banking-style design** — Clean card layout with professional styling

## Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool & dev server |
| Bootstrap 5 | Responsive layout & components |
| React Bootstrap | Bootstrap components for React |
| Recharts | Pie chart visualization |

## EMI Formula

```
EMI = P × R × (1 + R)^N / ((1 + R)^N - 1)
```

Where:
- **P** = Principal (Loan Amount)
- **R** = Monthly Interest Rate (Annual Rate ÷ 12 ÷ 100)
- **N** = Total Number of Monthly Installments (Years × 12)

## Project Structure

```
Task/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── DigitalHeroesButton.jsx
│   │   ├── EMIChart.jsx
│   │   ├── EMIForm.jsx
│   │   ├── EMIResults.jsx
│   │   └── Footer.jsx
│   ├── utils/
│   │   ├── emiCalculator.js
│   │   ├── formatCurrency.js
│   │   └── validation.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── vercel.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- npm

### Installation

```bash
# Clone or navigate to the project directory
cd Task

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open the URL shown in the terminal (typically `http://localhost:5173`).

### Production Build

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Deploy to Vercel

1. Push the project to a GitHub repository
2. Import the repo on [vercel.com](https://vercel.com)
3. Vercel auto-detects Vite — no extra configuration needed

Or deploy via CLI:

```bash
npm i -g vercel
vercel
```

## Example

| Input | Value |
|---|---|
| Loan Amount | ₹5,00,000 |
| Annual Interest Rate | 8.5% |
| Loan Tenure | 20 years |

| Result | Value |
|---|---|
| Monthly EMI | ₹4,339.12 |
| Total Interest | ₹5,41,387.88 |
| Total Payment | ₹10,41,387.88 |

## Author

**Abhishek Saini**  
Email: [abhisaini17999@gmail.com](mailto:abhisaini17999@gmail.com)

Built for [Digital Heroes](https://digitalheroesco.com)
