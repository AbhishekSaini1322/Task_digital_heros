/**
 * Form validation for EMI calculator inputs.
 */

const FIELD_LABELS = {
  loanAmount: 'Loan Amount',
  interestRate: 'Annual Interest Rate',
  tenureYears: 'Loan Tenure',
};

/**
 * Validate a single numeric field.
 * @param {string} fieldName
 * @param {string} value
 * @returns {string|null} Error message or null if valid
 */
export function validateField(fieldName, value) {
  const label = FIELD_LABELS[fieldName] || fieldName;

  if (value === '' || value === null || value === undefined) {
    return `${label} is required.`;
  }

  const num = Number(value);

  if (Number.isNaN(num)) {
    return `${label} must be a valid number.`;
  }

  if (num < 0) {
    return `${label} cannot be negative.`;
  }

  if (fieldName === 'loanAmount' && num === 0) {
    return 'Loan Amount must be greater than zero.';
  }

  if (fieldName === 'interestRate' && num > 100) {
    return 'Annual Interest Rate cannot exceed 100%.';
  }

  if (fieldName === 'tenureYears' && num === 0) {
    return 'Loan Tenure must be at least 1 year.';
  }

  if (fieldName === 'tenureYears' && num > 50) {
    return 'Loan Tenure cannot exceed 50 years.';
  }

  return null;
}

/**
 * Validate all form fields at once.
 * @param {{ loanAmount: string, interestRate: string, tenureYears: string }} values
 * @returns {{ isValid: boolean, errors: Record<string, string> }}
 */
export function validateForm(values) {
  const errors = {};

  Object.keys(FIELD_LABELS).forEach((field) => {
    const error = validateField(field, values[field]);
    if (error) errors[field] = error;
  });

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

/**
 * Default empty form state.
 */
export const INITIAL_FORM_VALUES = {
  loanAmount: '',
  interestRate: '',
  tenureYears: '',
};
