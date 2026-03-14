// formatCurrency.js
// Format numbers as Indian Rupee amounts

/**
 * Format a number as Indian Rupee
 * @param {number} amount - e.g. 1234567.89
 * @returns {string} - e.g. "₹12,34,567.89"
 */
export function formatCurrency(amount) {
  if (amount === null || amount === undefined || isNaN(amount)) return '₹0';

  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(amount);
}

/**
 * Format a compact amount for charts and badges
 * @param {number} amount
 * @returns {string} - e.g. "₹1.2K" or "₹4.5L"
 */
export function formatCompact(amount) {
  if (!amount || isNaN(amount)) return '₹0';

  if (amount >= 100000) return `₹${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000)   return `₹${(amount / 1000).toFixed(1)}K`;
  return `₹${Math.round(amount)}`;
}

/**
 * Format just the number without currency symbol
 * @param {number} amount
 * @returns {string}
 */
export function formatNumber(amount) {
  if (!amount || isNaN(amount)) return '0';
  return new Intl.NumberFormat('en-IN').format(Math.round(amount));
}