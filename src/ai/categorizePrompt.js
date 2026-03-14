// categorizePrompt.js
// Prompt template for merchant categorization
// Designed to return consistent, parseable answers

const VALID_CATEGORIES = [
  'Food & Dining',
  'Transport',
  'Shopping',
  'Groceries',
  'Entertainment',
  'Subscriptions',
  'Medical',
  'Education',
  'Utilities & Bills',
  'Travel',
  'EMI & Finance',
  'Others',
];

/**
 * Build the categorization prompt for a merchant
 * @param {string} merchantName
 * @returns {string}
 */
export function buildCategorizePrompt(merchantName) {
  return `You are a spending categorizer for an Indian expense tracker app.

Categorize this merchant into EXACTLY one of these categories:
${VALID_CATEGORIES.join(', ')}

Merchant: "${merchantName}"

Rules:
- Reply with ONLY the category name, nothing else
- No punctuation, no explanation, no extra words
- If unsure, reply with: Others

Category:`;
}

/**
 * Parse and validate Gemini's category response
 * @param {string} response
 * @returns {string} - valid category name
 */
export function parseCategory(response) {
  if (!response) return 'Others';

  const cleaned = response.trim();

  // Check if it exactly matches a valid category
  const match = VALID_CATEGORIES.find(
    cat => cat.toLowerCase() === cleaned.toLowerCase()
  );

  return match || 'Others';
}

export { VALID_CATEGORIES };