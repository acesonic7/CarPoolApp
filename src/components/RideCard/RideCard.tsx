import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  shadows,
  cardPadding,
  cardGap,
} from '../../design-system/tokens';
import type { Ride, TrustBadge as TrustBadgeData } from '../../types';
import { TrustBadge } from '../TrustBadge/TrustBadge';
import { TripStateIndicator } from '../TripStateIndicator/TripStateIndicator';
import { ActionButton } from '../ActionButton/ActionButton';
import { SupportTag } from '../SupportTag/SupportTag';
import { formatDateLabel, formatTimeLabel } from '../../utils/dates';

export interface RideCardProps {
  ride: Ride;
  driverName: string;
  trustBadges: TrustBadgeData[];
  variant: 'compact' | 'full' | 'confirmed' | 'supported';
  onPress?: () => void;
  onRequestSeat?: () => void;
}

/**
 * Format the contribution display string.
 */
const formatContribution = (contribution: number | null): string => {
  if (contribution === null || contribution === 0) {
    return 'Free ride';
  }
  return `\u20AC${contribution} contribution`;
};

/**
 * Build a summary line from trust badges, e.g. "Regular driver \u00B7 12 rides".
 */
const buildBadgeSummary = (badges: TrustBadgeData[]): string | null => {
  const parts: string[] = [];

  if (badges.some((b) => b.type === 'frequent-driver')) {
    parts.push('Frequent driver');
  } else if (badges.some((b) => b.type === 'regular-driver')) {
    parts.push('Regular driver');
  }

  if (badges.some((b) => b.type === 'designated-volunteer')) {
    parts.push('Volunteer');
  }

  if (badges.some((b) => b.type === 'municipality-verified')) {
    parts.push('Municipality-verified');
  }

  return parts.length > 0 ? parts.join(' \u00B7 ') : null;
};

