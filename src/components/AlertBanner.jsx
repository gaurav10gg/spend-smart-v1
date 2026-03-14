import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../utils/theme';

export default function AlertBanner({ alerts = [] }) {
  if (!alerts.length) return null;

  return (
    <View style={styles.wrap}>
      {alerts.map(alert => (
        <View key={alert.category} style={[
          styles.banner,
          alert.status === 'exceeded' ? styles.exceeded : styles.warning
        ]}>
          <Text style={styles.icon}>
            {alert.status === 'exceeded' ? '⚠' : '○'}
          </Text>
          <Text style={styles.text}>
            {alert.status === 'exceeded'
              ? `${alert.category} budget exceeded by ₹${Math.round(alert.spent - alert.limit)}`
              : `${alert.category} is at ${alert.percent}% of budget`
            }
          </Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { gap: spacing.sm, marginBottom: spacing.md },
  banner: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:            8,
    padding:        spacing.md,
    borderWidth:    1,
    borderRadius:   radius.md,
  },
  exceeded: {
    backgroundColor: `${colors.neonRed}10`,
    borderColor:     `${colors.neonRed}30`,
  },
  warning: {
    backgroundColor: `${colors.neonAmber}10`,
    borderColor:     `${colors.neonAmber}30`,
  },
  icon: { fontSize: 14, color: '#e5e5e5' },
  text: { fontSize: 12, color: '#888', flex: 1 },
});