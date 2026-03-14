// constants.js
// App-wide config and constants

export const APP_NAME = 'SpendSmart';
export const APP_VERSION = '1.0.0';

// Gemini API
export const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

// Default budget alert threshold
export const DEFAULT_ALERT_PERCENT = 80;

// Max transactions to show on home screen
export const HOME_TRANSACTION_LIMIT = 10;

// Category colors (matches categories.js)
export const CATEGORY_COLORS = {
  'Food & Dining':    '#FF6B6B',
  'Transport':        '#4ECDC4',
  'Shopping':         '#45B7D1',
  'Groceries':        '#96CEB4',
  'Entertainment':    '#FFEAA7',
  'Subscriptions':    '#DDA0DD',
  'Medical':          '#98D8C8',
  'Education':        '#F7DC6F',
  'Utilities & Bills':'#BB8FCE',
  'Travel':           '#85C1E9',
  'EMI & Finance':    '#F0B27A',
  'Others':           '#BDC3C7',
};
