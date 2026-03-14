import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { getDatabase } from './src/db/database';
import AppNavigator from './src/navigation/AppNavigator';

export default function App() {
  useEffect(() => {
    // Initialize database on app start
    getDatabase().catch(console.error);
  }, []);

  return (
    <>
      <StatusBar style="light" backgroundColor="#080808" />
      <AppNavigator />
    </>
  );
}