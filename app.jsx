import React, { useEffect } from 'react';
import { Linking } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { getDatabase } from './src/db/database';
import AppNavigator from './src/navigation/AppNavigator';
import { handleUPIIntent } from './src/core/intentHandler';

export default function App() {
  useEffect(() => {
    // Initialize database
    getDatabase().catch(console.error);

    // Handle UPI intent when app is opened via UPI payment
    const handleDeepLink = async ({ url }) => {
      if (url && url.startsWith('upi://')) {
        await handleUPIIntent(url);
      }
    };

    // App opened from closed state via UPI intent
    Linking.getInitialURL().then((url) => {
      if (url && url.startsWith('upi://')) {
        handleUPIIntent(url);
      }
    });

    // App already open, UPI intent fired
    const subscription = Linking.addEventListener('url', handleDeepLink);
    return () => subscription.remove();

  }, []);

  return (
    <>
      <StatusBar style="light" backgroundColor="#080808" />
      <AppNavigator />
    </>
  );
}