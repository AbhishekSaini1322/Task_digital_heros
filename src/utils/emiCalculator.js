/**
 * EMI calculation utilities using the standard amortization formula.
 * EMI = P × R × (1+R)^N / ((1+R)^N - 1)
 */

/**
 * Calculate EMI and related loan metrics.
 * @param {number} principal - Loan amount in rupees
 * @param {number} annualRate - Annual interest rate in percentage
 * @param {number} tenureYears - Loan tenure in years
 * @returns {{ emi: number, totalInterest: number, totalPayment: number, principal: number }}
 */
export function calculateEMI(principal, annualRate, tenureYears) {
  const P = principal;
  const R = monthlyRate(annualRate);
  const N = tenureYears * 12;

  if (P <= 0 || N <= 0) {
    return { emi: 0, totalInterest: 0, totalPayment: 0, principal: P };
  }

  // Zero interest: equal monthly principal payments
  if (R === 0) {
    const emi = P / N;
    return {
      emi,
      totalInterest: 0,
      totalPayment: P,
      principal: P,
    };
  }

  const compoundFactor = Math.pow(1 + R, N);
  const emi = (P * R * compoundFactor) / (compoundFactor - 1);
  const totalPayment = emi * N;
  const totalInterest = totalPayment - P;

  return {
    emi,
    totalInterest,
    totalPayment,
    principal: P,
  };
}

/**
 * Convert annual percentage rate to monthly decimal rate.
 * @param {number} annualRate
 * @returns {number}
 */
function monthlyRate(annualRate) {
  return annualRate / 12 / 100;
}

/**
 * Build chart-ready data for principal vs interest breakdown.
 * @param {number} principal
 * @param {number} totalInterest
 * @returns {Array<{ name: string, value: number, color: string }>}
 */
export function getChartData(principal, totalInterest) {
  return [
    { name: 'Principal Amount', value: principal, color: '#0d6efd' },
    { name: 'Total Interest', value: Math.max(totalInterest, 0), color: '#fd7e14' },
  ];
}
