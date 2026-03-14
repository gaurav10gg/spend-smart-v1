// analyticsEngine.js
// Computes spending stats from the transactions database

import { getTransactionsByDateRange, getAllTransactions } from '../db/transactions';

/**
 * Get total spending for the current month
 * @returns {Promise<number>}
 */
export async function getMonthlyTotal() {
  const { start, end } = getCurrentMonthRange();
  const txns = await getTransactionsByDateRange(start, end);
  return txns.reduce((sum, t) => sum + (t.amount || 0), 0);
}

/**
 * Get spending broken down by category for current month
 * @returns {Promise<Array<{ category, total, count }>>}
 */
export async function getCategoryBreakdown() {
  const { start, end } = getCurrentMonthRange();
  const txns = await getTransactionsByDateRange(start, end);

  const map = {};
  txns.forEach(t => {
    const cat = t.category || 'Others';
    if (!map[cat]) map[cat] = { category: cat, total: 0, count: 0 };
    map[cat].total += t.amount || 0;
    map[cat].count += 1;
  });

  return Object.values(map).sort((a, b) => b.total - a.total);
}

/**
 * Get daily spending totals for the last N days
 * @param {number} days
 * @returns {Promise<Array<{ date, total }>>}
 */
export async function getDailyTotals(days = 30) {
  const end = Date.now();
  const start = end - days * 24 * 60 * 60 * 1000;
  const txns = await getTransactionsByDateRange(start, end);

  const map = {};
  txns.forEach(t => {
    const date = new Date(t.timestamp).toISOString().split('T')[0];
    if (!map[date]) map[date] = 0;
    map[date] += t.amount || 0;
  });

  return Object.entries(map)
    .map(([date, total]) => ({ date, total }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

/**
 * Get top merchants by spending this month
 * @param {number} limit
 * @returns {Promise<Array<{ merchant_name, total, count }>>}
 */
export async function getTopMerchants(limit = 5) {
  const { start, end } = getCurrentMonthRange();
  const txns = await getTransactionsByDateRange(start, end);

  const map = {};
  txns.forEach(t => {
    const name = t.merchant_name || 'Unknown';
    if (!map[name]) map[name] = { merchant_name: name, total: 0, count: 0 };
    map[name].total += t.amount || 0;
    map[name].count += 1;
  });

  return Object.values(map)
    .sort((a, b) => b.total - a.total)
    .slice(0, limit);
}

// Helper — returns Unix timestamps for start and end of current month
function getCurrentMonthRange() {
  const now = new Date();
  const start = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const end = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59).getTime();
  return { start, end };
}