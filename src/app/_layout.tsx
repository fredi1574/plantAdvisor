import '@/i18n';

import {
  Fraunces_600SemiBold,
  Fraunces_700Bold,
} from '@expo-google-fonts/fraunces';
import {
  Lora_600SemiBold,
  Lora_700Bold,
} from '@expo-google-fonts/lora';
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
} from '@expo-google-fonts/manrope';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { useFonts } from 'expo-font';
import * as Linking from 'expo-linking';
import {
  addNotificationResponseReceivedListener,
  getLastNotificationResponseAsync,
  type NotificationResponse,
} from 'expo-notifications';
import { router, Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useRef, useState } from 'react';
import { AppState, Platform, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { AppErrorBoundary } from '@/components/ui/app-error-boundary';
import { ConservatoryMilestoneToast } from '@/components/ui/conservatory-milestone-toast';
import { BotanicalSplashScreen } from '@/components/ui/splash-screen';
import { useIsDark, usePalette } from '@/hooks/use-theme';
import { initializeNotifications } from '@/services/notificationService';
import { useAuthStore } from '@/store/useAuthStore';
import { useLanguageStore } from '@/store/useLanguageStore';
import { usePlantStore } from '@/store/usePlantStore';

export { AppErrorBoundary as ErrorBoundary };

SplashScreen.preventAutoHideAsync().catch(() => {
  // Ignore if already prevented
});

export default function RootLayout() {
  const palette = usePalette();
  const isDark = useIsDark();
  const initializeAuth = useAuthStore((s) => s.initializeAuth);
  const handleAuthDeepLink = useAuthStore((s) => s.handleAuthDeepLink);
  const isInitialized = useAuthStore((s) => s.isInitialized);
  const isPasswordRecovery = useAuthStore((s) => s.isPasswordRecovery);
  useLanguageStore((s) => s.preference);
  const session = useAuthStore((s) => s.session);
  const user = useAuthStore((s) => s.user);
  const [fontsLoaded, fontError] = useFonts({
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    Lora_600SemiBold,
    Lora_700Bold,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    Manrope_400Regular,
    Manrope_500Medium,
    Manrope_600SemiBold,
    Manrope_700Bold,
  });
  const [showSplashOverlay, setShowSplashOverlay] = useState(true);
  const handledNotificationIdRef = useRef<string | null>(null);
  const pendingSyncCount = usePlantStore((s) => s.pendingSyncCount);

  const isAppReady = isInitialized && (fontsLoaded || Boolean(fontError));
  const isAuthenticated = Boolean(session && user) && !isPasswordRecovery;

  useEffect(() => {
    void initializeAuth();
    void initializeNotifications();
    SplashScreen.hideAsync().catch(() => {
      // Ignore if already hidden
    });
  }, [initializeAuth]);

  useEffect(() => {
    void Linking.getInitialURL().then((initialUrl) => {
      if (initialUrl) {
        void handleAuthDeepLink(initialUrl);
      }
    });

    const subscription = Linking.addEventListener('url', ({ url }) => {
      if (url) {
        void handleAuthDeepLink(url);
      }
    });

    return () => subscription.remove();
  }, [handleAuthDeepLink]);

  useEffect(() => {
    if (Platform.OS === 'web' || !isAuthenticated) return;

    const routeFromNotification = (response: NotificationResponse | null) => {
      if (!response) return;
      const notifId = response.notification.request.identifier;
      if (notifId && handledNotificationIdRef.current === notifId) return;
      handledNotificationIdRef.current = notifId ?? null;

      const data = response.notification.request.content.data as
        | { plantId?: string; type?: string }
        | undefined;
      if (data?.plantId) {
        router.push(`/plant/${data.plantId}`);
      } else if (data?.type === 'daily-digest') {
        router.push('/(tabs)/calendar');
      }
    };

    void getLastNotificationResponseAsync()
      .then(routeFromNotification)
      .catch(() => {
        // Ignore if unavailable in current runtime
      });

    let sub: { remove: () => void } | null = null;
    try {
      sub = addNotificationResponseReceivedListener(routeFromNotification);
    } catch {
      // Ignore if listener is unavailable in current runtime
    }
    return () => sub?.remove();
  }, [isAuthenticated]);

  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextState) => {
      if (nextState === 'active' && isAuthenticated) {
        void usePlantStore.getState().flushPendingSync();
      }
    });

    if (Platform.OS === 'web' && typeof window !== 'undefined') {
      const handleOnline = () => {
        if (isAuthenticated) {
          void usePlantStore.getState().flushPendingSync();
        }
      };
      window.addEventListener('online', handleOnline);
      return () => {
        subscription.remove();
        window.removeEventListener('online', handleOnline);
      };
    }

    return () => subscription.remove();
  }, [isAuthenticated]);

  useEffect(() => {
    if (!isAuthenticated || pendingSyncCount === 0) return;
    const retryTimer = setInterval(() => {
      if (AppState.currentState === 'active') {
        void usePlantStore.getState().flushPendingSync();
      }
    }, 30_000);
    return () => clearInterval(retryTimer);
  }, [isAuthenticated, pendingSyncCount]);

  return (
    <GestureHandlerRootView
      style={[styles.flex, { backgroundColor: palette.bgPrimary }]}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      {isInitialized && (
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: palette.bgPrimary },
          }}>
          <Stack.Protected guard={!isAuthenticated} redirectTo="/(tabs)">
            <Stack.Screen
              name="auth"
              options={{
                headerShown: false,
                animation: 'fade',
              }}
            />
            <Stack.Screen
              name="sign-up"
              options={{
                headerShown: false,
                animation: 'slide_from_right',
              }}
            />
          </Stack.Protected>

          <Stack.Protected guard={isAuthenticated} redirectTo="/auth">
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen
              name="plant/[id]"
              options={{
                headerShown: false,
                animation: 'slide_from_right',
              }}
            />
          </Stack.Protected>
        </Stack>
      )}

      {isAuthenticated && !showSplashOverlay && <ConservatoryMilestoneToast />}

      {showSplashOverlay && (
        <BotanicalSplashScreen
          readyToDismiss={isAppReady}
          onFinish={() => setShowSplashOverlay(false)}
        />
      )}
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
});
