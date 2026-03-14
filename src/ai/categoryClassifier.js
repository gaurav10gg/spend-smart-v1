// categoryClassifier.js — updated to use Gemini

import { lookupMerchant } from '../data/knownMerchants';
import { classifyWithGemini } from '../ai/geminiClient';
import { saveMerchant, getMerchant } from '../db/merchants';

export async function classifyMerchant(vpa, merchantName) {
  try {
    // Step 1: hardcoded known merchants — free, instant
    const known = lookupMerchant(vpa);
    if (known) return known.category;

    // Step 2: SQLite cache — free, instant
    const cached = await getMerchant(vpa);
    if (cached?.category) return cached.category;

    // Step 3: Gemini API — free tier, called only for unknown merchants
    const category = await classifyWithGemini(merchantName || vpa);

    // Step 4: Cache result forever so Gemini never called again for this merchant
    await saveMerchant({ vpa, display_name: merchantName, category, visit_count: 1 });

    return category;

  } catch (error) {
    console.error('categoryClassifier error:', error);
    return 'Others';
  }
}
