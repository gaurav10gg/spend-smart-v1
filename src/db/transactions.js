// transactions.js
// All database operations for the transactions table

import { getDatabase } from './database';

/**
 * Insert a new transaction
 * @param {{ vpa, merchant_name, amount, category, timestamp, source, note, raw_upi }} txn
 * @returns {Promise<number>} inserted row id
 */
export async function insertTransaction(txn) {
  try {
    const db = await getDatabase();
    const result = await db.runAsync(
      `INSERT INTO transactions
        (vpa, merchant_name, amount, category, timestamp, source, note, raw_upi)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        txn.vpa          || null,
        txn.merchant_name|| null,
        txn.amount       || 0,
        txn.category     || 'Others',
        txn.timestamp    || Date.now(),
        txn.source       || 'manual',
        txn.note         || '',
        txn.raw_upi      || '',
      ]
    );
    return result.lastInsertRowId;
  } catch (error) {
    console.error('insertTransaction error:', error);
    throw error;
  }
}

/**
 * Get all transactions sorted by newest first
 * @returns {Promise<Array>}
 */
export async function getAllTransactions() {
  try {
    const db = await getDatabase();
    return await db.getAllAsync(
      'SELECT * FROM transactions ORDER BY timestamp DESC'
    );
  } catch (error) {
    console.error('getAllTransactions error:', error);
    return [];
  }
}

/**
 * Get transactions within a date range
 * @param {number} start - Unix timestamp
 * @param {number} end   - Unix timestamp
 * @returns {Promise<Array>}
 */
export async function getTransactionsByDateRange(start, end) {
  try {
    const db = await getDatabase();
    return await db.getAllAsync(
      'SELECT * FROM transactions WHERE timestamp >= ? AND timestamp <= ? ORDER BY timestamp DESC',
      [start, end]
    );
  } catch (error) {
    console.error('getTransactionsByDateRange error:', error);
    return [];
  }
}

/**
 * Get transactions by category
 * @param {string} category
 * @returns {Promise<Array>}
 */
export async function getTransactionsByCategory(category) {
  try {
    const db = await getDatabase();
    return await db.getAllAsync(
      'SELECT * FROM transactions WHERE category = ? ORDER BY timestamp DESC',
      [category]
    );
  } catch (error) {
    console.error('getTransactionsByCategory error:', error);
    return [];
  }
}

/**
 * Delete a transaction by id
 * @param {number} id
 */
export async function deleteTransaction(id) {
  try {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM transactions WHERE id = ?', [id]);
  } catch (error) {
    console.error('deleteTransaction error:', error);
    throw error;
  }
}