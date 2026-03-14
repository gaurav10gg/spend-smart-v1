import React, { useState, useEffect } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  TouchableOpacity, Alert, TextInput,
} from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { colors, spacing, radius } from '../utils/theme';
import { parseUPIString, isValidParsedUPI } from '../core/upiParser';
import { getBestMerchantName }              from '../core/merchantExtractor';
import { classifyMerchant }                 from '../core/categoryClassifier';
import { insertTransaction }                from '../db/transactions';
import { openUPIGeneric }                   from '../core/deepLink';
import UPI_APPS                             from '../data/upiApps';

export default function ScanScreen() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned,    setScanned]        = useState(false);
  const [parsed,     setParsed]         = useState(null);
  const [amount,     setAmount]         = useState('');
  const [saving,     setSaving]         = useState(false);

  if (!permission?.granted) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.permText}>Camera permission needed</Text>
          <TouchableOpacity style={styles.btn} onPress={requestPermission}>
            <Text style={styles.btnText}>Allow camera</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  const onBarcodeScanned = ({ data }) => {
    if (scanned || !data.startsWith('upi://')) return;
    const p = parseUPIString(data);
    if (!isValidParsedUPI(p)) return;
    setScanned(true);
    setParsed(p);
    setAmount(p.amount ? p.amount.toString() : '');
  };

  const onConfirm = async () => {
    if (!amount || isNaN(amount)) {
      Alert.alert('Enter a valid amount');
      return;
    }
    try {
      setSaving(true);
      const merchantName = getBestMerchantName(parsed);
      const category     = await classifyMerchant(parsed.vpa, merchantName);

      await insertTransaction({
        vpa:           parsed.vpa,
        merchant_name: merchantName,
        amount:        parseFloat(amount),
        category,
        timestamp:     Date.now(),
        source:       'qr',
        note:          parsed.note || '',
        raw_upi:       parsed.raw,
      });

      await openUPIGeneric(parsed.raw);
      setScanned(false);
      setParsed(null);
      setAmount('');
    } catch (e) {
      Alert.alert('Error', e.message);
    } finally {
      setSaving(false);
    }
  };

  if (parsed) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.confirm}>
          <Text style={styles.confirmTitle}>Confirm payment</Text>
          <View style={styles.card}>
            <Text style={styles.merchantLabel}>Paying to</Text>
            <Text style={styles.merchantName}>{getBestMerchantName(parsed)}</Text>
            <Text style={styles.vpa}>{parsed.vpa}</Text>
          </View>
          <Text style={styles.amountLabel}>Amount</Text>
          <View style={styles.amountRow}>
            <Text style={styles.rupeeSign}>₹</Text>
            <TextInput
              style={styles.amountInput}
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
              placeholder="0"
              placeholderTextColor="#444"
            />
          </View>
          <TouchableOpacity style={styles.confirmBtn} onPress={onConfirm} disabled={saving}>
            <Text style={styles.confirmBtnText}>{saving ? 'Saving...' : 'Log & Pay'}</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={() => { setScanned(false); setParsed(null); }}>
            <Text style={styles.cancelText}>Scan again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.cameraWrap}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          facing="back"
          onBarcodeScanned={onBarcodeScanned}
          barcodeScannerSettings={{ barcodeTypes: ['qr'] }}
        />
        <View style={styles.overlay}>
          <Text style={styles.scanTitle}>Scan UPI QR</Text>
          <View style={styles.scanFrame} />
          <Text style={styles.scanSub}>Point camera at any UPI QR code</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe:           { flex: 1, backgroundColor: '#080808' },
  center:         { flex: 1, alignItems: 'center', justifyContent: 'center', gap: spacing.lg },
  permText:       { color: '#888', fontSize: 14 },
  cameraWrap:     { flex: 1 },
  overlay:        { flex: 1, alignItems: 'center', justifyContent: 'space-around', padding: spacing.xl },
  scanTitle:      { fontSize: 18, fontWeight: '600', color: '#e5e5e5' },
  scanFrame:      { width: 220, height: 220, borderWidth: 2, borderColor: colors.neonGreen, borderRadius: 20, opacity: 0.8 },
  scanSub:        { fontSize: 13, color: '#555' },
  confirm:        { flex: 1, padding: spacing.xl, justifyContent: 'center', gap: spacing.lg },
  confirmTitle:   { fontSize: 22, fontWeight: '600', color: '#e5e5e5', textAlign: 'center' },
  card:           { backgroundColor: 'rgba(255,255,255,0.04)', borderWidth: 1, borderColor: 'rgba(255,255,255,0.08)', borderRadius: radius.xl, padding: spacing.xl, alignItems: 'center' },
  merchantLabel:  { fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: 0.8, marginBottom: 6 },
  merchantName:   { fontSize: 20, fontWeight: '600', color: '#e5e5e5' },
  vpa:            { fontSize: 12, color: '#444', marginTop: 4 },
  amountLabel:    { fontSize: 11, color: '#555', textTransform: 'uppercase', letterSpacing: 0.8 },
  amountRow:      { flexDirection: 'row', alignItems: 'center', gap: 8, justifyContent: 'center' },
  rupeeSign:      { fontSize: 32, color: colors.neonGreen },
  amountInput:    { fontSize: 48, fontWeight: '600', color: '#e5e5e5', minWidth: 120, textAlign: 'center' },
  confirmBtn:     { backgroundColor: 'rgba(0,255,136,0.12)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.3)', borderRadius: radius.lg, padding: spacing.lg, alignItems: 'center' },
  confirmBtnText: { color: colors.neonGreen, fontSize: 16, fontWeight: '600' },
  cancelText:     { color: '#444', textAlign: 'center', fontSize: 13 },
  btn:            { backgroundColor: 'rgba(0,255,136,0.1)', borderWidth: 1, borderColor: 'rgba(0,255,136,0.25)', borderRadius: radius.md, padding: spacing.md, alignItems: 'center', paddingHorizontal: spacing.xl },
  btnText:        { color: colors.neonGreen, fontSize: 13 },
});