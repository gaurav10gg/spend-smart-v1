// HistoryScreen.jsx — completely rewritten
import React, { useState } from 'react';
import {
  View, Text, ScrollView, FlatList,
  StyleSheet, SafeAreaView, TouchableOpacity, Alert,
} from 'react-native';
import { colors, spacing, radius, fs } from '../utils/theme';
import { useTransactions } from '../hooks/useTransactions';
import TransactionCard from '../components/TransactionCard';

const FILTERS = ['All', 'Food', 'Transport', 'Shopping', 'Groceries', 'Entertainment', 'Subscriptions', 'Medical', 'Education', 'Utilities', 'Travel', 'EMI', 'Others'];

const SORT_OPTIONS = [
  { label: 'Newest first', key: 'newest' },
  { label: 'Oldest first', key: 'oldest' },
  { label: 'Highest amount', key: 'highest' },
  { label: 'Lowest amount', key: 'lowest' },
];

const CATEGORY_MAP = {
  'Food':          'Food & Dining',
  'Transport':     'Transport',
  'Shopping':      'Shopping',
  'Groceries':     'Groceries',
  'Entertainment': 'Entertainment',
  'Subscriptions': 'Subscriptions',
  'Medical':       'Medical',
  'Education':     'Education',
  'Utilities':     'Utilities & Bills',
  'Travel':        'Travel',
  'EMI':           'EMI & Finance',
  'Others':        'Others',
};

