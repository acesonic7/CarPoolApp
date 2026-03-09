import React, { useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  sectionGap,
  shadows,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { mockUsers } from '../../src/data/mock';
import { RideCard, RequestCard } from '../../src/components';

export default function HomeScreen() {
  const router = useRouter();
  const allRides = useAppStore((s) => s.rides);
  const allRequests = useAppStore((s) => s.requests);

  const rides = useMemo(
    () => allRides.filter((r) => r.status === 'published' && r.availableSeats > 0),
    [allRides],
  );
  const requests = useMemo(
    () => allRequests.filter((req) => req.status === 'open'),
    [allRequests],
  );

  const getDriverName = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? `${user.firstName} ${user.lastInitial}.` : 'Unknown';
  };

  const getDriverBadges = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? user.trustProfile.badges : [];
  };

  const getRiderName = (riderId: string) => {
    const user = mockUsers.find((u) => u.id === riderId);
    return user ? `${user.firstName} ${user.lastInitial}.` : 'Unknown';
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Welcome header */}
      <Text style={styles.welcomeText}>How are you travelling today?</Text>

      {/* Action cards */}
      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.needRideCard}
          activeOpacity={0.7}
          onPress={() => router.push('/need-ride' as any)}
          accessibilityRole="button"
          accessibilityLabel="Need a ride"
        >
          <Ionicons name="car" size={28} color={colors.textInverse} />
          <Text style={styles.needRideText}>Need a ride</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.offerRideCard}
          activeOpacity={0.7}
          onPress={() => router.push('/offer-ride' as any)}
          accessibilityRole="button"
          accessibilityLabel="Offer a ride"
        >
          <Ionicons name="add-circle" size={28} color={colors.primary} />
          <Text style={styles.offerRideText}>Offer a ride</Text>
        </TouchableOpacity>
      </View>

      {/* Nearby rides section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Next rides near you</Text>
        {rides.slice(0, 3).map((ride) => (
          <RideCard
            key={ride.id}
            ride={ride}
            driverName={getDriverName(ride.driverId)}
            trustBadges={getDriverBadges(ride.driverId)}
            variant="compact"
            onPress={() => router.push(`/ride/${ride.id}`)}
          />
        ))}
        {rides.length > 3 && (
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/rides')}
            style={styles.seeAllLink}
            accessibilityRole="link"
          >
            <Text style={styles.seeAllText}>See all rides</Text>
            <Ionicons
              name="chevron-forward"
              size={16}
              color={colors.primary}
            />
          </TouchableOpacity>
        )}
        {rides.length === 0 && (
          <Text style={styles.emptyText}>No rides available right now.</Text>
        )}
      </View>

      {/* Nearby requests section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Requests near you</Text>
        {requests.slice(0, 2).map((request) => (
          <RequestCard
            key={request.id}
            request={request}
            riderName={getRiderName(request.riderId)}
            onPress={() => router.push(`/request/${request.id}`)}
          />
        ))}
        {requests.length === 0 && (
          <Text style={styles.emptyText}>No open requests right now.</Text>
        )}
      </View>

      {/* Help section */}
      <View style={styles.section}>
        <TouchableOpacity
          style={styles.helpCard}
          activeOpacity={0.7}
          onPress={() => router.push('/(tabs)/help')}
          accessibilityRole="button"
        >
          <View style={styles.helpIconContainer}>
            <Ionicons
              name="help-circle-outline"
              size={24}
              color={colors.primary}
            />
          </View>
          <View style={styles.helpTextContainer}>
            <Text style={styles.helpTitle}>Need help?</Text>
            <Text style={styles.helpDescription}>
              Safety tips, how it works, and support
            </Text>
          </View>
          <Ionicons
            name="chevron-forward"
            size={20}
            color={colors.textMuted}
          />
        </TouchableOpacity>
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
  welcomeText: {
    ...textStyles.heading2,
    color: colors.textPrimary,
    marginBottom: sectionGap,
  },
  actionRow: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: sectionGap,
  },
  needRideCard: {
    flex: 1,
    backgroundColor: colors.primary,
    borderRadius: 16,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 120,
    ...shadows.card,
  },
  needRideText: {
    ...textStyles.button,
    color: colors.textInverse,
    textAlign: 'center',
  },
  offerRideCard: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    minHeight: 120,
    borderWidth: 2,
    borderColor: colors.primary,
    ...shadows.card,
  },
  offerRideText: {
    ...textStyles.button,
    color: colors.primary,
    textAlign: 'center',
  },
  section: {
    marginBottom: sectionGap,
    gap: spacing.md,
  },
  sectionTitle: {
    ...textStyles.heading3,
    color: colors.textPrimary,
  },
  seeAllLink: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-end',
    paddingVertical: spacing.sm,
  },
  seeAllText: {
    ...textStyles.label,
    color: colors.primary,
    marginRight: spacing.xs,
  },
  emptyText: {
    ...textStyles.body,
    color: colors.textMuted,
    textAlign: 'center',
    paddingVertical: spacing.lg,
  },
  helpCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: spacing.lg,
    ...shadows.card,
  },
  helpIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  helpTextContainer: {
    flex: 1,
    marginRight: spacing.sm,
  },
  helpTitle: {
    ...textStyles.label,
    color: colors.textPrimary,
    fontSize: textStyles.body.fontSize,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  helpDescription: {
    ...textStyles.bodySmall,
    color: colors.textSecondary,
  },
});
