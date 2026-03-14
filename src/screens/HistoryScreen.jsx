import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, TouchableOpacity, Alert,
} from 'react-native';
import { colors, spacing, radius } from '../utils/theme';
import { useTransactions } from '../hooks/useTransactions';
import TransactionCard     from '../components/TransactionCard';
import CATEGORIES          from '../data/categories';

export default function HistoryScreen() {
  const { transactions, remove } = useTransactions();
  const [selected, setSelected]  = useState('All');

  const filtered = selected === 'All'
    ? transactions
    : transactions.filter(t => t.category === selected);

  const onLongPress = (txn) => {
    Alert.alert('Delete transaction?', `${txn.merchant_name} — ₹${txn.amount}`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => remove(txn.id) },
    ]);
  };

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.header}>
        <Text style={styles.title}>History</Text>
        <Text style={styles.count}>{transactions.length} transactions</Text>
      </View>

      {/* Category filter pills */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filters} contentContainerStyle={styles.filtersContent}>
        {['All', ...CATEGORIES.map(c => c.name)].map(cat => (
          <TouchableOpacity
            key={cat}
            onPress={() => setSelected(cat)}
            style={[styles.filterPill, selected === cat && styles.filterActive]}
          >
            <Text style={[styles.filterText, selected === cat && styles.filterTextActive]}>
              {cat.split(' ')[0]}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        {filtered.length === 0
          ? <Text style={styles.empty}>No transactions yet</Text>
          : filtered.map(txn => (
              <TransactionCard
                key={txn.id}
                transaction={txn}
                onLongPress={() => onLongPress(txn)}
              />
            ))
        }
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:            { flex: 1, backgroundColor: '#080808' },
  header:          { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: spacing.lg, paddingBottom: 0 },
  title:           { fontSize: 22, fontWeight: '600', color: '#e5e5e5' },
  count:           { fontSize: 12, color: '#555' },
  filters:         { paddingTop: spacing.md },
  filtersContent:  { paddingHorizontal: spacing.lg, gap: 8, flexDirection: 'row' },
  filterPill:      { paddingHorizontal: 14, paddingVertical: 6, borderRadius: 99, borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' },
  filterActive:    { borderColor: 'rgba(0,255,136,0.4)', backgroundColor: 'rgba(0,255,136,0.08)' },
  filterText:      { fontSize: 12, color: '#555' },
  filterTextActive:{ color: colors.neonGreen },
  scroll:          { flex: 1 },
  content:         { padding: spacing.lg, paddingBottom: 100 },
  empty:           { color: '#444', textAlign: 'center', marginTop: 60, fontSize: 14 },
});