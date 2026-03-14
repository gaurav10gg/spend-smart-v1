import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../utils/theme';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDateTime } from '../utils/formatDate';

export default function TransactionCard({ transaction, onPress, onLongPress }) {
  const catColor = colors.category[transaction.category] || '#555';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconWrap, { backgroundColor: `${catColor}12`, borderColor: `${catColor}25` }]}>
        <Text style={styles.iconText}>
          {getCategoryEmoji(transaction.category)}
        </Text>
      </View>

      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {transaction.merchant_name || 'Unknown'}
        </Text>
        <View style={styles.row}>
          <View style={[styles.pill, { backgroundColor: `${catColor}12`, borderColor: `${catColor}25` }]}>
            <Text style={[styles.pillText, { color: catColor }]}>
              {transaction.category || 'Others'}
            </Text>
          </View>
          <Text style={styles.time}>
            {formatDateTime(transaction.timestamp)}
          </Text>
        </View>
      </View>

      <Text style={styles.amount}>
        -{formatCurrency(transaction.amount)}
      </Text>
    </TouchableOpacity>
  );
}

function getCategoryEmoji(category) {
  const map = {
    'Food & Dining':    '🍔',
    'Transport':        '🚗',
    'Shopping':         '🛍️',
    'Groceries':        '🛒',
    'Entertainment':    '🎬',
    'Subscriptions':    '📱',
    'Medical':          '💊',
    'Education':        '📚',
    'Utilities & Bills':'⚡',
    'Travel':           '✈️',
    'EMI & Finance':    '🏦',
    'Others':           '📦',
  };
  return map[category] || '📦';
}

const styles = StyleSheet.create({
  card: {
    flexDirection:   'row',
    alignItems:      'center',
    gap:              spacing.md,
    padding:          spacing.md,
    backgroundColor: 'rgba(255,255,255,0.03)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.06)',
    borderRadius:     radius.lg,
    marginBottom:     spacing.sm,
  },
  iconWrap: {
    width:           38,
    height:          38,
    borderRadius:    10,
    borderWidth:      1,
    alignItems:      'center',
    justifyContent:  'center',
  },
  iconText: { fontSize: 16 },
  info: { flex: 1 },
  name: {
    fontSize:   13,
    fontWeight: '500',
    color:     '#e5e5e5',
    marginBottom: 4,
  },
  row: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:            8,
  },
  pill: {
    borderWidth:      1,
    borderRadius:     99,
    paddingHorizontal: 7,
    paddingVertical:   2,
  },
  pillText: {
    fontSize: 10,
    fontWeight: '500',
  },
  time: {
    fontSize: 10,
    color:   '#444',
  },
  amount: {
    fontSize:   14,
    fontWeight: '600',
    color:     '#e5e5e5',
  },
});