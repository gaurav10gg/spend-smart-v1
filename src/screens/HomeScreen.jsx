// HomeScreen.jsx — fixed text sizes, better layout, real device ready
import React from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, RefreshControl, Dimensions,
} from 'react-native';
import { colors, spacing, radius, fs } from '../utils/theme';
import { useAnalytics }    from '../hooks/useAnalytics';
import { useTransactions } from '../hooks/useTransactions';
import { useBudgetAlerts } from '../hooks/useBudgets';
import { formatCurrency }  from '../utils/formatCurrency';
import TransactionCard     from '../components/TransactionCard';
import SpendingChart       from '../components/SpendingChart';
import AlertBanner         from '../components/AlertBanner';

const SCREEN_WIDTH = Dimensions.get('window').width;

export default function HomeScreen() {
  const {
    monthlyTotal, categoryBreakdown,
    dailyTotals, loading: aLoading,
    refresh: refreshAnalytics,
  } = useAnalytics();

  const { transactions, loading: tLoading, refresh: refreshTxns } = useTransactions();
  const { alerts } = useBudgetAlerts();

  const refreshing = aLoading || tLoading;
  const onRefresh  = () => { refreshAnalytics(); refreshTxns(); };
  const recent     = transactions.slice(0, 6);
  const topCat     = categoryBreakdown[0];
  const dailyAvg   = transactions.length > 0
    ? Math.round(monthlyTotal / Math.min(new Date().getDate(), 30))
    : 0;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.neonGreen}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.appName}>SpendSmart</Text>
            <Text style={styles.subtitle}>
              {new Date().toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}
            </Text>
          </View>
          <View style={styles.liveBadge}>
            <View style={styles.liveDot} />
            <Text style={styles.liveText}>Live</Text>
          </View>
        </View>

        {/* Main spend card */}
        <View style={styles.mainCard}>
          <Text style={styles.mainLabel}>Spent this month</Text>
          <Text style={styles.mainAmount}>{formatCurrency(monthlyTotal)}</Text>

          <View style={styles.divider} />

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{transactions.length}</Text>
              <Text style={styles.statLabel}>Payments</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={[styles.statValue, { color: colors.neonGreen }]}>
                {topCat ? topCat.category.split(' ')[0] : '—'}
              </Text>
              <Text style={styles.statLabel}>Top category</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Text style={styles.statValue}>{formatCurrency(dailyAvg)}</Text>
              <Text style={styles.statLabel}>Daily avg</Text>
            </View>
          </View>
        </View>

        {/* Alerts */}
        {alerts.length > 0 && <AlertBanner alerts={alerts} />}

        {/* Chart card */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Last 7 days</Text>
          <SpendingChart dailyTotals={dailyTotals} />
        </View>

        {/* Category breakdown */}
        {categoryBreakdown.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>Breakdown</Text>
            <View style={styles.breakdownList}>
              {categoryBreakdown.slice(0, 5).map(cat => {
                const catColor = colors.category[cat.category] || '#555';
                const pct = monthlyTotal > 0
                  ? Math.round((cat.total / monthlyTotal) * 100)
                  : 0;
                return (
                  <View key={cat.category} style={styles.breakdownRow}>
                    <View style={[styles.catDot, { backgroundColor: catColor }]} />
                    <Text style={styles.catName} numberOfLines={1}>
                      {cat.category}
                    </Text>
                    <View style={styles.barWrap}>
                      <View style={styles.barTrack}>
                        <View style={[
                          styles.barFill,
                          { width: `${pct}%`, backgroundColor: catColor }
                        ]} />
                      </View>
                    </View>
                    <Text style={styles.catPct}>{pct}%</Text>
                    <Text style={styles.catAmt}>{formatCurrency(cat.total)}</Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Recent transactions */}
        <View style={styles.recentHeader}>
          <Text style={styles.cardTitle}>Recent</Text>
          <Text style={styles.recentCount}>{transactions.length} total</Text>
        </View>

        {recent.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyTitle}>No transactions yet</Text>
            <Text style={styles.emptySubtitle}>
              Scan a QR code or pay online through SpendSmart to start tracking
            </Text>
          </View>
        ) : (
          recent.map(txn => (
            <TransactionCard key={txn.id} transaction={txn} />
          ))
        )}

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex:            1,
    backgroundColor: '#080808',
  },
  scroll: { flex: 1 },
  content: {
    padding:       spacing.lg,
    paddingBottom: 120,
  },

  // Header
  header: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginBottom:   spacing.xl,
    paddingTop:     spacing.sm,
  },
  appName: {
    fontSize:   fs(22),
    fontWeight: '700',
    color:     '#f0f0f0',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize:  fs(13),
    color:    '#555',
    marginTop:  2,
  },
  liveBadge: {
    flexDirection:   'row',
    alignItems:      'center',
    gap:              5,
    backgroundColor: 'rgba(0,255,136,0.08)',
    borderWidth:      1,
    borderColor:     'rgba(0,255,136,0.2)',
    borderRadius:     99,
    paddingHorizontal: 10,
    paddingVertical:    5,
  },
  liveDot: {
    width:           6,
    height:          6,
    borderRadius:    3,
    backgroundColor: colors.neonGreen,
  },
  liveText: {
    fontSize:   fs(11),
    color:     colors.neonGreen,
    fontWeight: '500',
  },

  // Main card
  mainCard: {
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderWidth:      1,
    borderColor:     'rgba(0,255,136,0.25)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    marginBottom:     spacing.md,
  },
  mainLabel: {
    fontSize:      fs(12),
    color:        '#666',
    textTransform: 'uppercase',
    letterSpacing:  0.8,
    marginBottom:   spacing.sm,
  },
  mainAmount: {
    fontSize:      fs(44),
    fontWeight:   '700',
    color:        '#f0f0f0',
    letterSpacing: -2,
    lineHeight:    fs(50),
  },
  divider: {
    height:          1,
    backgroundColor: 'rgba(255,255,255,0.07)',
    marginVertical:  spacing.lg,
  },
  statsRow: {
    flexDirection: 'row',
    alignItems:    'center',
  },
  stat: {
    flex:       1,
    alignItems: 'center',
  },
  statValue: {
    fontSize:   fs(16),
    fontWeight: '600',
    color:     '#f0f0f0',
    marginBottom: 3,
  },
  statLabel: {
    fontSize: fs(11),
    color:   '#555',
  },
  statDivider: {
    width:           1,
    height:          30,
    backgroundColor: 'rgba(255,255,255,0.07)',
  },

  // Generic card
  card: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.08)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    marginBottom:     spacing.md,
  },
  cardTitle: {
    fontSize:      fs(11),
    color:        '#666',
    textTransform: 'uppercase',
    letterSpacing:  0.8,
    marginBottom:   spacing.md,
  },

  // Breakdown
  breakdownList: { gap: spacing.md },
  breakdownRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:            10,
  },
  catDot: {
    width:        7,
    height:       7,
    borderRadius: 99,
    flexShrink:   0,
  },
  catName: {
    fontSize: fs(12),
    color:   '#999',
    width:    90,
  },
  barWrap: { flex: 1 },
  barTrack: {
    height:          5,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius:     99,
    overflow:        'hidden',
  },
  barFill: {
    height:       5,
    borderRadius:  99,
  },
  catPct: {
    fontSize: fs(11),
    color:   '#555',
    width:    28,
    textAlign: 'right',
  },
  catAmt: {
    fontSize:  fs(12),
    color:    '#888',
    width:     62,
    textAlign: 'right',
  },

  // Recent
  recentHeader: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    alignItems:     'center',
    marginBottom:   spacing.md,
  },
  recentCount: {
    fontSize: fs(12),
    color:   '#555',
  },

  // Empty state
  emptyState: {
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.06)',
    borderRadius:     radius.xl,
    padding:          spacing.xxl,
    alignItems:      'center',
  },
  emptyTitle: {
    fontSize:   fs(16),
    fontWeight: '500',
    color:     '#888',
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    fontSize:  fs(13),
    color:    '#555',
    textAlign: 'center',
    lineHeight: fs(20),
  },
});