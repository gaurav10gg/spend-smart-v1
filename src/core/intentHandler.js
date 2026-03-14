// intentHandler.js
// Handles incoming UPI intents from Android
// Called when another app fires upi:// and user picks SpendSmart

import { parseUPIString, isValidParsedUPI } from './upiParser';
import { getBestMerchantName } from './merchantExtractor';
import { classifyMerchant } from './categoryClassifier';
import { insertTransaction } from '../db/transactions';

/**
 * Handle an incoming UPI intent URL
 * Parses it, logs it, and returns structured data for the UI
 * @param {string} intentUrl - the full upi:// string received from Android
 * @returns {Promise<{ transaction, error } | null>}
 */
export async function handleUPIIntent(intentUrl) {
  try {
    // Step 1: Parse the UPI string
    const parsed = parseUPIString(intentUrl);
    if (!isValidParsedUPI(parsed)) {
      return { transaction: null, error: 'Invalid UPI string' };
    }

    // Step 2: Get clean merchant name
    const merchantName = getBestMerchantName(parsed);

    // Step 3: Classify merchant into category
    const category = await classifyMerchant(parsed.vpa, merchantName);

    // Step 4: Build transaction object
    const transaction = {
      vpa:           parsed.vpa,
      merchant_name: merchantName,
      amount:        parsed.amount,
      category:      category,
      timestamp:     Date.now(),
      source:        'intent',
      note:          parsed.note || '',
      raw_upi:       intentUrl,
    };

    // Step 5: Save to SQLite
    const id = await insertTransaction(transaction);

    return { transaction: { ...transaction, id }, error: null };

  } catch (error) {
    console.error('intentHandler error:', error);
    return { transaction: null, error: error.message };
  }
}