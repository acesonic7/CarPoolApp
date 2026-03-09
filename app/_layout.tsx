import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { useAppStore } from '../src/store';
import { colors } from '../src/design-system/tokens';

export default function RootLayout() {
  const loadMockData = useAppStore((s) => s.loadMockData);

  useEffect(() => {
    loadMockData();
  }, [loadMockData]);

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.primary },
        headerTintColor: colors.textInverse,
        headerTitleStyle: { fontWeight: 'bold' },
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="need-ride/index" options={{ title: 'Need a Ride' }} />
      <Stack.Screen name="need-ride/results" options={{ title: 'Available Rides' }} />
      <Stack.Screen name="need-ride/no-match" options={{ title: 'No Rides Found' }} />
      <Stack.Screen name="need-ride/post-request" options={{ title: 'Post Your Request' }} />
      <Stack.Screen name="offer-ride/index" options={{ title: 'Share Your Ride' }} />
      <Stack.Screen name="offer-ride/confirm" options={{ title: 'Ride Published' }} />
      <Stack.Screen name="ride/[id]" options={{ title: 'Ride Details' }} />
      <Stack.Screen name="request/[id]" options={{ title: 'Request Details' }} />
      <Stack.Screen name="community" options={{ title: 'Community & Trust' }} />
      <Stack.Screen name="notifications" options={{ title: 'Notifications' }} />
    </Stack>
  );
}
