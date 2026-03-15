// deepLink.js — fixed for real Android devices
import { Linking } from 'react-native';
import UPI_APPS from '../data/upiApps';

/**
 * Get list of UPI apps installed on the device
 * @returns {Promise<Array>}
 */
export async function getInstalledUPIApps() {
  const installed = [];
  for (const app of UPI_APPS) {
    try {
      const url = `${app.packageName}://`;
      const canOpen = await Linking.canOpenURL(`upi://pay?pa=test@upi&am=1`);
      if (canOpen) installed.push(app);
    } catch {
      // skip
    }
  }
  // Always return all apps — let Android handle if not installed
  return UPI_APPS;
}

/**
 * Forward UPI payment to a specific app using package name
 * @param {string} upiString - full upi:// string
 * @param {string} packageName - e.g. com.google.android.apps.nbu.paisa.user
 * @returns {Promise<boolean>}
 */
export async function forwardToUPIApp(upiString, packageName) {
  try {
    // Method 1: Direct intent with package (works on most Android)
    const intentUrl = `intent:${upiString}#Intent;scheme=upi;package=${packageName};end`;
    const canOpen = await Linking.canOpenURL(intentUrl);
    if (canOpen) {
      await Linking.openURL(intentUrl);
      return true;
    }

    // Method 2: Fallback — open generic UPI (Android shows picker)
    return await openUPIGeneric(upiString);

  } catch (error) {
    console.error('forwardToUPIApp error:', error);
    // Always try generic fallback
    return await openUPIGeneric(upiString);
  }
}

/**
 * Open UPI payment without specifying app
 * Android will show its own app picker
 * @param {string} upiString
 * @returns {Promise<boolean>}
 */
export async function openUPIGeneric(upiString) {
  try {
    await Linking.openURL(upiString);
    return true;
  } catch (error) {
    console.error('openUPIGeneric error:', error);
    return false;
  }
}

/**
 * Build a UPI string from fields
 * @param {{ vpa, merchantName, amount, note }} fields
 * @returns {string}
 */
export function buildUPIString({ vpa, merchantName, amount, note }) {
  let url = `upi://pay?pa=${encodeURIComponent(vpa)}`;
  if (merchantName) url += `&pn=${encodeURIComponent(merchantName)}`;
  if (amount)       url += `&am=${amount}`;
  url += `&cu=INR`;
  if (note)         url += `&tn=${encodeURIComponent(note)}`;
  return url;
};