// insightsPrompt.js
// Prompt template for monthly AI spending insights

/**
 * Build insights prompt from spending data
 * @param {{
 *   totalSpent: number,
 *   categoryBreakdown: Array<{ category, total, count }>,
 *   topMerchants: Array<{ merchant_name, total }>,
 *   monthBudget: number | null
 * }} data
 * @returns {string}
 */
export function buildInsightsPrompt(data) {
  const { totalSpent, categoryBreakdown, topMerchants, monthBudget } = data;

  const categoryText = categoryBreakdown
    .slice(0, 5)
    .map(c => `- ${c.category}: Rs ${c.total.toFixed(0)} (${c.count} transactions)`)
    .join('\n');

  const merchantText = topMerchants
    .slice(0, 3)
    .map(m => `- ${m.merchant_name}: Rs ${m.total.toFixed(0)}`)
    .join('\n');

  const budgetText = monthBudget
    ? `Monthly budget: Rs ${monthBudget}. Spent so far: Rs ${totalSpent.toFixed(0)}.`
    : `Total spent this month: Rs ${totalSpent.toFixed(0)}.`;

  return `You are a friendly personal finance assistant for an Indian user.

${budgetText}

Top spending categories:
${categoryText}

Top merchants:
${merchantText}

Give 2-3 short, friendly, specific insights about this spending. 
Be direct and helpful. Mention specific numbers. 
Suggest one practical way to save money.
Keep the total response under 100 words.
Write in a conversational tone, like a friend giving advice.`;
}