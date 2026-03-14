import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, spacing } from '../utils/theme';
import { formatCompact } from '../utils/formatCurrency';

const WIDTH = Dimensions.get('window').width - 64;

export default function SpendingChart({ dailyTotals = [] }) {
  if (!dailyTotals.length) return null;

  const max    = Math.max(...dailyTotals.map(d => d.total), 1);
  const last7  = dailyTotals.slice(-7);

  return (
    <View style={styles.wrap}>
      <View style={styles.bars}>
        {last7.map((day, i) => {
          const height = Math.max((day.total / max) * 80, 4);
          const isToday = i === last7.length - 1;
          return (
            <View key={day.date} style={styles.barCol}>
              <Text style={styles.barAmt}>
                {day.total > 0 ? formatCompact(day.total) : ''}
              </Text>
              <View style={styles.barTrack}>
                <View style={[
                  styles.barFill,
                  { height, backgroundColor: isToday ? colors.neonGreen : 'rgba(255,255,255,0.12)' }
                ]} />
              </View>
              <Text style={styles.barLabel}>
                {new Date(day.date).toLocaleDateString('en-IN', { weekday: 'narrow' })}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginVertical: spacing.md },
  bars: {
    flexDirection:  'row',
    alignItems:     'flex-end',
    justifyContent: 'space-between',
    gap:             8,
    height:          120,
  },
  barCol: {
    flex:       1,
    alignItems: 'center',
    gap:         4,
  },
  barAmt: {
    fontSize: 9,
    color:   '#555',
  },
  barTrack: {
    flex:            1,
    width:           '100%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius:     4,
    justifyContent:  'flex-end',
  },
  barFill: {
    width:        '100%',
    borderRadius:  4,
  },
  barLabel: {
    fontSize: 10,
    color:   '#555',
  },
});