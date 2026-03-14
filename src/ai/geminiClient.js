// geminiClient.js
// Gemini API wrapper for SpendSmart
// Free tier — no credit card needed

const GEMINI_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent';
const API_KEY = process.env.GEMINI_API_KEY;

/**
 * Send a prompt to Gemini and get a text response
 * @param {string} prompt
 * @returns {Promise<string>}
 */
async function askGemini(prompt) {
  try {
    const response = await fetch(`${GEMINI_API_URL}?key=${API_KEY}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }],
          },
        ],
        generationConfig: {
          temperature: 0.1,      // low temp = consistent, predictable answers
          maxOutputTokens: 100,  // we only need short answers
        },
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Gemini API error: ${error?.error?.message}`);
    }

    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!text) throw new Error('No response from Gemini');

    return text.trim();

  } catch (error) {
    console.error('geminiClient error:', error);
    throw error;
  }
}

/**
 * Classify a merchant name into a spending category
 * @param {string} merchantName - e.g. "Swiggy" or "swiggy@ibl"
 * @returns {Promise<string>} - category name
 */
export async function classifyWithGemini(merchantName) {
  const { buildCategorizePrompt, parseCategory } = require('./categorizePrompt');

  const prompt = buildCategorizePrompt(merchantName);
  const response = await askGemini(prompt);
  return parseCategory(response);
}

/**
 * Generate monthly spending insights
 * @param {{ totalSpent, categoryBreakdown, topMerchants, budget }} data
 * @returns {Promise<string>} - insight text
 */
export async function generateInsights(data) {
  const { buildInsightsPrompt } = require('./insightsPrompt');

  const prompt = buildInsightsPrompt(data);
  return await askGemini(prompt);
}