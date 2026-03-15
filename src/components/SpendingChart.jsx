// SpendingChart.jsx — fixed for real devices
import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { colors, fs, spacing } from '../utils/theme';
import { formatCompact } from '../utils/formatCurrency';

const SCREEN_WIDTH = Dimensions.get('window').width;
const CHART_HEIGHT = 100;

export default function SpendingChart({ dailyTotals = [] }) {
  if (!dailyTotals.length) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>No data yet — make a payment to get started</Text>
      </View>
    );
  }

  const last7  = dailyTotals.slice(-7);
  const max    = Math.max(...last7.map(d => d.total), 1);

  return (
    <View style={styles.wrap}>
      <View style={styles.bars}>
        {last7.map((day, i) => {
          const fillHeight = Math.max((day.total / max) * CHART_HEIGHT, 6);
          const isToday    = i === last7.length - 1;
          const dayName    = new Date(day.date).toLocaleDateString('en-IN', { weekday: 'narrow' });

          return (
            <View key={day.date} style={styles.barCol}>
              {day.total > 0 && (
                <Text style={styles.barAmt}>{formatCompact(day.total)}</Text>
              )}
              <View style={[styles.barTrack, { height: CHART_HEIGHT }]}>
                <View style={[
                  styles.barFill,
                  {
                    height:          fillHeight,
                    backgroundColor: isToday
                      ? colors.neonGreen
                      : 'rgba(255,255,255,0.15)',
                  }
                ]} />
              </View>
              <Text style={[styles.dayLabel, isToday && styles.dayLabelActive]}>
                {dayName}
              </Text>
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    marginTop: spacing.md,
  },
  bars: {
    flexDirection:  'row',
    alignItems:     'flex-end',
    justifyContent: 'space-between',
    gap:             6,
    paddingBottom:   4,
  },
  barCol: {
    flex:       1,
    alignItems: 'center',
    gap:         6,
  },
  barAmt: {
    fontSize: fs(9),
    color:   '#666',
  },
  barTrack: {
    width:           '100%',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius:     6,
    justifyContent:  'flex-end',
    overflow:        'hidden',
  },
  barFill: {
    width:        '100%',
    borderRadius:  6,
  },
  dayLabel: {
    fontSize: fs(11),
    color:   '#555',
  },
  dayLabelActive: {
    color: colors.neonGreen,
  },
  empty: {
    paddingVertical: spacing.xl,
    alignItems:     'center',
  },
  emptyText: {
    fontSize: fs(13),
    color:   '#555',
    textAlign: 'center',
  },
});