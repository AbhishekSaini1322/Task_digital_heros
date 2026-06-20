/**
 * Indian Rupee currency formatting utilities.
 */

const inrFormatter = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

const inrFormatterPrecise = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/**
 * Format a number as Indian Rupees (whole rupees).
 * @param {number} amount
 * @returns {string}
 */
export function formatINR(amount) {
  if (!Number.isFinite(amount)) return '₹0';
  return inrFormatter.format(amount);
}

/**
 * Format a number as Indian Rupees with paise.
 * @param {number} amount
 * @returns {string}
 */
export function formatINRPrecise(amount) {
  if (!Number.isFinite(amount)) return '₹0.00';
  return inrFormatterPrecise.format(amount);
}
