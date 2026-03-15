import React, { useEffect, useState } from 'react';
import { Linking, NativeEventEmitter, NativeModules } from 'react-native';
import { StatusBar }    from 'expo-status-bar';
import AsyncStorage     from '@react-native-async-storage/async-storage';
import { getDatabase }  from './src/db/database';
import AppNavigator     from './src/navigation/AppNavigator';
import OnboardingScreen from './src/screens/OnboardingScreen';
import ShareLogScreen   from './src/screens/ShareLogScreen';
import { parseSharedPaymentText } from './src/core/shareHandler';
import { extractFromScreenshot }  from './src/core/ocrParser';
import { handleUPIIntent }        from './src/core/intentHandler';

export default function App() {
  const [showOnboarding, setShowOnboarding] = useState(null);
  const [sharedPayment,  setSharedPayment]  = useState(null);

  useEffect(() => {
    init();
    setupShareListeners();
  }, []);

  const init = async () => {
    try {
      await getDatabase();
      const seen = await AsyncStorage.getItem('onboarding_done');
      setShowOnboarding(!seen);
    } catch (e) {
      console.error('init error:', e);
      setShowOnboarding(false);
    }

    const initialUrl = await Linking.getInitialURL();
    if (initialUrl?.startsWith('upi://')) handleUPIIntent(initialUrl);

    const sub = Linking.addEventListener('url', ({ url }) => {
      if (url?.startsWith('upi://')) handleUPIIntent(url);
    });

    return () => sub.remove();
  };

  const setupShareListeners = () => {
    const { NotificationModule } = NativeModules;
    if (!NotificationModule) return;

    const emitter = new NativeEventEmitter(NotificationModule);

    // Handle shared text (plain text receipt)
    const textSub = emitter.addListener('SHARED_PAYMENT_TEXT', (text) => {
      const parsed = parseSharedPaymentText(text);
      if (parsed) setSharedPayment(parsed);
    });

    // Handle shared image (GPay screenshot)
    const imageSub = emitter.addListener('SHARED_IMAGE_URI', async (uri) => {
      try {
        const parsed = await extractFromScreenshot(uri);
        if (parsed) setSharedPayment(parsed);
      } catch (e) {
        console.error('OCR share error:', e);
      }
    });

    return () => {
      textSub.remove();
      imageSub.remove();
    };
  };

  const onOnboardingComplete = async () => {
    await AsyncStorage.setItem('onboarding_done', 'true');
    setShowOnboarding(false);
  };

  if (showOnboarding === null) return null;

  if (sharedPayment) {
    return (
      <>
        <StatusBar style="light" backgroundColor="#080808" />
        <ShareLogScreen
          payment={sharedPayment}
          onDone={() => setSharedPayment(null)}
        />
      </>
    );
  }

  return (
    <>
      <StatusBar style="light" backgroundColor="#080808" />
      {showOnboarding
        ? <OnboardingScreen onComplete={onOnboardingComplete} />
        : <AppNavigator />
      }
    </>
  );
}