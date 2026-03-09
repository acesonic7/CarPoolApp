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
import type { RideRequest } from '../../types';
import { ActionButton } from '../ActionButton/ActionButton';
import { formatDateLabel, formatTimeLabel } from '../../utils/dates';

export interface RequestCardProps {
  request: RideRequest;
  riderName: string;
  onPress?: () => void;
  onOfferHelp?: () => void;
}

/**
 * Build an array of descriptive tags from the request's special needs and passenger count.
 */
const buildTags = (request: RideRequest): string[] => {
  const tags: string[] = [];

  if (request.passengers > 1) {
    tags.push(`${request.passengers} passengers`);
  }

  if (request.specialNeeds.elderlyAssistance) {
    tags.push('Elderly assistance');
  }
  if (request.specialNeeds.childSeat) {
    tags.push('Child seat needed');
  }
  if (request.specialNeeds.accessibility) {
    tags.push('Accessibility');
  }
  if (request.specialNeeds.luggage) {
    tags.push('Luggage');
  }
  if (request.specialNeeds.womenOnly) {
    tags.push('Women only');
  }

  return tags;
};

/**
 * Format flexibility display, e.g. "\u00B11 hour" or "\u00B130 min".
 */
const formatFlexibility = (minutes: number): string => {
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    return `\u00B1${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  }
  return `\u00B1${minutes} min`;
};

export const RequestCard: React.FC<RequestCardProps> = ({
  request,
  riderName,
  onPress,
  onOfferHelp,
}) => {
  const tags = buildTags(request);
  const flexibility = formatFlexibility(request.flexibilityMinutes);

  const cardContent = (
    <View style={styles.card}>
      {/* REQUEST label */}
      <Text style={styles.label}>REQUEST</Text>

      {/* Title */}
      <Text style={styles.title} numberOfLines={1}>
        {riderName} needs a ride
      </Text>

      {/* Route */}
      <View style={styles.routeRow}>
        <Ionicons name="navigate-outline" size={16} color={colors.primary} />
        <Text style={styles.routeText} numberOfLines={1}>
          {request.origin} {'\u2192'} {request.destination}
        </Text>
      </View>

      {/* Time with flexibility */}
      <View style={styles.timeRow}>
        <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
        <Text style={styles.timeText} numberOfLines={1}>
          {formatDateLabel(request.requestedDate)} {'\u00B7'} ~{formatTimeLabel(request.preferredTime)} ({flexibility})
        </Text>
      </View>

      {/* Tags row */}
      {tags.length > 0 && (
        <View style={styles.tagsRow}>
          {tags.map((tag) => (
            <View key={tag} style={styles.tag}>
              <Text style={styles.tagText}>{tag}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Trusted only notice */}
      {request.specialNeeds.trustedOnly && (
        <View style={styles.trustedRow}>
          <Ionicons name="shield-checkmark" size={14} color={colors.trust} />
          <Text style={styles.trustedText}>Trusted drivers preferred</Text>
        </View>
      )}

      {/* CTA */}
      {onOfferHelp && (
        <View style={styles.ctaRow}>
          <ActionButton
            label="I can help"
            onPress={onOfferHelp}
            variant="primary"
            size="medium"
            fullWidth
            icon="hand-left-outline"
          />
        </View>
      )}
    </View>
  );

  // Don't wrap in TouchableOpacity when onOfferHelp is present — it already has a CTA button
  // inside, and nesting <button> elements causes accessibility warnings on web.
  if (onPress && !onOfferHelp) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        accessibilityRole="button"
        accessibilityLabel={`Ride request by ${riderName} from ${request.origin} to ${request.destination}`}
      >
        {cardContent}
      </TouchableOpacity>
    );
  }

  return (
    <View
      accessibilityRole="summary"
      accessibilityLabel={`Ride request by ${riderName} from ${request.origin} to ${request.destination}`}
    >
      {cardContent}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.requestCardBackground,
    borderRadius: 12,
    padding: cardPadding,
    gap: cardGap,
    ...shadows.card,
  },
  label: {
    fontFamily: textStyles.badge.fontFamily,
    fontSize: textStyles.badge.fontSize,
    lineHeight: textStyles.badge.lineHeight,
    fontWeight: textStyles.badge.fontWeight,
    letterSpacing: 1,
    color: colors.textMuted,
    textTransform: 'uppercase',
  },
  title: {
    fontFamily: textStyles.heading3.fontFamily,
    fontSize: textStyles.body.fontSize,
    lineHeight: textStyles.body.lineHeight,
    fontWeight: '700',
    color: colors.textPrimary,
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
  tagsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  tag: {
    backgroundColor: colors.communityLight,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 100,
  },
  tagText: {
    fontFamily: textStyles.badge.fontFamily,
    fontSize: textStyles.badge.fontSize,
    lineHeight: textStyles.badge.lineHeight,
    fontWeight: textStyles.badge.fontWeight,
    color: colors.community,
  },
  trustedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  trustedText: {
    fontFamily: textStyles.bodySmall.fontFamily,
    fontSize: textStyles.bodySmall.fontSize,
    lineHeight: textStyles.bodySmall.lineHeight,
    fontWeight: '500',
    color: colors.trust,
  },
  ctaRow: {
    paddingTop: spacing.xs,
  },
});
