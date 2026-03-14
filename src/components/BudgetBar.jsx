import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../utils/theme';
import { formatCurrency } from '../utils/formatCurrency';

export default function BudgetBar({ category, spent, limit, percent, status }) {
  const catColor = colors.category[category] || '#555';
  const barColor = status === 'exceeded' ? colors.neonRed
                 : status === 'warning'  ? colors.neonAmber
                 : catColor;

  return (
    <View style={styles.wrap}>
      <View style={styles.row}>
        <Text style={styles.category}>{category}</Text>
        <Text style={styles.amounts}>
          <Text style={{ color: barColor }}>{formatCurrency(spent)}</Text>
          <Text style={styles.limit}> / {formatCurrency(limit)}</Text>
        </Text>
      </View>
      <View style={styles.track}>
        <View style={[
          styles.fill,
          {
            width:           `${Math.min(percent, 100)}%`,
            backgroundColor: barColor,
          }
        ]} />
      </View>
      <Text style={[styles.percent, { color: barColor }]}>{percent}%</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginBottom: spacing.lg,
  },
  row: {
    flexDirection:  'row',
    justifyContent: 'space-between',
    marginBottom:    6,
  },
  category: {
    fontSize:   13,
    fontWeight: '500',
    color:     '#e5e5e5',
  },
  amounts: {
    fontSize: 12,
  },
  limit: {
    color: '#555',
  },
  track: {
    height:          4,
    backgroundColor: 'rgba(255,255,255,0.06)',
    borderRadius:     2,
    overflow:        'hidden',
  },
  fill: {
    height:       4,
    borderRadius:  2,
  },
  percent: {
    fontSize:  10,
    marginTop:  4,
    textAlign: 'right',
  },
});