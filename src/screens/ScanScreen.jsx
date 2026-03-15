import React, { useState, useEffect, useRef } from 'react';
import {
  View, Text, StyleSheet, SafeAreaView,
  TouchableOpacity, Alert, TextInput,
  ActivityIndicator, AppState,
} from 'react-native';
import { Camera, CameraView } from 'expo-camera';
import { colors, spacing, radius, fs } from '../utils/theme';
import { parseUPIString, isValidParsedUPI } from '../core/upiParser';
import { getBestMerchantName }              from '../core/merchantExtractor';
import { classifyMerchant }                 from '../core/categoryClassifier';
import { insertTransaction }                from '../db/transactions';
import { openUPIGeneric, buildUPIString }   from '../core/deepLink';

export default function ScanScreen() {
  const [permissionStatus, setPermissionStatus] = useState('unknown');
  const [scanned,  setScanned]  = useState(false);
  const [parsed,   setParsed]   = useState(null);
  const [amount,   setAmount]   = useState('');
  const [saving,   setSaving]   = useState(false);
  const appState   = useRef(AppState.currentState);

  useEffect(() => {
    checkPermission();

    // Re-check permission when user comes back from Settings
    const sub = AppState.addEventListener('change', nextState => {
      if (appState.current.match(/inactive|background/) && nextState === 'active') {
        checkPermission();
      }
      appState.current = nextState;
    });

    return () => sub.remove();
  }, []);

  const checkPermission = async () => {
    try {
      const { status } = await Camera.getCameraPermissionsAsync();
      setPermissionStatus(status);
    } catch (e) {
      setPermissionStatus('denied');
    }
  };

  const requestPermission = async () => {
    try {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setPermissionStatus(status);
    } catch (e) {
      Alert.alert(
        'Camera Error',
        'Could not access camera. Please enable camera permission in Settings.',
      );
    }
  };

  const onBarcodeScanned = ({ data }) => {
    if (scanned || !data) return;

    // Accept upi:// or plain VPA strings
    let upiString = data;
    if (!data.startsWith('upi://')) {
      // Some QR codes are just the VPA — wrap it
      if (data.includes('@')) {
        upiString = `upi://pay?pa=${data}`;
      } else {
        return; // Not a UPI QR
      }
    }

    const p = parseUPIString(upiString);
    if (!isValidParsedUPI(p)) {
      Alert.alert('Invalid QR', 'This does not look like a UPI payment QR code.');
      return;
    }

    setScanned(true);
    setParsed(p);
    setAmount(p.amount ? p.amount.toString() : '');
  };

  const onConfirm = async () => {
    if (!amount || isNaN(parseFloat(amount)) || parseFloat(amount) <= 0) {
      Alert.alert('Invalid amount', 'Please enter a valid amount greater than 0.');
      return;
    }

    try {
      setSaving(true);
      const merchantName = getBestMerchantName(parsed);
      const category     = await classifyMerchant(parsed.vpa, merchantName);
      const finalAmount  = parseFloat(amount);

      // Build UPI string with confirmed amount
      const finalUPIString = buildUPIString({
        vpa:          parsed.vpa,
        merchantName: merchantName,
        amount:       finalAmount,
        note:         parsed.note || '',
      });

      // Save to DB
      await insertTransaction({
        vpa:           parsed.vpa,
        merchant_name: merchantName,
        amount:        finalAmount,
        category,
        timestamp:     Date.now(),
        source:        'qr',
        note:          parsed.note || '',
        raw_upi:       parsed.raw || finalUPIString,
      });

      // Reset state
      setScanned(false);
      setParsed(null);
      setAmount('');
      setSaving(false);

      // Open UPI app
      const opened = await openUPIGeneric(finalUPIString);
      if (!opened) {
        Alert.alert(
          'No UPI app found',
          'Transaction logged! Please open GPay or PhonePe manually to complete payment.'
        );
      }

    } catch (e) {
      setSaving(false);
      console.error('onConfirm error:', e);
      Alert.alert('Error', e.message || 'Something went wrong');
    }
  };

  const resetScan = () => {
    setScanned(false);
    setParsed(null);
    setAmount('');
  };

  // --- Permission not yet checked ---
  if (permissionStatus === 'unknown') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <ActivityIndicator color={colors.neonGreen} size="large" />
          <Text style={styles.loadingText}>Checking camera permission...</Text>
        </View>
      </SafeAreaView>
    );
  }

  // --- Permission denied ---
  if (permissionStatus !== 'granted') {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.permIcon}>📷</Text>
          <Text style={styles.permTitle}>Camera access needed</Text>
          <Text style={styles.permDesc}>
            SpendSmart needs camera access to scan UPI QR codes at shops and restaurants.
          </Text>
          <TouchableOpacity style={styles.permBtn} onPress={requestPermission}>
            <Text style={styles.permBtnText}>Allow camera access</Text>
          </TouchableOpacity>
          <Text style={styles.permHint}>
            If you already denied it, go to{'\n'}Settings → Apps → SpendSmart → Permissions
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  // --- Confirm payment screen ---
  if (parsed) {
    const merchantName = getBestMerchantName(parsed);
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.confirmWrap}>

          <Text style={styles.confirmTitle}>Confirm payment</Text>
          <Text style={styles.confirmSub}>Transaction will be logged before you pay</Text>

          {/* Merchant card */}
          <View style={styles.merchantCard}>
            <Text style={styles.merchantLabel}>Paying to</Text>
            <Text style={styles.merchantName}>{merchantName}</Text>
            <Text style={styles.merchantVpa}>{parsed.vpa}</Text>
          </View>

          {/* Amount input */}
          <View style={styles.amountCard}>
            <Text style={styles.amountLabel}>Enter amount</Text>
            <View style={styles.amountRow}>
              <Text style={styles.rupee}>₹</Text>
              <TextInput
                style={styles.amountInput}
                value={amount}
                onChangeText={setAmount}
                keyboardType="decimal-pad"
                placeholder="0"
                placeholderTextColor="#333"
                autoFocus={!amount}
                selectTextOnFocus
              />
            </View>
          </View>

          {/* Buttons */}
          <TouchableOpacity
            style={[styles.payBtn, saving && styles.payBtnDisabled]}
            onPress={onConfirm}
            disabled={saving}
          >
            {saving
              ? <ActivityIndicator color="#000" size="small" />
              : <Text style={styles.payBtnText}>Log & Pay →</Text>
            }
          </TouchableOpacity>

          <TouchableOpacity style={styles.cancelBtn} onPress={resetScan}>
            <Text style={styles.cancelText}>Scan a different QR</Text>
          </TouchableOpacity>

        </View>
      </SafeAreaView>
    );
  }

  // --- Camera scanner ---
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.cameraContainer}>
        <CameraView
          style={StyleSheet.absoluteFillObject}
          facing="back"
          onBarcodeScanned={scanned ? undefined : onBarcodeScanned}
          barcodeScannerSettings={{
            barcodeTypes: ['qr'],
          }}
        />

        {/* Dark overlay with cutout effect */}
        <View style={styles.overlay}>
          <View style={styles.overlayTop} />
          <View style={styles.overlayMiddle}>
            <View style={styles.overlaySide} />
            <View style={styles.scanWindow}>
              {/* Corner markers */}
              <View style={[styles.corner, styles.cornerTL]} />
              <View style={[styles.corner, styles.cornerTR]} />
              <View style={[styles.corner, styles.cornerBL]} />
              <View style={[styles.corner, styles.cornerBR]} />
            </View>
            <View style={styles.overlaySide} />
          </View>
          <View style={styles.overlayBottom}>
            <Text style={styles.scanTitle}>Scan UPI QR code</Text>
            <Text style={styles.scanSub}>Point at any UPI QR — shop, restaurant, online</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const SCAN_SIZE = 240;

