import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  sectionGap,
  shadows,
  cardPadding,
} from '../src/design-system/tokens';
import { TrustBadge } from '../src/components';
import type { TrustBadgeType } from '../src/types';

interface BadgeInfo {
  type: TrustBadgeType;
  title: string;
  description: string;
}

const BADGE_INFO: BadgeInfo[] = [
  {
    type: 'verified-phone',
    title: 'Verified Phone',
    description: 'Phone number has been verified via SMS. Basic level of trust for all users.',
  },
  {
    type: 'verified-identity',
    title: 'Verified Identity',
    description: 'Identity verified through official documents. Higher level of trust and accountability.',
  },
  {
    type: 'regular-driver',
    title: 'Regular Driver',
    description: 'Has completed at least 5 rides as a driver with no cancellations or reports.',
  },
  {
    type: 'frequent-driver',
    title: 'Frequent Driver',
    description: 'Consistently offers rides to the community. At least 20 completed rides.',
  },
  {
    type: 'community-supported',
    title: 'Community Supported',
    description: 'Recognised by the community as a reliable and helpful member.',
  },
  {
    type: 'municipality-verified',
    title: 'Municipality Verified',
    description: 'Verified and endorsed by the local municipality. Highest level of trust.',
  },
  {
    type: 'designated-volunteer',
    title: 'Volunteer Driver',
    description: 'Registered volunteer who provides rides for those in need, often to hospitals or essential services.',
  },
  {
    type: 'trusted-route',
    title: 'Trusted Route',
    description: 'Regularly drives a specific route, making it well-established and reliable.',
  },
];

export default function CommunityScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* How trust works */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>How trust works</Text>
        <View style={styles.card}>
          <Text style={styles.bodyText}>
            Community Rides is built on trust between neighbours. Instead of anonymous ride-sharing,
            our system relies on real community connections and verified identities.
          </Text>
          <Text style={[styles.bodyText, { marginTop: spacing.md }]}>
            Every user starts with phone verification. As you participate more, offering and
            completing rides, you earn badges that show your reliability to others. Drivers and
            riders can see each other's badges before agreeing to share a ride.
          </Text>
          <Text style={[styles.bodyText, { marginTop: spacing.md }]}>
            The municipality and community coordinators can also endorse trusted members, providing
            an extra layer of accountability.
          </Text>
        </View>
      </View>

      {/* Badge types */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Badge types</Text>
        {BADGE_INFO.map((badge) => (
          <View key={badge.type} style={styles.badgeCard}>
            <View style={styles.badgeHeader}>
              <TrustBadge type={badge.type} size="medium" />
            </View>
            <Text style={styles.badgeTitle}>{badge.title}</Text>
            <Text style={styles.badgeDescription}>{badge.description}</Text>
          </View>
        ))}
      </View>

      {/* Safety features */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Safety features</Text>
        <View style={styles.card}>
          <View style={styles.featureList}>
            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="shield-checkmark" size={20} color={colors.trust} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Verified profiles</Text>
                <Text style={styles.featureDescription}>
                  All users verify their phone number. Identity verification is available for higher trust.
                </Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="people" size={20} color={colors.community} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Community-based</Text>
                <Text style={styles.featureDescription}>
                  All rides happen within your local community. You are sharing rides with neighbours, not strangers.
                </Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="flag" size={20} color={colors.danger} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Reporting system</Text>
                <Text style={styles.featureDescription}>
                  Report any concern confidentially. Community coordinators review all reports promptly.
                </Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="navigate" size={20} color={colors.primary} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Known pickup points</Text>
                <Text style={styles.featureDescription}>
                  Meet at established, well-known public locations in your area.
                </Text>
              </View>
            </View>

            <View style={styles.featureItem}>
              <View style={styles.featureIcon}>
                <Ionicons name="star" size={20} color={colors.community} />
              </View>
              <View style={styles.featureTextContainer}>
                <Text style={styles.featureTitle}>Track record</Text>
                <Text style={styles.featureDescription}>
                  See completed rides, cancellation rates, and community standing before booking.
                </Text>
              </View>
            </View>
          </View>
        </View>
      </View>

      {/* Community guidelines */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Community guidelines</Text>
        <View style={styles.card}>
          <View style={styles.guidelineList}>
            <View style={styles.guidelineItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.success} />
              <Text style={styles.guidelineText}>
                Be respectful and courteous to all riders and drivers
              </Text>
            </View>
            <View style={styles.guidelineItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.success} />
              <Text style={styles.guidelineText}>
                Be punctual and communicate any changes promptly
              </Text>
            </View>
            <View style={styles.guidelineItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.success} />
              <Text style={styles.guidelineText}>
                Keep the vehicle clean and drive safely
              </Text>
            </View>
            <View style={styles.guidelineItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.success} />
              <Text style={styles.guidelineText}>
                Honour your commitments and avoid last-minute cancellations
              </Text>
            </View>
            <View style={styles.guidelineItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.success} />
              <Text style={styles.guidelineText}>
                Prioritise essential trips for elderly and vulnerable community members
              </Text>
            </View>
            <View style={styles.guidelineItem}>
              <Ionicons name="checkmark-circle" size={18} color={colors.success} />
              <Text style={styles.guidelineText}>
                Report any concerns through the app rather than confronting people directly
              </Text>
            </View>
          </View>
        </View>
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
  section: {
    marginBottom: sectionGap,
  },
  sectionTitle: {
    ...textStyles.heading2,
    color: colors.textPrimary,
    marginBottom: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: cardPadding,
    ...shadows.card,
  },
  bodyText: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
  badgeCard: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: cardPadding,
    marginBottom: spacing.md,
    ...shadows.card,
  },
  badgeHeader: {
    marginBottom: spacing.sm,
  },
  badgeTitle: {
    ...textStyles.heading3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  badgeDescription: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
  featureList: {
    gap: spacing.xl,
  },
  featureItem: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  featureIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  featureTextContainer: {
    flex: 1,
  },
  featureTitle: {
    ...textStyles.label,
    color: colors.textPrimary,
    fontWeight: '600',
    marginBottom: spacing.xs,
  },
  featureDescription: {
    ...textStyles.bodySmall,
    color: colors.textSecondary,
  },
  guidelineList: {
    gap: spacing.md,
  },
  guidelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  guidelineText: {
    ...textStyles.body,
    color: colors.textPrimary,
    flex: 1,
  },
});
