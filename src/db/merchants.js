// merchants.js
// Cache for merchant → category mappings
// Saves Claude API calls by remembering previously classified merchants

import { getDatabase } from './database';

/**
 * Get a cached merchant by VPA
 * @param {string} vpa
 * @returns {Promise<{ vpa, display_name, category, visit_count } | null>}
 */
export async function getMerchant(vpa) {
  try {
    const db = await getDatabase();
    return await db.getFirstAsync(
      'SELECT * FROM merchants WHERE vpa = ?',
      [vpa.toLowerCase().trim()]
    );
  } catch (error) {
    console.error('getMerchant error:', error);
    return null;
  }
}

/**
 * Save a new merchant to cache
 * If it already exists, increment visit_count
 * @param {{ vpa, display_name, category, visit_count }} merchant
 */
export async function saveMerchant(merchant) {
  try {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO merchants (vpa, display_name, category, visit_count)
       VALUES (?, ?, ?, 1)
       ON CONFLICT(vpa) DO UPDATE SET
         visit_count = visit_count + 1`,
      [
        merchant.vpa.toLowerCase().trim(),
        merchant.display_name || null,
        merchant.category     || 'Others',
      ]
    );
  } catch (error) {
    console.error('saveMerchant error:', error);
    throw error;
  }
}

/**
 * Get top merchants by visit count
 * @param {number} limit
 * @returns {Promise<Array>}
 */
export async function getTopMerchants(limit = 10) {
  try {
    const db = await getDatabase();
    return await db.getAllAsync(
      'SELECT * FROM merchants ORDER BY visit_count DESC LIMIT ?',
      [limit]
    );
  } catch (error) {
    console.error('getTopMerchants error:', error);
    return [];
  }
}