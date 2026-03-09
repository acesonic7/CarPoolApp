import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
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
  inputHeight,
  shadows,
} from '../../src/design-system/tokens';
import { ActionButton } from '../../src/components';

const TIME_OPTIONS = ['Morning', 'Midday', 'Afternoon', 'Evening'];
const FLEXIBILITY_OPTIONS = [
  { label: 'Exact', value: 0 },
  { label: '\u00B115 min', value: 15 },
  { label: '\u00B130 min', value: 30 },
  { label: '\u00B11 hour', value: 60 },
];
const TRIP_TYPE_OPTIONS = ['One-way', 'Return'];
const SPECIAL_NEEDS_OPTIONS = [
  { label: 'Elderly assistance', key: 'elderlyAssistance' },
  { label: 'Child seat', key: 'childSeat' },
  { label: 'Accessibility', key: 'accessibility' },
  { label: 'Luggage', key: 'luggage' },
  { label: 'Women only', key: 'womenOnly' },
  { label: 'Trusted drivers only', key: 'trustedOnly' },
];

export default function NeedRideFormScreen() {
  const router = useRouter();

  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [dateOption, setDateOption] = useState<'today' | 'tomorrow' | 'custom'>('tomorrow');
  const [selectedTime, setSelectedTime] = useState('Morning');
  const [customTime, setCustomTime] = useState('');
  const [flexibility, setFlexibility] = useState(30);
  const [tripType, setTripType] = useState('One-way');
  const [passengers, setPassengers] = useState(1);
  const [specialNeeds, setSpecialNeeds] = useState<Record<string, boolean>>({});

  const toggleSpecialNeed = (key: string) => {
    setSpecialNeeds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const getDateLabel = () => {
    if (dateOption === 'today') return 'Today';
    if (dateOption === 'tomorrow') return 'Tomorrow';
    return 'Pick a date';
  };

  const handleSearch = () => {
    const timeValue = selectedTime === 'custom' ? customTime : selectedTime;
    router.push({
      pathname: '/need-ride/results',
      params: {
        from: from || 'Ano Chora',
        to: to || 'Town',
        date: dateOption,
        time: timeValue,
        flexibility: String(flexibility),
        tripType,
        passengers: String(passengers),
      },
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.heading}>Where do you need to go?</Text>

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

      {/* Preferred time */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Preferred time</Text>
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

      {/* Flexibility */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Flexibility</Text>
        <View style={styles.chipRow}>
          {FLEXIBILITY_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.value}
              style={[styles.chip, flexibility === opt.value && styles.chipActive]}
              onPress={() => setFlexibility(opt.value)}
            >
              <Text style={[styles.chipText, flexibility === opt.value && styles.chipTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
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

      {/* Passengers */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Passengers</Text>
        <View style={styles.stepperRow}>
          <TouchableOpacity
            style={styles.stepperButton}
            onPress={() => setPassengers(Math.max(1, passengers - 1))}
            disabled={passengers <= 1}
          >
            <Ionicons
              name="remove-circle-outline"
              size={28}
              color={passengers <= 1 ? colors.textMuted : colors.primary}
            />
          </TouchableOpacity>
          <Text style={styles.stepperValue}>{passengers}</Text>
          <TouchableOpacity
            style={styles.stepperButton}
            onPress={() => setPassengers(Math.min(4, passengers + 1))}
            disabled={passengers >= 4}
          >
            <Ionicons
              name="add-circle-outline"
              size={28}
              color={passengers >= 4 ? colors.textMuted : colors.primary}
            />
          </TouchableOpacity>
        </View>
      </View>

      {/* Special needs */}
      <View style={styles.fieldGroup}>
        <Text style={styles.label}>Special needs</Text>
        <View style={styles.chipRow}>
          {SPECIAL_NEEDS_OPTIONS.map((opt) => (
            <TouchableOpacity
              key={opt.key}
              style={[styles.chip, specialNeeds[opt.key] && styles.chipActive]}
              onPress={() => toggleSpecialNeed(opt.key)}
            >
              <Text style={[styles.chipText, specialNeeds[opt.key] && styles.chipTextActive]}>
                {opt.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* CTA */}
      <View style={styles.ctaContainer}>
        <ActionButton
          label="See available rides"
          onPress={handleSearch}
          variant="primary"
          size="large"
          fullWidth
          icon="search-outline"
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
  ctaContainer: {
    marginTop: spacing.lg,
  },
});
