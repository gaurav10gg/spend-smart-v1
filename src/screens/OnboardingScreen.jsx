import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  TouchableOpacity, AppState,
} from 'react-native';
import { colors, spacing, radius, fs } from '../utils/theme';

export default function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(0);

  const STEPS = [
    {
      icon:   '💸',
      title:  'Track every UPI payment',
      desc:   'SpendSmart automatically logs every payment you make via GPay or PhonePe — online and offline.',
      btn:    'Get started',
      action: () => setStep(1),
    },
    {
      icon:   '📤',
      title:  'Share receipts to log',
      desc:   'After paying on GPay, tap Share and select SpendSmart. We instantly log the merchant, amount and category.',
      btn:    'Got it',
      action: () => setStep(2),
    },
    {
      icon:   '📷',
      title:  'Scan QR for offline payments',
      desc:   'At any shop or restaurant, scan their UPI QR with SpendSmart instead of GPay. We log it and forward the payment.',
      btn:    'Start tracking',
      action: onComplete,
    },
  ];

  const current = STEPS[step];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.wrap}>

        <View style={styles.dots}>
          {STEPS.map((_, i) => (
            <View key={i} style={[styles.dot, i === step && styles.dotActive]} />
          ))}
        </View>

        <View style={styles.content}>
          <Text style={styles.icon}>{current.icon}</Text>
          <Text style={styles.title}>{current.title}</Text>
          <Text style={styles.desc}>{current.desc}</Text>
        </View>

        <TouchableOpacity style={styles.btn} onPress={current.action}>
          <Text style={styles.btnText}>{current.btn}</Text>
        </TouchableOpacity>

        {step < STEPS.length - 1 && (
          <TouchableOpacity style={styles.skipBtn} onPress={onComplete}>
            <Text style={styles.skipText}>Skip</Text>
          </TouchableOpacity>
        )}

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
    flex:           1,
    padding:        spacing.xl,
    justifyContent: 'space-between',
  },
  dots: {
    flexDirection: 'row',
    gap:            8,
    paddingTop:    spacing.lg,
  },
  dot: {
    width:           8,
    height:          8,
    borderRadius:    99,
    backgroundColor: '#333',
  },
  dotActive: {
    backgroundColor: colors.neonGreen,
    width:           24,
  },
  content: {
    flex:           1,
    justifyContent: 'center',
    alignItems:     'center',
    gap:            spacing.lg,
  },
  icon: {
    fontSize: 72,
  },
  title: {
    fontSize:      fs(26),
    fontWeight:   '700',
    color:        '#f0f0f0',
    textAlign:     'center',
    letterSpacing: -0.5,
    lineHeight:    fs(34),
  },
  desc: {
    fontSize:          fs(15),
    color:            '#888',
    textAlign:         'center',
    lineHeight:        fs(24),
    paddingHorizontal: spacing.sm,
  },
  btn: {
    backgroundColor: colors.neonGreen,
    borderRadius:     radius.lg,
    padding:          spacing.lg,
    alignItems:      'center',
    marginBottom:     spacing.sm,
  },
  btnText: {
    fontSize:   fs(16),
    fontWeight: '700',
    color:     '#000',
  },
  skipBtn: {
    padding:    spacing.md,
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  skipText: {
    fontSize: fs(14),
    color:   '#555',
  },
});