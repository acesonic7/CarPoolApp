import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Switch,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  sectionGap,
  inputHeight,
  shadows,
  cardPadding,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { ActionButton } from '../../src/components';

const CONTRIBUTION_OPTIONS = ['Free', 'Small contribution'];
const TRIP_TYPE_OPTIONS = ['One-time', 'Recurring'];
const DAY_OPTIONS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIME_OPTIONS = ['Morning', 'Midday', 'Afternoon', 'Evening'];
const PREFERENCE_OPTIONS = [
  { label: 'No smoking', key: 'noSmoking' },
  { label: 'Luggage OK', key: 'luggageOk' },
  { label: 'Pet-friendly', key: 'petFriendly' },
  { label: 'Women only', key: 'womenOnly' },
  { label: 'Elderly-friendly', key: 'elderlyFriendly' },
  { label: 'Child seat available', key: 'childSeatAvailable' },
];

export default function OfferRideFormScreen() {
  const router = useRouter();
  const addRide = useAppStore((s) => s.addRide);
  const currentUser = useAppStore((s) => s.currentUser);

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [selectedTime, setSelectedTime] = useState('Morning');
  const [customTime, setCustomTime] = useState('');
  const [dateOption, setDateOption] = useState<'today' | 'tomorrow' | 'custom'>('tomorrow');
  const [seats, setSeats] = useState(2);
  const [pickupPoint, setPickupPoint] = useState('');
  const [contributionType, setContributionType] = useState('Free');
  const [contributionAmount, setContributionAmount] = useState('');
  const [tripType, setTripType] = useState('One-time');
  const [recurringDays, setRecurringDays] = useState<Record<string, boolean>>({});
  const [preferences, setPreferences] = useState<Record<string, boolean>>({});
  const [offerReturn, setOfferReturn] = useState(false);

  const toggleDay = (day: string) => {
    setRecurringDays((prev) => ({ ...prev, [day]: !prev[day] }));
  };

  const togglePreference = (key: string) => {
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getTimeValue = () => {
    if (selectedTime === 'custom') return customTime || '09:00';
    switch (selectedTime) {
      case 'Morning': return '08:30';
      case 'Midday': return '12:00';
      case 'Afternoon': return '15:00';
      case 'Evening': return '18:00';
      default: return '09:00';
    }
  };

  const handlePublish = () => {
    if (!currentUser) return;

    const contribution =
      contributionType === 'Free'
        ? null
        : parseFloat(contributionAmount) || 3;

    const newRide = {
      id: `ride-${Date.now()}`,
      driverId: currentUser.id,
      status: 'published' as const,
      rideType: tripType === 'Recurring' ? ('recurring-instance' as const) : ('one-off' as const),
      recurringRuleId: null,
      origin: from || 'Ano Chora',
      originCoords: null,
      destination: to || 'Town',
      destinationCoords: null,
      pickupPointId: null,
      pickupPointCustom: pickupPoint || null,
      departureDate: new Date().toISOString(),
      departureTime: getTimeValue(),
      flexibilityMinutes: 10,
      totalSeats: seats,
      availableSeats: seats,
      contribution,
      contributionNote: contributionType === 'Free' ? null : 'Gas share',
      preferences: {
        noSmoking: !!preferences.noSmoking,
        luggageOk: !!preferences.luggageOk,
        petFriendly: !!preferences.petFriendly,
        womenOnly: !!preferences.womenOnly,
        elderlyFriendly: !!preferences.elderlyFriendly,
        childSeatAvailable: !!preferences.childSeatAvailable,
      },
      returnRideId: null,
      supportTags: [] as any[],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      departedAt: null,
      completedAt: null,
    };

    addRide(newRide);
    router.push({
      pathname: '/offer-ride/confirm',
      params: { rideId: newRide.id },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Share your ride</Text>

      {/* From */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>From</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="location-outline" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="Your village or area"
            placeholderTextColor={colors.textMuted}
            value={from}
            onChangeText={setFrom}
          />
        </View>
      </View>

      {/* To */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>To</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="navigate-outline" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="Where are you going?"
            placeholderTextColor={colors.textMuted}
            value={to}
            onChangeText={setTo}
          />
        </View>
      </View>

      {/* Departure time */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Departure time</Text>
        <View style={styles.chipRow}>
          {TIME_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[styles.chip, selectedTime === opt && styles.chipActive]}
              onPress={() => setSelectedTime(opt)}
            >
              <Text style={[styles.chipText, selectedTime === opt && styles.chipTextActive]}>
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        <TouchableOpacity
          style={[styles.chip, selectedTime === 'custom' && styles.chipActive, { marginTop: spacing.sm }]}
          onPress={() => setSelectedTime('custom')}
        >
          <Text style={[styles.chipText, selectedTime === 'custom' && styles.chipTextActive]}>
            Custom time
          </Text>
        </TouchableOpacity>
        {selectedTime === 'custom' && (
          <TextInput
            style={[styles.inputContainer, { marginTop: spacing.sm }]}
            placeholder="e.g., 09:30"
            placeholderTextColor={colors.textMuted}
            value={customTime}
            onChangeText={setCustomTime}
            keyboardType="numbers-and-punctuation"
          />
        )}
      </View>

      {/* Date */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Date</Text>
        <View style={styles.chipRow}>
          {(['today', 'tomorrow'] as const).map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[styles.chip, dateOption === opt && styles.chipActive]}
              onPress={() => setDateOption(opt)}
            >
              <Text style={[styles.chipText, dateOption === opt && styles.chipTextActive]}>
                {opt === 'today' ? 'Today' : 'Tomorrow'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Seats available */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Seats available</Text>
        <View style={styles.stepperRow}>
          <TouchableOpacity
            style={styles.stepperButton}
            onPress={() => setSeats(Math.max(1, seats - 1))}
            disabled={seats <= 1}
          >
            <Ionicons
              name="remove-circle-outline"
              size={28}
              color={seats <= 1 ? colors.textMuted : colors.primary}
            />
          </TouchableOpacity>
          <Text style={styles.stepperValue}>{seats}</Text>
          <TouchableOpacity
            style={styles.stepperButton}
            onPress={() => setSeats(Math.min(4, seats + 1))}
            disabled={seats >= 4}
          >
            <Ionicons
              name="add-circle-outline"
              size={28}
              color={seats >= 4 ? colors.textMuted : colors.primary}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Pickup point */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Pickup point</Text>
        <View style={styles.inputContainer}>
          <Ionicons name="pin-outline" size={20} color={colors.textMuted} />
          <TextInput
            style={styles.input}
            placeholder="e.g., Village Square"
            placeholderTextColor={colors.textMuted}
            value={pickupPoint}
            onChangeText={setPickupPoint}
          />
        </View>
      </View>

      {/* Contribution */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Contribution</Text>
        <View style={styles.chipRow}>
          {CONTRIBUTION_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[styles.chip, contributionType === opt && styles.chipActive]}
              onPress={() => setContributionType(opt)}
            >
              <Text style={[styles.chipText, contributionType === opt && styles.chipTextActive]}>
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
        {contributionType === 'Small contribution' && (
          <View style={[styles.inputContainer, { marginTop: spacing.sm }]}>
            <Text style={styles.currencySymbol}>{'\u20AC'}</Text>
            <TextInput
              style={styles.input}
              placeholder="Amount (e.g., 3)"
              placeholderTextColor={colors.textMuted}
              value={contributionAmount}
              onChangeText={setContributionAmount}
              keyboardType="numeric"
            />
          </View>
        )}
      </View>

      {/* Trip type */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Trip type</Text>
        <View style={styles.chipRow}>
          {TRIP_TYPE_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt}
              style={[styles.chip, tripType === opt && styles.chipActive]}
              onPress={() => setTripType(opt)}
            >
              <Text style={[styles.chipText, tripType === opt && styles.chipTextActive]}>
                {opt}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recurring days */}
      {tripType === 'Recurring' && (
        <View style={styles.fieldGroup}>
          <Text style={styles.label}>Which days?</Text>
          <View style={styles.chipRow}>
            {DAY_OPTIONS.map((day) => (
              <TouchableOpacity
                key={day}
                style={[styles.dayChip, recurringDays[day] && styles.chipActive]}
                onPress={() => toggleDay(day)}
              >
                <Text style={[styles.chipText, recurringDays[day] && styles.chipTextActive]}>
                  {day}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      )}

      {/* Preferences */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Preferences</Text>
        <View style={styles.chipRow}>
          {PREFERENCE_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              style={[styles.chip, preferences[opt.key] && styles.chipActive]}
              onPress={() => togglePreference(opt.key)}
            >
              <Text style={[styles.chipText, preferences[opt.key] && styles.chipTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Return ride toggle */}
      <View style={styles.toggleCard}>
        <View style={styles.toggleRow}>
          <View style={styles.toggleInfo}>
            <Ionicons name="swap-horizontal" size={20} color={colors.primary} />
            <View style={styles.toggleTextContainer}>
              <Text style={styles.toggleLabel}>Also offer a return ride</Text>
              <Text style={styles.toggleDescription}>
                Let riders know you can bring them back
              </Text>
            </View>
          </View>
          <Switch
            value={offerReturn}
            onValueChange={setOfferReturn}
            trackColor={{ false: colors.border, true: colors.primaryLight }}
            thumbColor={offerReturn ? colors.primary : colors.surface}
          />
        </View>
      </View>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <ActionButton
          label="Publish ride"
          onPress={handlePublish}
          variant="primary"
          size="large"
          fullWidth
          icon="megaphone-outline"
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
  fieldGroup: {
    marginBottom: spacing.xl,
  },
  label: {
    ...textStyles.label,
    color: colors.textPrimary,
    marginBottom: spacing.sm,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: spacing.lg,
    height: inputHeight,
    gap: spacing.sm,
  },
  input: {
    flex: 1,
    ...textStyles.body,
    color: colors.textPrimary,
  },
  currencySymbol: {
    ...textStyles.body,
    color: colors.textSecondary,
    fontWeight: '600',
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  chip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 100,
    backgroundColor: colors.secondaryLight,
    minHeight: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  dayChip: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.secondaryLight,
    justifyContent: 'center',
    alignItems: 'center',
  },
  chipActive: {
    backgroundColor: colors.primary,
  },
  chipText: {
    ...textStyles.label,
    color: colors.textSecondary,
  },
  chipTextActive: {
    color: colors.textInverse,
  },
  stepperRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xl,
  },
  stepperButton: {
    width: 48,
    height: 48,
    justifyContent: 'center',
    alignItems: 'center',
  },
  stepperValue: {
    ...textStyles.heading2,
    color: colors.textPrimary,
    minWidth: 32,
    textAlign: 'center',
  },
  toggleCard: {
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
  ctaContainer: {
    marginTop: spacing.lg,
  },
});
