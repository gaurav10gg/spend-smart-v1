// useTransactions.js
// Fetches and manages transaction state across the app

import { useState, useEffect, useCallback } from 'react';
import {
  getAllTransactions,
  getTransactionsByDateRange,
  getTransactionsByCategory,
  deleteTransaction,
} from '../db/transactions';

/**
 * Hook to manage transactions
 * @returns {{ transactions, loading, error, refresh, remove }}
 */
export function useTransactions() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading]           = useState(true);
  const [error, setError]               = useState(null);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getAllTransactions();
      setTransactions(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch on mount
  useEffect(() => {
    fetchTransactions();
  }, [fetchTransactions]);

  // Delete a transaction and refresh
  const remove = useCallback(async (id) => {
    try {
      await deleteTransaction(id);
      setTransactions(prev => prev.filter(t => t.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  return {
    transactions,
    loading,
    error,
    refresh: fetchTransactions,
    remove,
  };
}

/**
 * Hook to get transactions filtered by category
 * @param {string} category
 */
export function useTransactionsByCategory(category) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading]           = useState(true);

  useEffect(() => {
    if (!category) return;

    (async () => {
      try {
        setLoading(true);
        const data = await getTransactionsByCategory(category);
        setTransactions(data);
      } catch (err) {
        console.error('useTransactionsByCategory error:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [category]);

  return { transactions, loading };
}

/**
 * Hook to get transactions for a date range
 * @param {number} start - Unix timestamp
 * @param {number} end   - Unix timestamp
 */
export function useTransactionsByDateRange(start, end) {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading]           = useState(true);

  useEffect(() => {
    if (!start || !end) return;

    (async () => {
      try {
        setLoading(true);
        const data = await getTransactionsByDateRange(start, end);
        setTransactions(data);
      } catch (err) {
        console.error('useTransactionsByDateRange error:', err);
      } finally {
        setLoading(false);
      }
    })();
  }, [start, end]);

  return { transactions, loading };
}