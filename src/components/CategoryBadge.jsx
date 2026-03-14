import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../utils/theme';

export default function CategoryBadge({ category, size = 'sm' }) {
  const color = colors.category[category] || '#555';
  const isLg  = size === 'lg';

  return (
    <View style={[
      styles.pill,
      { backgroundColor: `${color}12`, borderColor: `${color}25` },
      isLg && styles.pillLg,
    ]}>
      <Text style={[styles.text, { color }, isLg && styles.textLg]}>
        {category || 'Others'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  pill: {
    borderWidth:       1,
    borderRadius:      99,
    paddingHorizontal: 8,
    paddingVertical:   3,
    alignSelf:        'flex-start',
  },
  pillLg: {
    paddingHorizontal: 12,
    paddingVertical:    5,
  },
  text: {
    fontSize:   10,
    fontWeight: '500',
  },
  textLg: {
    fontSize: 13,
  },
});