import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  sectionGap,
  shadows,
  cardPadding,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { mockUsers } from '../../src/data/mock';
import { RideCard, ActionButton } from '../../src/components';

export default function ConfirmRideScreen() {
  const router = useRouter();
  const { rideId } = useLocalSearchParams<{ rideId: string }>();
  const rides = useAppStore((s) => s.rides);
  const ride = rides.find((r) => r.id === rideId);

  const getDriverName = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? `${user.firstName} ${user.lastInitial}.` : 'Unknown';
  };

  const getDriverBadges = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? user.trustProfile.badges : [];
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Success icon */}
      <View style={styles.successContainer}>
        <View style={styles.successIcon}>
          <Ionicons name="checkmark-circle" size={64} color={colors.success} />
        </View>
        <Text style={styles.successTitle}>Your ride is live!</Text>
        <Text style={styles.successMessage}>
          Riders in your area can now see your ride. We will notify you if someone requests a seat.
        </Text>
      </View>

      {/* Published ride card */}
      {ride && (
        <View style={styles.rideCardContainer}>
          <RideCard
            ride={ride}
            driverName={getDriverName(ride.driverId)}
            trustBadges={getDriverBadges(ride.driverId)}
            variant="confirmed"
          />
        </View>
      )}

      {/* Actions */}
      <View style={styles.actionsContainer}>
        <ActionButton
          label="View my rides"
          onPress={() => router.replace('/(tabs)/my-trips')}
          variant="primary"
          size="large"
          fullWidth
          icon="briefcase-outline"
        />
        <ActionButton
          label="Add a return ride"
          onPress={() => router.push('/offer-ride' as any)}
          variant="outline"
          size="large"
          fullWidth
          icon="swap-horizontal-outline"
        />
        <ActionButton
          label="Back to home"
          onPress={() => router.replace('/' as any)}
          variant="secondary"
          size="large"
          fullWidth
          icon="home-outline"
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: screenPadding,
    paddingBottom: spacing.section,
  },
  successContainer: {
    alignItems: 'center',
    paddingVertical: sectionGap,
  },
  successIcon: {
    marginBottom: spacing.lg,
  },
  successTitle: {
    ...textStyles.heading1,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  successMessage: {
    ...textStyles.body,
    color: colors.textSecondary,
    textAlign: 'center',
    paddingHorizontal: spacing.lg,
  },
  rideCardContainer: {
    marginBottom: sectionGap,
  },
  actionsContainer: {
    gap: spacing.md,
  },
});
