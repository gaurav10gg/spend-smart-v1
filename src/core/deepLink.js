// deepLink.js
// Forwards a UPI payment to GPay, PhonePe, or Paytm
// Called after transaction is logged

import { Linking } from 'react-native';

/**
 * Forward a UPI payment to a specific app
 * @param {string} upiString - raw UPI string e.g. upi://pay?pa=swiggy@ibl&am=340
 * @param {string} appPackage - Android package name e.g. com.google.android.apps.nbu.paisa.user
 * @returns {Promise<boolean>} - true if opened successfully
 */
export async function forwardToUPIApp(upiString, appPackage) {
  try {
    // Build Android intent URL with specific package
    const intentUrl = `intent:${upiString}#Intent;package=${appPackage};end`;

    const canOpen = await Linking.canOpenURL(intentUrl);
    if (!canOpen) {
      console.warn(`App not installed: ${appPackage}`);
      return false;
    }

    await Linking.openURL(intentUrl);
    return true;

  } catch (error) {
    console.error('deepLink error:', error);
    return false;
  }
}

/**
 * Open UPI payment without specifying app (Android shows picker)
 * @param {string} upiString
 * @returns {Promise<boolean>}
 */
export async function openUPIGeneric(upiString) {
  try {
    const canOpen = await Linking.canOpenURL(upiString);
    if (!canOpen) return false;
    await Linking.openURL(upiString);
    return true;
  } catch (error) {
    console.error('deepLink generic error:', error);
    return false;
  }
}

/**
 * Build a UPI payment string from fields
 * Useful when you want to modify amount before forwarding
 * @param {{ vpa, merchantName, amount, note }} fields
 * @returns {string}
 */
export function buildUPIString({ vpa, merchantName, amount, note }) {
  const params = new URLSearchParams();
  if (vpa)          params.set('pa', vpa);
  if (merchantName) params.set('pn', merchantName);
  if (amount)       params.set('am', amount.toString());
  params.set('cu', 'INR');
  if (note)         params.set('tn', note);
  return `upi://pay?${params.toString()}`;
}
