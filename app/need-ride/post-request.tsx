import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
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
  inputHeight,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { ActionButton } from '../../src/components';

export default function PostRequestScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    from: string;
    to: string;
    date: string;
    time: string;
    flexibility: string;
  }>();

  const from = params.from || 'Ano Chora';
  const to = params.to || 'Town';
  const dateLabel = params.date === 'today' ? 'Today' : params.date === 'tomorrow' ? 'Tomorrow' : params.date || 'Tomorrow';
  const time = params.time || '09:00';
  const flexibility = params.flexibility || '30';

  const [note, setNote] = useState('');
  const [trustedOnly, setTrustedOnly] = useState(false);
  const [essentialTrip, setEssentialTrip] = useState(false);
  const [returnNeeded, setReturnNeeded] = useState(false);

  const addRequest = useAppStore((s) => s.addRequest);
  const currentUser = useAppStore((s) => s.currentUser);

  const handlePost = () => {
    if (!currentUser) return;

    const newRequest = {
      id: `req-${Date.now()}`,
      riderId: currentUser.id,
      status: 'open' as const,
      origin: from,
      originCoords: null,
      destination: to,
      destinationCoords: null,
      pickupPointPreferenceId: null,
      requestedDate: new Date().toISOString(),
      preferredTime: time,
      flexibilityMinutes: parseInt(flexibility, 10) || 30,
      passengers: 1,
      returnNeeded,
      returnTime: null,
      returnFlexibilityMinutes: null,
      specialNeeds: {
        elderlyAssistance: false,
        childSeat: false,
        accessibility: false,
        luggage: false,
        womenOnly: false,
        trustedOnly,
      },
      tripCategory: essentialTrip ? ('essential' as const) : ('routine' as const),
      matchedRideId: null,
      note: note || null,
      createdAt: new Date().toISOString(),
      expiresAt: new Date(Date.now() + 48 * 60 * 60 * 1000).toISOString(),
    };

    addRequest(newRequest);
    Alert.alert(
      'Request Posted',
      'Your ride request has been posted. Drivers in your area will be able to see it.',
      [
        {
          text: 'View My Trips',
          onPress: () => router.replace('/(tabs)/my-trips'),
        },
      ],
    );
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Post your request</Text>

      {/* Trip summary */}
      <View style={styles.summaryCard}>
        <Text style={styles.summaryLabel}>Trip summary</Text>
        <View style={styles.summaryRow}>
          <Ionicons name="navigate-outline" size={16} color={colors.primary} />
          <Text style={styles.summaryText}>
            {from} {'\u2192'} {to}
          </Text>
        </View>
        <View style={styles.summaryRow}>
          <Ionicons name="time-outline" size={16} color={colors.textSecondary} />
          <Text style={styles.summaryDetailText}>
            {dateLabel} {'\u00B7'} ~{time} ({'\u00B1'}{flexibility} min)
          </Text>
        </View>
      </View>

      {/* Note */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Add a note (optional)</Text>
        <TextInput
          style={styles.textArea}
          placeholder="Any details drivers should know?"
          placeholderTextColor={colors.textMuted}
          value={note}
          onChangeText={setNote}
          multiline
          numberOfLines={3}
          textAlignVertical="top"
        />
      </View>

      {/* Toggles */}
      <View style={styles.toggleGroup}>
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Ionicons name="shield-checkmark" size={20} color={colors.trust} />
            <View style={styles.toggleTextContainer}>
              <Text style={styles.toggleLabel}>Trusted drivers only</Text>
              <Text style={styles.toggleDescription}>
                Only verified and trusted drivers can respond
              </Text>
            </View>
          </View>
          <Switch
            value={trustedOnly}
            onValueChange={setTrustedOnly}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={trustedOnly ? colors.primary : colors.surface}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Ionicons name="medkit" size={20} color={colors.essential} />
            <View style={styles.toggleTextContainer}>
              <Text style={styles.toggleLabel}>Essential trip</Text>
              <Text style={styles.toggleDescription}>
                Hospital, school, port, or other essential destination
              </Text>
            </View>
          </View>
          <Switch
            value={essentialTrip}
            onValueChange={setEssentialTrip}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={essentialTrip ? colors.primary : colors.surface}
          />
        </View>

        <View style={styles.divider} />

        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Ionicons name="swap-horizontal" size={20} color={colors.primary} />
            <View style={styles.toggleTextContainer}>
              <Text style={styles.toggleLabel}>Also need a return ride</Text>
              <Text style={styles.toggleDescription}>
                Let drivers know you need transport back too
              </Text>
            </View>
          </View>
          <Switch
            value={returnNeeded}
            onValueChange={setReturnNeeded}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={returnNeeded ? colors.primary : colors.surface}
          />
        </View>
      </View>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <ActionButton
          label="Post request"
          onPress={handlePost}
          variant="primary"
          size="large"
          fullWidth
          icon="paper-plane-outline"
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
  heading: {
    ...textStyles.heading2,
    color: colors.textPrimary,
    marginBottom: sectionGap,
  },
  summaryCard: {
    backgroundColor: colors.primaryLight,
    borderRadius: 12,
    padding: cardPadding,
    marginBottom: sectionGap,
    gap: spacing.sm,
  },
  summaryLabel: {
    ...textStyles.label,
    color: colors.primary,
    marginBottom: spacing.xs,
  },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  summaryText: {
    ...textStyles.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  summaryDetailText: {
    ...textStyles.bodySmall,
    color: colors.textSecondary,
  },
  fieldGroup: {
    marginBottom: spacing.xl,
  },
  label: {
    ...textStyles.label,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  textArea: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    padding: spacing.lg,
    minHeight: 100,
    ...textStyles.body,
    color: colors.textPrimary,
  },
  toggleGroup: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: cardPadding,
    marginBottom: sectionGap,
    ...shadows.card,
  },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: spacing.sm,
  },
  toggleInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    flex: 1,
    gap: spacing.md,
    marginRight: spacing.md,
  },
  toggleTextContainer: {
    flex: 1,
  },
  toggleLabel: {
    ...textStyles.body,
    color: colors.textPrimary,
    fontWeight: '600',
  },
  toggleDescription: {
    ...textStyles.bodySmall,
    color: colors.textSecondary,
    marginTop: spacing.xs,
  },
  divider: {
    height: 1,
    backgroundColor: colors.borderLight,
    marginVertical: spacing.xs,
  },
  ctaContainer: {
    marginTop: spacing.lg,
  },
});