export default function HistoryScreen() {
  const { transactions, remove } = useTransactions();
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeSort,   setActiveSort]   = useState('newest');
  const [showSort,     setShowSort]      = useState(false);

  // Filter
  const filtered = activeFilter === 'All'
    ? transactions
    : transactions.filter(t => t.category === CATEGORY_MAP[activeFilter]);

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    if (activeSort === 'newest')  return b.timestamp - a.timestamp;
    if (activeSort === 'oldest')  return a.timestamp - b.timestamp;
    if (activeSort === 'highest') return b.amount - a.amount;
    if (activeSort === 'lowest')  return a.amount - b.amount;
    return 0;
  });

  const onLongPress = (txn) => {
    Alert.alert(
      'Delete transaction?',
      `${txn.merchant_name} — ₹${txn.amount}`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => remove(txn.id) },
      ]
    );
  };

  const activeSortLabel = SORT_OPTIONS.find(s => s.key === activeSort)?.label;

  return (
    <SafeAreaView style={styles.safe}>

      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>History</Text>
          <Text style={styles.subtitle}>{transactions.length} transactions</Text>
        </View>
        <TouchableOpacity
          style={styles.sortBtn}
          onPress={() => setShowSort(prev => !prev)}
        >
          <Text style={styles.sortIcon}>↕</Text>
          <Text style={styles.sortLabel}>{activeSortLabel}</Text>
        </TouchableOpacity>
      </View>

      {/* Sort dropdown */}
      {showSort && (
        <View style={styles.sortMenu}>
          {SORT_OPTIONS.map(opt => (
            <TouchableOpacity
              key={opt.key}
              style={styles.sortOption}
              onPress={() => { setActiveSort(opt.key); setShowSort(false); }}
            >
              <Text style={[styles.sortOptionText, activeSort === opt.key && styles.sortOptionActive]}>
                {opt.label}
              </Text>
              {activeSort === opt.key && <Text style={styles.sortCheck}>✓</Text>}
            </TouchableOpacity>
          ))}
        </View>
      )}

      {/* Filter pills — horizontal scroll */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.filterScroll}
        contentContainerStyle={styles.filterContent}
      >
        {FILTERS.map(f => {
          const active = activeFilter === f;
          return (
            <TouchableOpacity
              key={f}
              onPress={() => setActiveFilter(f)}
              style={[styles.filterPill, active && styles.filterPillActive]}
            >
              <Text style={[styles.filterText, active && styles.filterTextActive]}>
                {f}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Transaction count for current filter */}
      <View style={styles.resultRow}>
        <Text style={styles.resultText}>
          {sorted.length} {activeFilter === 'All' ? 'transactions' : activeFilter.toLowerCase() + ' transactions'}
        </Text>
      </View>

      {/* Transaction list */}
      {sorted.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyIcon}>○</Text>
          <Text style={styles.emptyTitle}>No transactions here</Text>
          <Text style={styles.emptySub}>
            {activeFilter === 'All'
              ? 'Scan a QR or pay online through SpendSmart to start tracking'
              : `No ${activeFilter.toLowerCase()} transactions yet`}
          </Text>
        </View>
      ) : (
        <FlatList
          data={sorted}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <TransactionCard
              transaction={item}
              onLongPress={() => onLongPress(item)}
            />
          )}
        />
      )}

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex:            1,
    backgroundColor: '#080808',
  },

  // Header
  header: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    paddingHorizontal: spacing.lg,
    paddingTop:     spacing.lg,
    paddingBottom:  spacing.md,
  },
  title: {
    fontSize:   fs(24),
    fontWeight: '700',
    color:     '#f0f0f0',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize:  fs(13),
    color:    '#555',
    marginTop:  2,
  },

  // Sort button
  sortBtn: {
    flexDirection:   'row',
    alignItems:      'center',
    gap:              6,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.1)',
    borderRadius:     radius.md,
    paddingHorizontal: 12,
    paddingVertical:    8,
  },
  sortIcon: {
    fontSize: fs(14),
    color:   '#888',
  },
  sortLabel: {
    fontSize:   fs(12),
    color:     '#888',
    fontWeight: '500',
  },

  // Sort dropdown
  sortMenu: {
    marginHorizontal: spacing.lg,
    backgroundColor:  '#111',
    borderWidth:       1,
    borderColor:      'rgba(255,255,255,0.1)',
    borderRadius:      radius.lg,
    overflow:         'hidden',
    marginBottom:      spacing.sm,
  },
  sortOption: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    paddingHorizontal: spacing.lg,
    paddingVertical:   spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.05)',
  },
  sortOptionText: {
    fontSize:   fs(14),
    color:     '#888',
  },
  sortOptionActive: {
    color:      colors.neonGreen,
    fontWeight: '500',
  },
  sortCheck: {
    fontSize: fs(14),
    color:   colors.neonGreen,
  },

  // Filter pills
  filterScroll: {
    flexGrow:   0,
    flexShrink: 0,
  },
  filterContent: {
    paddingHorizontal: spacing.lg,
    paddingVertical:   spacing.sm,
    flexDirection:    'row',
    gap:               8,
    alignItems:       'center',
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical:    7,
    borderRadius:       99,
    borderWidth:         1,
    borderColor:        'rgba(255,255,255,0.08)',
    backgroundColor:    'rgba(255,255,255,0.03)',
  },
  filterPillActive: {
    borderColor:     'rgba(0,255,136,0.4)',
    backgroundColor: 'rgba(0,255,136,0.08)',
  },
  filterText: {
    fontSize:   fs(13),
    color:     '#666',
    fontWeight: '400',
  },
  filterTextActive: {
    color:      colors.neonGreen,
    fontWeight: '500',
  },

  // Result count
  resultRow: {
    paddingHorizontal: spacing.lg,
    paddingBottom:     spacing.sm,
  },
  resultText: {
    fontSize: fs(12),
    color:   '#444',
  },

  // List
  listContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom:     100,
  },

  // Empty state
  emptyState: {
    flex:           1,
    alignItems:     'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxl,
    gap:             spacing.md,
  },
  emptyIcon: {
    fontSize: fs(40),
    color:   '#333',
  },
  emptyTitle: {
    fontSize:   fs(17),
    fontWeight: '500',
    color:     '#666',
  },
  emptySub: {
    fontSize:  fs(14),
    color:    '#444',
    textAlign: 'center',
    lineHeight: fs(22),
  },
});