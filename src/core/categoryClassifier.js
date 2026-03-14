// categoryClassifier.js
// Classifies a merchant into a spending category
// Checks local knownMerchants first, calls Claude API only for unknowns

import { lookupMerchant } from '../data/knownMerchants';
import { classifyWithClaude } from '../ai/claudeClient';
import { saveMerchant, getMerchant } from '../db/merchants';

/**
 * Classify a merchant into a category
 * Order: knownMerchants → SQLite cache → Claude API
 * @param {string} vpa - e.g. "swiggy@ibl"
 * @param {string} merchantName - e.g. "Swiggy"
 * @returns {Promise<string>} - category name e.g. "Food & Dining"
 */
export async function classifyMerchant(vpa, merchantName) {
  try {

    // Step 1: Check hardcoded known merchants (zero API cost)
    const known = lookupMerchant(vpa);
    if (known) {
      return known.category;
    }

    // Step 2: Check SQLite cache (previously classified by Claude)
    const cached = await getMerchant(vpa);
    if (cached && cached.category) {
      return cached.category;
    }

    // Step 3: Ask Claude API (costs API call, but only once per merchant ever)
    const category = await classifyWithClaude(merchantName || vpa);

    // Step 4: Save to SQLite so we never ask Claude again for this merchant
    await saveMerchant({
      vpa,
      display_name: merchantName,
      category,
      visit_count: 1,
    });

    return category;

  } catch (error) {
    console.error('categoryClassifier error:', error);
    return 'Others'; // safe fallback
  }
}