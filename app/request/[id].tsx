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
import { ActionButton, EmptyState, TrustBadge } from '../../src/components';

const formatFlexibility = (minutes: number): string => {
  if (minutes >= 60) {
    const hours = Math.floor(minutes / 60);
    return `\u00B1${hours} ${hours === 1 ? 'hour' : 'hours'}`;
  }
  return `\u00B1${minutes} min`;
};

const CATEGORY_LABELS: Record<string, string> = {
  routine: 'Routine',
  essential: 'Essential',
  volunteer: 'Volunteer',
  supported: 'Supported',
};

export default function RequestDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const requests = useAppStore((s) => s.requests);
  const currentUser = useAppStore((s) => s.currentUser);
  const request = requests.find((r) => r.id === id);

  if (!request) {
    return (
      <EmptyState
        icon="alert-circle-outline"
        title="Request not found"
        message="This request may have been removed or is no longer available."
        actionLabel="Go back"
        onAction={() => router.back()}
      />
    );
  }

  const rider = mockUsers.find((u) => u.id === request.riderId);
  const riderName = rider ? `${rider.firstName} ${rider.lastInitial}.` : 'Unknown';
  const isOwnRequest = currentUser?.id === request.riderId;

  // Build special needs tags
  const needsTags: string[] = [];
  if (request.specialNeeds.elderlyAssistance) needsTags.push('Elderly assistance');
  if (request.specialNeeds.childSeat) needsTags.push('Child seat needed');
  if (request.specialNeeds.accessibility) needsTags.push('Accessibility');
  if (request.specialNeeds.luggage) needsTags.push('Luggage');
  if (request.specialNeeds.womenOnly) needsTags.push('Women only');

  const handleOfferHelp = () => {
    Alert.alert(
      'Offer Sent',
      `You have offered to help ${riderName}. They will be notified and can confirm.`,
      [{ text: 'OK' }],
    );
  };

  const handleEditRequest = () => {
    Alert.alert(
      'Manage Request',
      'What would you like to do?',
      [
        { text: 'Edit request', onPress: () => {} },
        { text: 'Cancel request', style: 'destructive', onPress: () => {} },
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
        {/* Request label */}
        <Text style={styles.requestLabel}>REQUEST</Text>

        {/* Rider info */}
        <View style={styles.riderSection}>
          <View style={styles.riderAvatar}>
            <Ionicons name="person" size={28} color={colors.textInverse} />
          </View>
          <View style={styles.riderInfo}>
            <Text style={styles.riderName}>{riderName} needs a ride</Text>
            {rider && rider.trustProfile.badges.length > 0 && (
              <View style={styles.riderBadges}>
                {rider.trustProfile.badges.slice(0, 2).map((badge, index) => (
                  <TrustBadge key={`${badge.type}-${index}`} type={badge.type} size="small" />
                ))}
              </View>
            )}
          </View>
        </View>

        {/* Route */}
        <View style={styles.card}>
          <View style={styles.routeSection}>
            <View style={styles.routePoint}>
              <View style={styles.routeDot} />
              <View style={styles.routeTextContainer}>
                <Text style={styles.routeLabel}>From</Text>
                <Text style={styles.routeValue}>{request.origin}</Text>
              </View>
            </View>
            <View style={styles.routeLine} />
            <View style={styles.routePoint}>
              <View style={[styles.routeDot, styles.routeDotDestination]} />
              <View style={styles.routeTextContainer}>
                <Text style={styles.routeLabel}>To</Text>
                <Text style={styles.routeValue}>{request.destination}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Date, time, and flexibility */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Ionicons name="calendar-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{request.requestedDate}</Text>
            </View>
          </View>
          <View style={styles.divider} />
          <View style={styles.detailRow}>
            <Ionicons name="time-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Preferred time</Text>
              <Text style={styles.detailValue}>
                ~{request.preferredTime} ({formatFlexibility(request.flexibilityMinutes)})
              </Text>
            </View>
          </View>
        </View>

        {/* Passengers */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Ionicons name="people-outline" size={18} color={colors.textSecondary} />
            <View style={styles.detailTextContainer}>
              <Text style={styles.detailLabel}>Passengers</Text>
              <Text style={styles.detailValue}>
                {request.passengers} {request.passengers === 1 ? 'person' : 'people'}
              </Text>
            </View>
          </View>
          {request.returnNeeded && (
            <>
              <View style={styles.divider} />
              <View style={styles.detailRow}>
                <Ionicons name="swap-horizontal-outline" size={18} color={colors.primary} />
                <View style={styles.detailTextContainer}>
                  <Text style={styles.detailLabel}>Return ride needed</Text>
                  <Text style={styles.detailValue}>
                    {request.returnTime
                      ? `~${request.returnTime} (${formatFlexibility(request.returnFlexibilityMinutes || 60)})`
                      : 'Time flexible'}
                  </Text>
                </View>
              </View>
            </>
          )}
        </View>

        {/* Special needs */}
        {needsTags.length > 0 && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Special needs</Text>
            <View style={styles.tagsRow}>
              {needsTags.map((tag) => (
                <View key={tag} style={styles.needTag}>
                  <Text style={styles.needTagText}>{tag}</Text>
                </View>
              ))}
            </View>
          </View>
        )}

        {/* Trusted only */}
        {request.specialNeeds.trustedOnly && (
          <View style={styles.trustedCard}>
            <Ionicons name="shield-checkmark" size={18} color={colors.trust} />
            <Text style={styles.trustedText}>Trusted drivers preferred</Text>
          </View>
        )}

        {/* Trip category */}
        {request.tripCategory && request.tripCategory !== 'routine' && (
          <View style={styles.card}>
            <View style={styles.detailRow}>
              <Ionicons name="flag-outline" size={18} color={colors.essential} />
              <View style={styles.detailTextContainer}>
                <Text style={styles.detailLabel}>Trip type</Text>
                <Text style={styles.detailValue}>
                  {CATEGORY_LABELS[request.tripCategory] || request.tripCategory}
                </Text>
              </View>
            </View>
          </View>
        )}

        {/* Note */}
        {request.note && (
          <View style={styles.card}>
            <Text style={styles.sectionLabel}>Note from rider</Text>
            <Text style={styles.noteText}>{request.note}</Text>
          </View>
        )}

        {/* Status */}
        <View style={styles.card}>
          <View style={styles.detailRow}>
            <Ionicons name="ellipse" size={10} color={request.status === 'open' ? colors.success : colors.textMuted} />
            <Text style={styles.statusText}>
              {request.status === 'open' ? 'Open' :
               request.status === 'matched' ? 'Matched' :
               request.status === 'fulfilled' ? 'Fulfilled' :
               request.status === 'expired' ? 'Expired' : 'Cancelled'}
            </Text>
          </View>
        </View>
      </ScrollView>

      {/* Bottom action */}
      <View style={styles.bottomBar}>
        {isOwnRequest ? (
          <ActionButton
            label="Edit or cancel"
            onPress={handleEditRequest}
            variant="outline"
            size="large"
            fullWidth
            icon="create-outline"
          />
        ) : (
          <ActionButton
            label="I can help"
            onPress={handleOfferHelp}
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
  requestLabel: {
    ...textStyles.badge,
    color: colors.textMuted,
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: spacing.sm,
  },
  riderSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: sectionGap,
  },
  riderAvatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: colors.community,
    justifyContent: 'center',
    alignItems: 'center',
  },
  riderInfo: {
    flex: 1,
    gap: spacing.sm,
  },
  riderName: {
    ...textStyles.heading3,
    color: colors.textPrimary,
  },
  riderBadges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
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
  needTag: {
    backgroundColor: colors.communityLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 100,
  },
  needTagText: {
    ...textStyles.badge,
    color: colors.community,
  },
  trustedCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.trustLight,
    borderRadius: 12,
    padding: cardPadding,
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  trustedText: {
    ...textStyles.label,
    color: colors.trust,
    fontWeight: '600',
  },
  noteText: {
    ...textStyles.body,
    color: colors.textPrimary,
    fontStyle: 'italic',
  },
  statusText: {
    ...textStyles.label,
    color: colors.textSecondary,
    fontWeight: '500',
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
