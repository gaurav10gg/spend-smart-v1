// budgetChecker.js
// Compares category spending against user-set limits
// Returns alert flags when limits are close or exceeded

import { getCategoryBreakdown } from './analyticsEngine';
import { getAllBudgets } from '../db/budgets';

/**
 * Check all categories against their budgets
 * @returns {Promise<Array<{ category, spent, limit, percent, status }>>}
 */
export async function checkAllBudgets() {
  try {
    const [breakdown, budgets] = await Promise.all([
      getCategoryBreakdown(),
      getAllBudgets(),
    ]);

    const budgetMap = {};
    budgets.forEach(b => { budgetMap[b.category] = b; });

    return breakdown.map(({ category, total }) => {
      const budget = budgetMap[category];
      if (!budget) return null;

      const percent = (total / budget.limit_amount) * 100;
      let status = 'ok';
      if (percent >= 100) status = 'exceeded';
      else if (percent >= (budget.alert_at || 80)) status = 'warning';

      return {
        category,
        spent:   total,
        limit:   budget.limit_amount,
        percent: Math.round(percent),
        status,
      };
    }).filter(Boolean);

  } catch (error) {
    console.error('budgetChecker error:', error);
    return [];
  }
}

/**
 * Get only categories that need alerts (warning or exceeded)
 * @returns {Promise<Array>}
 */
export async function getActiveAlerts() {
  const all = await checkAllBudgets();
  return all.filter(b => b.status !== 'ok');
}