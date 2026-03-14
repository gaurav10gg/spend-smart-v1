import React, { useState } from 'react';
import {
  View, Text, ScrollView, StyleSheet,
  SafeAreaView, TextInput, TouchableOpacity, Alert,
} from 'react-native';
import { colors, spacing, radius } from '../utils/theme';
import { useBudgets, useBudgetStatus } from '../hooks/useBudgets';
import BudgetBar   from '../components/BudgetBar';
import CATEGORIES  from '../data/categories';

export default function BudgetScreen() {
  const { saveBudget }    = useBudgets();
  const { status }        = useBudgetStatus();
  const [editing, setEditing] = useState(null);
  const [amount, setAmount]   = useState('');

  const onSave = async (category) => {
    if (!amount || isNaN(amount)) {
      Alert.alert('Enter a valid amount');
      return;
    }
    await saveBudget(category, parseFloat(amount));
    setEditing(null);
    setAmount('');
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Budgets</Text>
        <Text style={styles.sub}>Set monthly limits per category</Text>

        {/* Active budgets */}
        {status.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>This month</Text>
            {status.map(s => (
              <BudgetBar key={s.category} {...s} />
            ))}
          </View>
        )}

        {/* Set budgets */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Set limits</Text>
          {CATEGORIES.map(cat => (
            <View key={cat.name} style={styles.catRow}>
              <Text style={styles.catName}>{cat.icon} {cat.name}</Text>
              {editing === cat.name ? (
                <View style={styles.inputRow}>
                  <Text style={styles.rupee}>₹</Text>
                  <TextInput
                    style={styles.input}
                    value={amount}
                    onChangeText={setAmount}
                    keyboardType="numeric"
                    placeholder="amount"
                    placeholderTextColor="#444"
                    autoFocus
                  />
                  <TouchableOpacity onPress={() => onSave(cat.name)} style={styles.saveBtn}>
                    <Text style={styles.saveBtnText}>Save</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => setEditing(null)}>
                    <Text style={styles.cancelText}>✕</Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity onPress={() => { setEditing(cat.name); setAmount(''); }} style={styles.setBtn}>
                  <Text style={styles.setBtnText}>Set</Text>
                </TouchableOpacity>
              )}
            </View>
          ))}
        </View>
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
  sectionTitle: { fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: spacing.lg },
  catRow:       { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: 'rgba(255,255,255,0.04)' },
  catName:      { fontSize: 13, color: '#888' },
  setBtn:       { borderWidth: 1, borderColor: 'rgba(255,255,255,0.1)', borderRadius: 8, paddingHorizontal: 12, paddingVertical: 4 },
  setBtnText:   { fontSize: 12, color: '#555' },
  inputRow:     { flexDirection: 'row', alignItems: 'center', gap: 6 },
  rupee:        { fontSize: 14, color: colors.neonGreen },
  input:        { backgroundColor: 'rgba(255,255,255,0.06)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.2)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4, color: '#e5e5e5', fontSize: 13, width: 80 },
  saveBtn:      { backgroundColor: 'rgba(0,255,136,0.12)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.3)', borderRadius: 8, paddingHorizontal: 10, paddingVertical: 4 },
  saveBtnText:  { fontSize: 12, color: colors.neonGreen },
  cancelText:   { fontSize: 14, color: '#444', paddingHorizontal: 4 },
});