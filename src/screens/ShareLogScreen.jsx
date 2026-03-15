// ShareLogScreen.jsx
// Shown when user shares a GPay receipt to SpendSmart
import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  TouchableOpacity, ActivityIndicator, Alert,
} from 'react-native';
import { colors, spacing, radius, fs } from '../utils/theme';
import { classifyMerchant }  from '../core/categoryClassifier';
import { insertTransaction } from '../db/transactions';
import { formatCurrency }    from '../utils/formatCurrency';

export default function ShareLogScreen({ payment, onDone }) {
  const [category, setCategory] = useState('Others');
  const [saving,   setSaving]   = useState(false);
  const [classified, setClassified] = useState(false);

  useEffect(() => {
    classifyOnMount();
  }, []);

  const classifyOnMount = async () => {
    try {
      const vpa = payment.upiId || payment.merchant.toLowerCase().replace(/\s/g, '') + '@upi';
      const cat = await classifyMerchant(vpa, payment.merchant);
      setCategory(cat);
      setClassified(true);
    } catch {
      setClassified(true);
    }
  };

  const onSave = async () => {
    try {
      setSaving(true);
      const vpa = payment.upiId || payment.merchant.toLowerCase().replace(/\s/g, '') + '@upi';

      await insertTransaction({
        vpa,
        merchant_name: payment.merchant,
        amount:        payment.amount,
        category,
        timestamp:     payment.timestamp,
        source:        'share',
        note:          'Logged via GPay share',
        raw_upi:       '',
      });

      onDone();
    } catch (e) {
      setSaving(false);
      Alert.alert('Error', e.message);
    }
  };

  const catColor = colors.category[category] || '#555';

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>

        <Text style={styles.title}>Log this payment?</Text>
        <Text style={styles.sub}>Detected from your GPay receipt</Text>

        {/* Payment card */}
        <View style={styles.card}>
          <Text style={styles.cardLabel}>Merchant</Text>
          <Text style={styles.merchantName}>{payment.merchant}</Text>
          {payment.upiId && (
            <Text style={styles.upiId}>{payment.upiId}</Text>
          )}
        </View>

        <View style={styles.amountCard}>
          <Text style={styles.cardLabel}>Amount</Text>
          <Text style={styles.amount}>{formatCurrency(payment.amount)}</Text>
        </View>

        {/* Category */}
        <View style={styles.catCard}>
          <Text style={styles.cardLabel}>Category</Text>
          {classified ? (
            <View style={[styles.catBadge, {
              backgroundColor: `${catColor}12`,
              borderColor:     `${catColor}30`,
            }]}>
              <Text style={[styles.catText, { color: catColor }]}>
                {category}
              </Text>
            </View>
          ) : (
            <ActivityIndicator color={colors.neonGreen} size="small" />
          )}
        </View>

        {/* Buttons */}
        <TouchableOpacity
          style={[styles.saveBtn, saving && { opacity: 0.6 }]}
          onPress={onSave}
          disabled={saving || !classified}
        >
          {saving
            ? <ActivityIndicator color="#000" size="small" />
            : <Text style={styles.saveBtnText}>Save transaction</Text>
          }
        </TouchableOpacity>

        <TouchableOpacity style={styles.skipBtn} onPress={onDone}>
          <Text style={styles.skipText}>Skip — don't log this</Text>
        </TouchableOpacity>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex:            1,
    backgroundColor: '#080808',
  },
  wrap: {
    flex:    1,
    padding: spacing.xl,
    justifyContent: 'center',
    gap:     spacing.md,
  },
  title: {
    fontSize:   fs(26),
    fontWeight: '700',
    color:     '#f0f0f0',
    textAlign:  'center',
    letterSpacing: -0.5,
  },
  sub: {
    fontSize:  fs(13),
    color:    '#555',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  card: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.08)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    gap:              spacing.xs,
  },
  amountCard: {
    backgroundColor: 'rgba(0,255,136,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(0,255,136,0.15)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    gap:              spacing.xs,
  },
  catCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.08)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    gap:              spacing.md,
  },
  cardLabel: {
    fontSize:      fs(11),
    color:        '#555',
    textTransform: 'uppercase',
    letterSpacing:  0.8,
  },
  merchantName: {
    fontSize:   fs(20),
    fontWeight: '600',
    color:     '#f0f0f0',
  },
  upiId: {
    fontSize: fs(12),
    color:   '#444',
  },
  amount: {
    fontSize:   fs(36),
    fontWeight: '700',
    color:     colors.neonGreen,
    letterSpacing: -1,
  },
  catBadge: {
    borderWidth:       1,
    borderRadius:      99,
    paddingHorizontal: 14,
    paddingVertical:    6,
    alignSelf:        'flex-start',
  },
  catText: {
    fontSize:   fs(14),
    fontWeight: '500',
  },
  saveBtn: {
    backgroundColor: colors.neonGreen,
    borderRadius:     radius.lg,
    padding:          spacing.lg,
    alignItems:      'center',
    marginTop:        spacing.sm,
  },
  saveBtnText: {
    fontSize:   fs(16),
    fontWeight: '700',
    color:     '#000',
  },
  skipBtn: {
    padding:    spacing.md,
    alignItems: 'center',
  },
  skipText: {
    fontSize: fs(14),
    color:   '#555',
  },
});