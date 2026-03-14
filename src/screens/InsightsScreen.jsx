import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, TouchableOpacity, ActivityIndicator,
} from 'react-native';
import { colors, spacing, radius } from '../utils/theme';
import { useAnalytics }   from '../hooks/useAnalytics';
import { generateInsights } from '../ai/geminiClient';
import { formatCurrency }   from '../utils/formatCurrency';

export default function InsightsScreen() {
  const { monthlyTotal, categoryBreakdown, topMerchants } = useAnalytics();
  const [insight,  setInsight]  = useState('');
  const [loading,  setLoading]  = useState(false);

  const fetchInsights = async () => {
    try {
      setLoading(true);
      const text = await generateInsights({
        totalSpent:        monthlyTotal,
        categoryBreakdown,
        topMerchants,
        monthBudget:       null,
      });
      setInsight(text);
    } catch (e) {
      setInsight('Could not load insights. Check your connection.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>AI Insights</Text>
        <Text style={styles.sub}>Powered by Gemini</Text>

        {/* Insight card */}
        <View style={[styles.card, styles.cardNeon]}>
          {insight ? (
            <Text style={styles.insightText}>{insight}</Text>
          ) : (
            <Text style={styles.placeholder}>
              Tap below to get personalized insights based on your spending this month.
            </Text>
          )}
          <TouchableOpacity
            style={styles.btn}
            onPress={fetchInsights}
            disabled={loading}
          >
            {loading
              ? <ActivityIndicator color={colors.neonGreen} size="small" />
              : <Text style={styles.btnText}>
                  {insight ? 'Refresh insights' : 'Get insights'}
                </Text>
            }
          </TouchableOpacity>
        </View>

        {/* Top merchants */}
        {topMerchants.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Top merchants</Text>
            {topMerchants.map((m, i) => (
              <View key={m.merchant_name} style={styles.merchantRow}>
                <Text style={styles.rank}>{i + 1}</Text>
                <Text style={styles.merchantName}>{m.merchant_name}</Text>
                <Text style={styles.merchantAmt}>{formatCurrency(m.total)}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Category breakdown */}
        {categoryBreakdown.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Category breakdown</Text>
            {categoryBreakdown.map(cat => {
              const catColor = colors.category[cat.category] || '#555';
              const pct = monthlyTotal > 0 ? Math.round((cat.total / monthlyTotal) * 100) : 0;
              return (
                <View key={cat.category} style={styles.catRow}>
                  <View style={[styles.dot, { backgroundColor: catColor }]} />
                  <Text style={styles.catName}>{cat.category}</Text>
                  <Text style={styles.catPct}>{pct}%</Text>
                  <Text style={styles.catAmt}>{formatCurrency(cat.total)}</Text>
                </View>
              );
            })}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:         { flex: 1, backgroundColor: '#080808' },
  content:      { padding: spacing.lg, paddingBottom: 100 },
  title:        { fontSize: 22, fontWeight: '600', color: '#e5e5e5', marginBottom: 4 },
  sub:          { fontSize: 13, color: '#555', marginBottom: spacing.xl },
  card:         { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', borderRadius: radius.xl, padding: spacing.xl, marginBottom: spacing.md },
  cardNeon:     { borderColor: 'rgba(0,255,136,0.2)' },
  sectionTitle: { fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: spacing.lg },
  placeholder:  { fontSize: 14, color: '#555', lineHeight: 22, marginBottom: spacing.lg },
  insightText:  { fontSize: 14, color: '#888', lineHeight: 22, marginBottom: spacing.lg },
  btn:          { backgroundColor: 'rgba(0,255,136,0.1)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.25)', borderRadius: radius.md, padding: spacing.md, alignItems: 'center' },
  btnText:      { color: colors.neonGreen, fontSize: 13, fontWeight: '500' },
  merchantRow:  { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)' },
  rank:         { fontSize: 11, color: '#444', width: 16 },
  merchantName: { flex: 1, fontSize: 13, color: '#e5e5e5' },
  merchantAmt:  { fontSize: 13, fontWeight: '500', color: '#888' },
  catRow:       { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 7, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)' },
  dot:          { width: 6, height: 6, borderRadius: 3 },
  catName:      { flex: 1, fontSize: 13, color: '#888' },
  catPct:       { fontSize: 12, color: '#555', width: 36, textAlign: 'right' },
  catAmt:       { fontSize: 12, color: '#555', width: 70, textAlign: 'right' },
});