const styles = StyleSheet.create({
  safe: {
    flex:            1,
    backgroundColor: '#080808',
  },

  // Loading / permission screens
  center: {
    flex:           1,
    alignItems:     'center',
    justifyContent: 'center',
    padding:        spacing.xxl,
    gap:            spacing.lg,
  },
  loadingText: {
    fontSize: fs(14),
    color:   '#555',
    marginTop: spacing.md,
  },
  permIcon: {
    fontSize: 48,
  },
  permTitle: {
    fontSize:   fs(20),
    fontWeight: '600',
    color:     '#f0f0f0',
    textAlign:  'center',
  },
  permDesc: {
    fontSize:   fs(14),
    color:     '#888',
    textAlign:  'center',
    lineHeight: fs(22),
  },
  permBtn: {
    backgroundColor: 'rgba(0,255,136,0.12)',
    borderWidth:      1,
    borderColor:     'rgba(0,255,136,0.35)',
    borderRadius:     radius.lg,
    paddingVertical:  spacing.md,
    paddingHorizontal: spacing.xxl,
  },
  permBtnText: {
    fontSize:   fs(15),
    fontWeight: '600',
    color:     colors.neonGreen,
  },
  permHint: {
    fontSize:   fs(12),
    color:     '#444',
    textAlign:  'center',
    lineHeight: fs(18),
  },

  // Camera
  cameraContainer: {
    flex: 1,
  },
  overlay: {
    flex: 1,
  },
  overlayTop: {
    flex:            1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  overlayMiddle: {
    flexDirection: 'row',
    height:        SCAN_SIZE,
  },
  overlaySide: {
    flex:            1,
    backgroundColor: 'rgba(0,0,0,0.6)',
  },
  scanWindow: {
    width:  SCAN_SIZE,
    height: SCAN_SIZE,
  },
  overlayBottom: {
    flex:            1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    alignItems:      'center',
    justifyContent:  'center',
    gap:             spacing.sm,
    paddingTop:      spacing.xl,
  },
  scanTitle: {
    fontSize:   fs(18),
    fontWeight: '600',
    color:     '#f0f0f0',
  },
  scanSub: {
    fontSize:  fs(13),
    color:    '#888',
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },

  // Corner markers
  corner: {
    position: 'absolute',
    width:     28,
    height:    28,
    borderColor: colors.neonGreen,
  },
  cornerTL: {
    top: 0, left: 0,
    borderTopWidth: 3, borderLeftWidth: 3,
    borderTopLeftRadius: 4,
  },
  cornerTR: {
    top: 0, right: 0,
    borderTopWidth: 3, borderRightWidth: 3,
    borderTopRightRadius: 4,
  },
  cornerBL: {
    bottom: 0, left: 0,
    borderBottomWidth: 3, borderLeftWidth: 3,
    borderBottomLeftRadius: 4,
  },
  cornerBR: {
    bottom: 0, right: 0,
    borderBottomWidth: 3, borderRightWidth: 3,
    borderBottomRightRadius: 4,
  },

  // Confirm screen
  confirmWrap: {
    flex:    1,
    padding: spacing.lg,
    justifyContent: 'center',
    gap:     spacing.md,
  },
  confirmTitle: {
    fontSize:   fs(26),
    fontWeight: '700',
    color:     '#f0f0f0',
    textAlign:  'center',
    letterSpacing: -0.5,
  },
  confirmSub: {
    fontSize:  fs(13),
    color:    '#555',
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  merchantCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(255,255,255,0.08)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    alignItems:      'center',
    gap:              spacing.xs,
  },
  merchantLabel: {
    fontSize:      fs(11),
    color:        '#555',
    textTransform: 'uppercase',
    letterSpacing:  0.8,
  },
  merchantName: {
    fontSize:   fs(22),
    fontWeight: '700',
    color:     '#f0f0f0',
  },
  merchantVpa: {
    fontSize: fs(12),
    color:   '#444',
  },
  amountCard: {
    backgroundColor: 'rgba(255,255,255,0.04)',
    borderWidth:      1,
    borderColor:     'rgba(0,255,136,0.2)',
    borderRadius:     radius.xl,
    padding:          spacing.xl,
    alignItems:      'center',
  },
  amountLabel: {
    fontSize:      fs(11),
    color:        '#555',
    textTransform: 'uppercase',
    letterSpacing:  0.8,
    marginBottom:   spacing.md,
  },
  amountRow: {
    flexDirection: 'row',
    alignItems:    'center',
    gap:            8,
  },
  rupee: {
    fontSize:   fs(36),
    fontWeight: '300',
    color:     colors.neonGreen,
  },
  amountInput: {
    fontSize:   fs(48),
    fontWeight: '700',
    color:     '#f0f0f0',
    minWidth:   120,
    textAlign:  'center',
    letterSpacing: -1,
  },
  payBtn: {
    backgroundColor: colors.neonGreen,
    borderRadius:     radius.lg,
    padding:          spacing.lg,
    alignItems:      'center',
    marginTop:        spacing.sm,
  },
  payBtnDisabled: {
    opacity: 0.6,
  },
  payBtnText: {
    fontSize:   fs(16),
    fontWeight: '700',
    color:     '#000',
  },
  cancelBtn: {
    padding:    spacing.md,
    alignItems: 'center',
  },
  cancelText: {
    fontSize: fs(14),
    color:   '#555',
  },
});