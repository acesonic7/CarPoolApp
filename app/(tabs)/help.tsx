import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useRouter } from 'expo-router';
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

export default function HelpScreen() {
  const router = useRouter();

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* How it works */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="information-circle-outline" size={24} color={colors.primary} />
          <Text style={styles.cardTitle}>How it works</Text>
        </View>
        <Text style={styles.cardBody}>
          Community Rides connects neighbours who need transport with those who have spare seats.
          Drivers share their planned routes, and riders request seats. It is simple, safe,
          and built on trust within your local community.
        </Text>
        <View style={styles.stepsList}>
          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>1</Text>
            </View>
            <Text style={styles.stepText}>Browse available rides or post a request</Text>
          </View>
          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>2</Text>
            </View>
            <Text style={styles.stepText}>Request a seat or offer to help</Text>
          </View>
          <View style={styles.step}>
            <View style={styles.stepNumber}>
              <Text style={styles.stepNumberText}>3</Text>
            </View>
            <Text style={styles.stepText}>Meet at the pickup point and travel together</Text>
          </View>
        </View>
      </View>

      {/* Trust & badges */}
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.7}
        onPress={() => router.push('/community')}
        accessibilityRole="button"
      >
        <View style={styles.cardHeader}>
          <Ionicons name="shield-checkmark-outline" size={24} color={colors.trust} />
          <Text style={styles.cardTitle}>Trust & badges</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} style={styles.chevron} />
        </View>
        <Text style={styles.cardBody}>
          Learn how our trust system works, what badges mean, and how drivers
          and riders build their reputation.
        </Text>
      </TouchableOpacity>

      {/* Safety tips */}
      <View style={styles.card}>
        <View style={styles.cardHeader}>
          <Ionicons name="warning-outline" size={24} color={colors.community} />
          <Text style={styles.cardTitle}>Safety tips</Text>
        </View>
        <View style={styles.tipsList}>
          <View style={styles.tip}>
            <Ionicons name="checkmark" size={16} color={colors.trust} />
            <Text style={styles.tipText}>Always share your trip details with someone you trust</Text>
          </View>
          <View style={styles.tip}>
            <Ionicons name="checkmark" size={16} color={colors.trust} />
            <Text style={styles.tipText}>Meet at well-known public pickup points</Text>
          </View>
          <View style={styles.tip}>
            <Ionicons name="checkmark" size={16} color={colors.trust} />
            <Text style={styles.tipText}>Check driver badges and community standing before riding</Text>
          </View>
          <View style={styles.tip}>
            <Ionicons name="checkmark" size={16} color={colors.trust} />
            <Text style={styles.tipText}>Trust your instincts - you can always cancel</Text>
          </View>
          <View style={styles.tip}>
            <Ionicons name="checkmark" size={16} color={colors.trust} />
            <Text style={styles.tipText}>Keep your phone charged during the ride</Text>
          </View>
          <View style={styles.tip}>
            <Ionicons name="checkmark" size={16} color={colors.trust} />
            <Text style={styles.tipText}>Wear your seatbelt at all times</Text>
          </View>
        </View>
      </View>

      {/* Report a concern */}
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.7}
        onPress={() =>
          Alert.alert(
            'Report a Concern',
            'In the full version, this will open a report form. For now, please contact your community coordinator.',
          )
        }
        accessibilityRole="button"
      >
        <View style={styles.cardHeader}>
          <Ionicons name="flag-outline" size={24} color={colors.danger} />
          <Text style={styles.cardTitle}>Report a concern</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} style={styles.chevron} />
        </View>
        <Text style={styles.cardBody}>
          Something does not feel right? Report any safety concern or
          inappropriate behaviour. All reports are confidential.
        </Text>
      </TouchableOpacity>

      {/* Emergency contacts */}
      <TouchableOpacity
        style={styles.card}
        activeOpacity={0.7}
        onPress={() =>
          Alert.alert(
            'Emergency Contacts',
            'In an emergency, call 112 (EU emergency number) or 100 (Greek police). Your community coordinator can also be reached through the app.',
          )
        }
        accessibilityRole="button"
      >
        <View style={styles.cardHeader}>
          <Ionicons name="call-outline" size={24} color={colors.essential} />
          <Text style={styles.cardTitle}>Emergency contacts</Text>
          <Ionicons name="chevron-forward" size={20} color={colors.textMuted} style={styles.chevron} />
        </View>
        <Text style={styles.cardBody}>
          Quick access to emergency numbers and your community coordinator.
        </Text>
      </TouchableOpacity>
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
    gap: spacing.lg,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: cardPadding,
    ...shadows.card,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  cardTitle: {
    ...textStyles.heading3,
    color: colors.textPrimary,
    flex: 1,
  },
  chevron: {
    marginLeft: 'auto',
  },
  cardBody: {
    ...textStyles.body,
    color: colors.textSecondary,
  },
  stepsList: {
    marginTop: spacing.lg,
    gap: spacing.md,
  },
  step: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  stepNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepNumberText: {
    ...textStyles.label,
    color: colors.primary,
    fontWeight: '700',
  },
  stepText: {
    ...textStyles.body,
    color: colors.textPrimary,
    flex: 1,
  },
  tipsList: {
    marginTop: spacing.sm,
    gap: spacing.md,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.sm,
  },
  tipText: {
    ...textStyles.body,
    color: colors.textPrimary,
    flex: 1,
  },
});
