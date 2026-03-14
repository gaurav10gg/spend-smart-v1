import React from 'react';
import {
  View, Text, ScrollView,
  StyleSheet, SafeAreaView, RefreshControl,
} from 'react-native';
import { colors, spacing, radius } from '../utils/theme';
import { useAnalytics }    from '../hooks/useAnalytics';
import { useTransactions } from '../hooks/useTransactions';
import { useBudgetAlerts } from '../hooks/useBudgets';
import { formatCurrency }  from '../utils/formatCurrency';
import TransactionCard     from '../components/TransactionCard';
import SpendingChart       from '../components/SpendingChart';
import AlertBanner         from '../components/AlertBanner';

export default function HomeScreen() {
  const { monthlyTotal, categoryBreakdown, dailyTotals, loading: aLoading, refresh: refreshAnalytics } = useAnalytics();
  const { transactions, loading: tLoading, refresh: refreshTxns } = useTransactions();
  const { alerts } = useBudgetAlerts();

  const refreshing = aLoading || tLoading;
  const onRefresh  = () => { refreshAnalytics(); refreshTxns(); };
  const recent     = transactions.slice(0, 8);
  const topCat     = categoryBreakdown[0];

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.neonGreen} />}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>SpendSmart</Text>
          <Text style={styles.month}>March 2026</Text>
        </View>

        {/* Main balance card */}
        <View style={[styles.card, styles.cardNeon]}>
          <Text style={styles.cardLabel}>Total spent this month</Text>
          <Text style={styles.bigAmount}>{formatCurrency(monthlyTotal)}</Text>

          {/* Stat row */}
          <View style={styles.statRow}>
            <View style={styles.stat}>
              <Text style={styles.statLabel}>transactions</Text>
              <Text style={styles.statVal}>{transactions.length}</Text>
            </View>
            {topCat && (
              <View style={styles.stat}>
                <Text style={styles.statLabel}>top category</Text>
                <Text style={[styles.statVal, { color: colors.neonGreen }]}>
                  {topCat.category.split(' ')[0]}
                </Text>
              </View>
            )}
            <View style={styles.stat}>
              <Text style={styles.statLabel}>daily avg</Text>
              <Text style={styles.statVal}>
                {formatCurrency(Math.round(monthlyTotal / 14))}
              </Text>
            </View>
          </View>
        </View>

        {/* Alerts */}
        <AlertBanner alerts={alerts} />

        {/* Chart */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Last 7 days</Text>
          <SpendingChart dailyTotals={dailyTotals} />
        </View>

        {/* Category breakdown */}
        {categoryBreakdown.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Breakdown</Text>
            {categoryBreakdown.slice(0, 4).map(cat => {
              const catColor = colors.category[cat.category] || '#555';
              const pct = monthlyTotal > 0 ? (cat.total / monthlyTotal) * 100 : 0;
              return (
                <View key={cat.category} style={styles.barRow}>
                  <Text style={styles.barLabel}>{cat.category.split(' ')[0]}</Text>
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { width: `${pct}%`, backgroundColor: catColor }]} />
                  </View>
                  <Text style={styles.barAmt}>{formatCurrency(cat.total)}</Text>
                </View>
              );
            })}
          </View>
        )}

        {/* Recent transactions */}
        <Text style={styles.sectionTitle}>Recent</Text>
        {recent.map(txn => (
          <TransactionCard key={txn.id} transaction={txn} />
        ))}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:    { flex: 1, backgroundColor: '#080808' },
  scroll:  { flex: 1 },
  content: { padding: spacing.lg, paddingBottom: 100 },
  header:  { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: spacing.xl },
  greeting:{ fontSize: 20, fontWeight: '600', color: '#e5e5e5' },
  month:   { fontSize: 13, color: '#555' },
  card: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.08)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    marginBottom:     spacing.md,
  },
  cardNeon: {
    borderColor: 'rgba(0,255,136,0.2)',
  },
  cardLabel:  { fontSize: 11, color: '#555', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: 8 },
  bigAmount:  { fontSize: 38, fontWeight: '600', color: '#e5e5e5', letterSpacing: -1 },
  statRow:    { flexDirection: 'row', gap: spacing.xl, marginTop: spacing.lg },
  stat:       {},
  statLabel:  { fontSize: 10, color: '#555', textTransform: 'uppercase', letterSpacing: 0.6 },
  statVal:    { fontSize: 16, fontWeight: '500', color: '#e5e5e5', marginTop: 2 },
  sectionTitle:{ fontSize: 11, color: '#555', letterSpacing: 0.8, textTransform: 'uppercase', marginBottom: spacing.md },
  barRow:     { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 10 },
  barLabel:   { fontSize: 12, color: '#888', width: 60 },
  barTrack:   { flex: 1, height: 3, backgroundColor: 'rgba(255,255,255,0.06)', borderRadius: 2, overflow: 'hidden' },
  barFill:    { height: 3, borderRadius: 2 },
  barAmt:     { fontSize: 11, color: '#555', width: 52, textAlign: 'right' },
});