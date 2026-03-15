// TransactionCard.jsx — fixed text sizes for real devices
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius, fs } from '../utils/theme';
import { formatCurrency }  from '../utils/formatCurrency';
import { formatDateTime }  from '../utils/formatDate';

const EMOJI_MAP = {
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

export default function TransactionCard({ transaction, onPress, onLongPress }) {
  const catColor = colors.category[transaction.category] || '#555';
  const emoji    = EMOJI_MAP[transaction.category] || '📦';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      onLongPress={onLongPress}
      activeOpacity={0.65}
    >
      <View style={[styles.icon, {
        backgroundColor: `${catColor}12`,
        borderColor:     `${catColor}28`,
      }]}>
        <Text style={styles.emoji}>{emoji}</Text>
      </View>

      <View style={styles.middle}>
        <Text style={styles.name} numberOfLines={1}>
          {transaction.merchant_name || 'Unknown merchant'}
        </Text>
        <View style={styles.row}>
          <View style={[styles.pill, {
            backgroundColor: `${catColor}10`,
            borderColor:     `${catColor}28`,
          }]}>
            <Text style={[styles.pillText, { color: catColor }]}>
              {transaction.category || 'Others'}
            </Text>
          </View>
          <Text style={styles.time}>
            {formatDateTime(transaction.timestamp)}
          </Text>
        </View>
      </View>

      <View style={styles.right}>
        <Text style={styles.amount}>
          −{formatCurrency(transaction.amount)}
        </Text>
        <Text style={[styles.source, { color: transaction.source === 'qr' ? colors.neonGreen : colors.neonBlue }]}>
          {transaction.source === 'qr' ? 'QR' : 'UPI'}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection:   'row',
    alignItems:      'center',
    gap:              spacing.md,
    padding:          spacing.md,
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.07)',
    borderRadius:     radius.lg,
    marginBottom:     spacing.sm,
  },
  icon: {
    width:           44,
    height:          44,
    borderRadius:    12,
    borderWidth:      1,
    alignItems:      'center',
    justifyContent:  'center',
    flexShrink:       0,
  },
  emoji: {
    fontSize: 20,
  },
  middle: {
    flex:        1,
    gap:          5,
  },
  name: {
    fontSize:   fs(14),
    fontWeight: '500',
    color:     '#f0f0f0',
  },
  row: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:            8,
    flexWrap:      'wrap',
  },
  pill: {
    borderWidth:       1,
    borderRadius:      99,
    paddingHorizontal: 8,
    paddingVertical:   3,
  },
  pillText: {
    fontSize:   fs(11),
    fontWeight: '500',
  },
  time: {
    fontSize: fs(11),
    color:   '#555',
  },
  right: {
    alignItems: 'flex-end',
    gap:         4,
  },
  amount: {
    fontSize:   fs(15),
    fontWeight: '600',
    color:     '#f0f0f0',
  },
  source: {
    fontSize:   fs(10),
    fontWeight: '500',
  },
});