export const RideCard: React.FC<RideCardProps> = ({
  ride,
  driverName,
  trustBadges,
  variant,
  onPress,
  onRequestSeat,
}) => {
  const isCompact = variant === 'compact';
  const isConfirmed = variant === 'confirmed';
  const isSupported = variant === 'supported';
  const isFull = variant === 'full';

  const badgeSummary = buildBadgeSummary(trustBadges);
  const hasRecurring = ride.rideType === 'recurring-instance';

  const cardContent = (
    <View
      style={[
        styles.card,
        isSupported && styles.supportedBorder,
      ]}
    >
      {/* Top row: trust badge chips + seats available */}
      <View style={styles.topRow}>
        <View style={styles.badgesRow}>
          {trustBadges.slice(0, 3).map((badge, index) => (
            <TrustBadge key={`${badge.type}-${index}`} type={badge.type} size="small" />
          ))}
        </View>
        <View style={styles.seatsContainer}>
          <Ionicons name="person" size={14} color={colors.textSecondary} />
          <Text style={styles.seatsText}>
            {ride.availableSeats} {ride.availableSeats === 1 ? 'seat' : 'seats'}
          </Text>
        </View>
      </View>

      {/* Driver name */}
      <Text style={styles.driverName} numberOfLines={1}>
        {driverName}
      </Text>

      {/* Badge summary line */}
      {badgeSummary && (
        <Text style={styles.badgeSummary} numberOfLines={1}>
          {badgeSummary}
        </Text>
      )}

      {/* Route */}
      <View style={styles.routeRow}>
        <Ionicons name="navigate-outline" size={16} color={colors.primary} />
        <Text style={styles.routeText} numberOfLines={1}>
          {ride.origin} {'\u2192'} {ride.destination}
        </Text>
      </View>

      {/* Time */}
      <View style={styles.timeRow}>
        <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
        <Text style={styles.timeText} numberOfLines={1}>
          {formatDateLabel(ride.departureDate)} {'\u00B7'} {formatTimeLabel(ride.departureTime)}
        </Text>
      </View>

      {/* Bottom row: contribution + recurring tag / support tags */}
      <View style={styles.bottomRow}>
        <Text style={styles.contributionText}>
          {formatContribution(ride.contribution)}
        </Text>
        <View style={styles.tagsRow}>
          {hasRecurring && (
            <View style={styles.recurringTag}>
              <Ionicons name="repeat" size={12} color={colors.textSecondary} />
              <Text style={styles.recurringText}>Recurring</Text>
            </View>
          )}
          {ride.supportTags.map((tag, index) => (
            <SupportTag key={`${tag.type}-${index}`} type={tag.type} />
          ))}
        </View>
      </View>

      {/* Confirmed variant: show trip state */}
      {isConfirmed && (
        <View style={styles.stateRow}>
          <TripStateIndicator state="confirmed" />
        </View>
      )}

      {/* Full variant: CTA button */}
      {isFull && onRequestSeat && (
        <View style={styles.ctaRow}>
          <ActionButton
            label="Request a seat"
            onPress={onRequestSeat}
            variant="primary"
            size="medium"
            fullWidth
          />
        </View>
      )}
    </View>
  );

  // Don't wrap in TouchableOpacity when variant is 'full' — it already has a CTA button inside,
  // and nesting <button> elements causes accessibility warnings on web.
  if (onPress && !isFull) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel={`Ride by ${driverName} from ${ride.origin} to ${ride.destination}`}
      >
        {cardContent}
      </TouchableOpacity>
    );
  }

  return (
    <View
      accessibilityRole="summary"
      accessibilityLabel={`Ride by ${driverName} from ${ride.origin} to ${ride.destination}`}
    >
      {cardContent}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.rideCardBackground,
    borderRadius: 12,
    padding: cardPadding,
    gap: cardGap,
    ...shadows.card,
  },
  supportedBorder: {
    borderLeftWidth: 3,
    borderLeftColor: colors.supported,
  },
  topRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  badgesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    flex: 1,
    marginRight: spacing.sm,
  },
  seatsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  seatsText: {
    fontFamily: textStyles.bodySmall.fontFamily,
    fontSize: textStyles.bodySmall.fontSize,
    lineHeight: textStyles.bodySmall.lineHeight,
    fontWeight: '500',
    color: colors.textSecondary,
  },
  driverName: {
    fontFamily: textStyles.heading3.fontFamily,
    fontSize: textStyles.body.fontSize,
    lineHeight: textStyles.body.lineHeight,
    fontWeight: '700',
    color: colors.textPrimary,
  },
  badgeSummary: {
    fontFamily: textStyles.bodySmall.fontFamily,
    fontSize: textStyles.bodySmall.fontSize,
    lineHeight: textStyles.bodySmall.lineHeight,
    fontWeight: textStyles.bodySmall.fontWeight,
    color: colors.textSecondary,
  },
  routeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  routeText: {
    fontFamily: textStyles.body.fontFamily,
    fontSize: textStyles.body.fontSize,
    lineHeight: textStyles.body.lineHeight,
    fontWeight: textStyles.body.fontWeight,
    color: colors.textPrimary,
    flex: 1,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  timeText: {
    fontFamily: textStyles.bodySmall.fontFamily,
    fontSize: textStyles.bodySmall.fontSize,
    lineHeight: textStyles.bodySmall.lineHeight,
    fontWeight: textStyles.bodySmall.fontWeight,
    color: colors.textSecondary,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  contributionText: {
    fontFamily: textStyles.label.fontFamily,
    fontSize: textStyles.label.fontSize,
    lineHeight: textStyles.label.lineHeight,
    fontWeight: textStyles.label.fontWeight,
    color: colors.primary,
  },
  tagsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  recurringTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.secondaryLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 100,
  },
  recurringText: {
    fontFamily: textStyles.badge.fontFamily,
    fontSize: textStyles.badge.fontSize,
    lineHeight: textStyles.badge.lineHeight,
    fontWeight: textStyles.badge.fontWeight,
    color: colors.textSecondary,
  },
  stateRow: {
    paddingTop: spacing.xs,
    borderTopWidth: 1,
    borderTopColor: colors.borderLight,
  },
  ctaRow: {
    paddingTop: spacing.xs,
  },
});
