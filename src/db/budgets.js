// budgets.js
// Get and set budget limits per spending category

import { getDatabase } from './database';

/**
 * Get all budgets
 * @returns {Promise<Array<{ category, limit_amount, alert_at }>>}
 */
export async function getAllBudgets() {
  try {
    const db = await getDatabase();
    return await db.getAllAsync('SELECT * FROM budgets');
  } catch (error) {
    console.error('getAllBudgets error:', error);
    return [];
  }
}

/**
 * Get budget for a specific category
 * @param {string} category
 * @returns {Promise<{ category, limit_amount, alert_at } | null>}
 */
export async function getBudget(category) {
  try {
    const db = await getDatabase();
    return await db.getFirstAsync(
      'SELECT * FROM budgets WHERE category = ?',
      [category]
    );
  } catch (error) {
    console.error('getBudget error:', error);
    return null;
  }
}

/**
 * Set or update a budget for a category
 * @param {string} category
 * @param {number} limitAmount
 * @param {number} alertAt - percentage to alert at e.g. 80 means 80%
 */
export async function setBudget(category, limitAmount, alertAt = 80) {
  try {
    const db = await getDatabase();
    await db.runAsync(
      `INSERT INTO budgets (category, limit_amount, alert_at)
       VALUES (?, ?, ?)
       ON CONFLICT(category) DO UPDATE SET
         limit_amount = excluded.limit_amount,
         alert_at     = excluded.alert_at`,
      [category, limitAmount, alertAt]
    );
  } catch (error) {
    console.error('setBudget error:', error);
    throw error;
  }
}

/**
 * Delete a budget for a category
 * @param {string} category
 */
export async function deleteBudget(category) {
  try {
    const db = await getDatabase();
    await db.runAsync('DELETE FROM budgets WHERE category = ?', [category]);
  } catch (error) {
    console.error('deleteBudget error:', error);
    throw error;
  }
}