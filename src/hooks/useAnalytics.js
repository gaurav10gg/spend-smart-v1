// useAnalytics.js
// Computes and exposes spending analytics for the dashboard

import { useState, useEffect, useCallback } from 'react';
import {
  getMonthlyTotal,
  getCategoryBreakdown,
  getDailyTotals,
  getTopMerchants,
} from '../core/analyticsEngine';

/**
 * Hook for full dashboard analytics
 * @returns {{ monthlyTotal, categoryBreakdown, dailyTotals, topMerchants, loading, refresh }}
 */
export function useAnalytics() {
  const [monthlyTotal,       setMonthlyTotal]       = useState(0);
  const [categoryBreakdown,  setCategoryBreakdown]  = useState([]);
  const [dailyTotals,        setDailyTotals]        = useState([]);
  const [topMerchants,       setTopMerchants]       = useState([]);
  const [loading,            setLoading]            = useState(true);
  const [error,              setError]              = useState(null);

  const fetchAnalytics = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Fetch all analytics in parallel for speed
      const [total, breakdown, daily, merchants] = await Promise.all([
        getMonthlyTotal(),
        getCategoryBreakdown(),
        getDailyTotals(30),
        getTopMerchants(5),
      ]);

      setMonthlyTotal(total);
      setCategoryBreakdown(breakdown);
      setDailyTotals(daily);
      setTopMerchants(merchants);

    } catch (err) {
      console.error('useAnalytics error:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnalytics();
  }, [fetchAnalytics]);

  return {
    monthlyTotal,
    categoryBreakdown,
    dailyTotals,
    topMerchants,
    loading,
    error,
    refresh: fetchAnalytics,
  };
}

/**
 * Hook for a single stat — monthly total only
 * Lightweight, for header/summary display
 */
export function useMonthlyTotal() {
  const [total,   setTotal]   = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const t = await getMonthlyTotal();
        setTotal(t);
      } catch (err) {
        console.error('useMonthlyTotal error:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  return { total, loading };
}