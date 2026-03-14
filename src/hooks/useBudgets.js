// useBudgets.js
// Manages budget state and active alerts

import { useState, useEffect, useCallback } from 'react';
import { getAllBudgets, setBudget, deleteBudget } from '../db/budgets';
import { checkAllBudgets, getActiveAlerts } from '../core/budgetChecker';

/**
 * Hook to manage all budgets
 * @returns {{ budgets, loading, saveBudget, removeBudget, refresh }}
 */
export function useBudgets() {
  const [budgets, setBudgets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error,   setError]   = useState(null);

  const fetchBudgets = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllBudgets();
      setBudgets(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBudgets();
  }, [fetchBudgets]);

  const saveBudget = useCallback(async (category, limitAmount, alertAt = 80) => {
    try {
      await setBudget(category, limitAmount, alertAt);
      await fetchBudgets();
    } catch (err) {
      setError(err.message);
    }
  }, [fetchBudgets]);

  const removeBudget = useCallback(async (category) => {
    try {
      await deleteBudget(category);
      setBudgets(prev => prev.filter(b => b.category !== category));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  return {
    budgets,
    loading,
    error,
    saveBudget,
    removeBudget,
    refresh: fetchBudgets,
  };
}

/**
 * Hook for budget alerts — used in home screen header
 * Returns only categories that are at warning or exceeded status
 */
export function useBudgetAlerts() {
  const [alerts,  setAlerts]  = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAlerts = useCallback(async () => {
    try {
      setLoading(true);
      const data = await getActiveAlerts();
      setAlerts(data);
    } catch (err) {
      console.error('useBudgetAlerts error:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAlerts();
  }, [fetchAlerts]);

  return {
    alerts,
    loading,
    hasAlerts: alerts.length > 0,
    refresh:   fetchAlerts,
  };
}

/**
 * Hook for full budget status — used in budget screen
 * Returns all categories with their spend vs limit
 */
export function useBudgetStatus() {
  const [status,  setStatus]  = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await checkAllBudgets();
        setStatus(data);
      } catch (err) {
        console.error('useBudgetStatus error:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { status, loading };
}
