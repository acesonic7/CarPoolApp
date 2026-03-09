import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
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
  minTapTarget,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { mockUsers } from '../../src/data/mock';
import {
  TrustBadge,
  SupportTag,
  TripStateIndicator,
  ActionButton,
  EmptyState,
} from '../../src/components';

const formatContribution = (contribution: number | null): string => {
  if (contribution === null || contribution === 0) return 'Free ride';
  return `\u20AC${contribution} contribution`;
};

export default function RideDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const rides = useAppStore((s) => s.rides);
  const currentUser = useAppStore((s) => s.currentUser);
  const pickupPoints = useAppStore((s) => s.pickupPoints);
  const ride = rides.find((r) => r.id === id);

  if (!ride) {
    return (
      <EmptyState
        icon="alert-circle-outline"
        title="Ride not found"
        message="This ride may have been removed or is no longer available."
        actionLabel="Go back"
        onAction={() => router.back()}
      />
    );
  }

  const driver = mockUsers.find((u) => u.id === ride.driverId);
  const driverName = driver ? `${driver.firstName} ${driver.lastInitial}.` : 'Unknown';
  const driverBadges = driver ? driver.trustProfile.badges : [];
  const isOwnRide = currentUser?.id === ride.driverId;

  const pickupPoint = ride.pickupPointId
    ? pickupPoints.find((p) => p.id === ride.pickupPointId)
    : null;
  const pickupName = pickupPoint?.name || ride.pickupPointCustom || 'To be confirmed';

  const returnRide = ride.returnRideId
    ? rides.find((r) => r.id === ride.returnRideId)
    : null;

  // Build preference tags
  const prefTags: string[] = [];
  if (ride.preferences.noSmoking) prefTags.push('No smoking');
  if (ride.preferences.luggageOk) prefTags.push('Luggage OK');
  if (ride.preferences.petFriendly) prefTags.push('Pet-friendly');
  if (ride.preferences.womenOnly) prefTags.push('Women only');
  if (ride.preferences.elderlyFriendly) prefTags.push('Elderly-friendly');
  if (ride.preferences.childSeatAvailable) prefTags.push('Child seat available');

  const handleRequestSeat = () => {
    Alert.alert(
      'Seat Requested',
      `Your request has been sent to ${driverName}. You will be notified once they respond.`,
      [{ text: 'OK' }],
    );
  };

  const handleManageRide = () => {
    Alert.alert(
      'Manage Ride',
      'What would you like to do?',
      [
        { text: 'Edit ride', onPress: () => {} },
        { text: 'Cancel ride', style: 'destructive', onPress: () => {} },
        { text: 'Close', style: 'cancel' },
      ],
    );
  };

  return (
    <View style={styles.outerContainer}>
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Driver info */}
        <View style={styles.driverSection}>
          <View style={styles.driverAvatar}>
            <Ionicons name="person" size={28} color={colors.textInverse} />
          </View>
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>{driverName}</Text>
            {driver && (
              <Text style={styles.driverStats}>
                {driver.trustProfile.completedOffers} rides offered {'\u00B7'}{' '}
                {driver.trustProfile.completedRides} completed
              </Text>
            )}
          </View>
        </View>

        {/* Trust badges */}
        {driverBadges.length > 0 && (
          <View style={styles.badgesRow}>
            {driverBadges.map((badge, index) => (
              <TrustBadge key={`${badge.type}-${index}`} type={badge.type} size="medium" />
            ))}
          </View>
        )}

        {/* Route */}
        <View style={styles.card}>
          <View style={styles.routeSection}>
            <View style={styles.routePoint}>
              <View style={styles.routeDot} />
              <View style={styles.routeTextContainer}>
                <Text style={styles.routeLabel}>From</Text>
                <Text style={styles.routeValue}>{ride.origin}</Text>
              </View>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routePoint}>
              <View style={[styles.routeDot, styles.routeDotDestination]} />
              <View style={styles.routeTextContainer}>
                <Text style={styles.routeLabel}>To</Text>
                <Text style={styles.routeValue}>{ride.destination}</Text>
              </View>
            </View>
          </View>

          {/* Pickup point */}
          <View style={styles.detailRow}>
            <Ionicons name="pin-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Pickup point</Text>
              <Text style={styles.detailValue}>{pickupName}</Text>
            </View>
          </View>
        </View>

        {/* Date and time */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Ionicons name="calendar-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{ride.departureDate}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Departure time</Text>
              <Text style={styles.detailValue}>{ride.departureTime}</Text>
            </View>
          </View>
        </View>

        {/* Seats and contribution */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Ionicons name="people-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Seats available</Text>
              <Text style={styles.detailValue}>
                {ride.availableSeats} of {ride.totalSeats}
              </Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Ionicons name="wallet-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Contribution</Text>
              <Text style={[styles.detailValue, { color: colors.primary }]}>
                {formatContribution(ride.contribution)}
              </Text>
            </View>
          </View>
        </View>

        {/* Preferences */}
        {prefTags.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Preferences</Text>
            <View style={styles.tagsRow}>
              {prefTags.map((tag) => (
                <View key={tag} style={styles.prefTag}>
                  <Text style={styles.prefTagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Support tags */}
        {ride.supportTags.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Tags</Text>
            <View style={styles.tagsRow}>
              {ride.supportTags.map((tag, index) => (
                <SupportTag key={`${tag.type}-${index}`} type={tag.type} />
              ))}
            </View>
          </View>
        )}

        {/* Return ride */}
        {returnRide && (
          <TouchableOpacity
            style={styles.returnCard}
            activeOpacity={0.7}
            onPress={() => router.push(`/ride/${returnRide.id}`)}
          >
            <Ionicons name="swap-horizontal" size={20} color={colors.primary} />
            <View style={styles.returnTextContainer}>
              <Text style={styles.returnTitle}>Return ride available</Text>
              <Text style={styles.returnDetail}>
                {returnRide.origin} {'\u2192'} {returnRide.destination} {'\u00B7'}{' '}
                {returnRide.departureTime}
              </Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        )}

        {/* Safety link */}
        <TouchableOpacity
          style={styles.safetyLink}
          onPress={() => router.push('/(tabs)/help')}
          activeOpacity={0.7}
        >
          <Ionicons name="shield-checkmark-outline" size={18} color={colors.trust} />
          <Text style={styles.safetyText}>Safety & help</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom action */}
      <View style={styles.bottomBar}>
        {isOwnRide ? (
          <ActionButton
            label="Manage ride"
            onPress={handleManageRide}
            variant="outline"
            size="large"
            fullWidth
            icon="settings-outline"
          />
        ) : (
          <ActionButton
            label="Request a seat"
            onPress={handleRequestSeat}
            variant="primary"
            size="large"
            fullWidth
            icon="hand-left-outline"
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
  },
  content: {
    padding: screenPadding,
    paddingBottom: 100,
  },
  driverSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  driverAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  driverInfo: {
    flex: 1,
  },
  driverName: {
    ...textStyles.heading3,
    color: colors.textPrimary,
  },
  driverStats: {
    ...textStyles.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
    marginBottom: sectionGap,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: cardPadding,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  routeSection: {
    paddingVertical: spacing.sm,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  routeDotDestination: {
    backgroundColor: colors.essential,
  },
  routeTextContainer: {
    flex: 1,
  },
  routeLabel: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  routeValue: {
    ...textStyles.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  routeLine: {
    width: 2,
    height: 24,
    backgroundColor: colors.border,
    marginLeft: 5,
    marginVertical: spacing.xs,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    paddingVertical: spacing.sm,
  },
  detailTextContainer: {
    flex: 1,
  },
  detailLabel: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  detailValue: {
    ...textStyles.body,
    color: colors.textPrimary,
    fontWeight: '500',
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
  },
  sectionLabel: {
    ...textStyles.label,
    color: colors.textSecondary,
    marginBottom: spacing.sm,
  },
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  prefTag: {
    backgroundColor: colors.secondaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 100,
  },
  prefTagText: {
    ...textStyles.badge,
    color: colors.textSecondary,
  },
  returnCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    padding: cardPadding,
    marginBottom: spacing.md,
    gap: spacing.md,
  },
  returnTextContainer: {
    flex: 1,
  },
  returnTitle: {
    ...textStyles.label,
    color: colors.primary,
    fontWeight: '600',
  },
  returnDetail: {
    ...textStyles.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  safetyLink: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.lg,
    minHeight: minTapTarget,
  },
  safetyText: {
    ...textStyles.label,
    color: colors.trust,
  },
  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.surface,
    paddingHorizontal: screenPadding,
    paddingVertical: spacing.md,
    paddingBottom: spacing.xxl,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
    ...shadows.card,
  },
});
