import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, textStyles, spacing } from '../../design-system/tokens';

export type TripState =
  | 'pending'
  | 'confirmed'
  | 'full'
  | 'departing-soon'
  | 'in-progress'
  | 'completed'
  | 'cancelled';

export interface TripStateIndicatorProps {
  state: TripState;
}

interface StateConfig {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  color: string;
}

const stateConfigs: Record<TripState, StateConfig> = {
  pending: {
    icon: 'ellipse',
    label: 'Pending',
    color: colors.community,
  },
  confirmed: {
    icon: 'checkmark-circle',
    label: 'Confirmed',
    color: colors.success,
  },
  full: {
    icon: 'ellipse',
    label: 'Full',
    color: colors.textMuted,
  },
  'departing-soon': {
    icon: 'ellipse',
    label: 'Departing soon',
    color: colors.supported,
  },
  'in-progress': {
    icon: 'ellipse',
    label: 'In progress',
    color: colors.supported,
  },
  completed: {
    icon: 'checkmark-circle',
    label: 'Completed',
    color: colors.textMuted,
  },
  cancelled: {
    icon: 'close-circle',
    label: 'Cancelled',
    color: colors.danger,
  },
};

export const TripStateIndicator: React.FC<TripStateIndicatorProps> = ({ state }) => {
  const config = stateConfigs[state];

  return (
    <View
      style={styles.container}
      accessibilityRole="text"
      accessibilityLabel={`Trip status: ${config.label}`}
    >
      <Ionicons name={config.icon} size={10} color={config.color} />
      <Text style={[styles.label, { color: config.color }]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  label: {
    fontFamily: textStyles.label.fontFamily,
    fontSize: textStyles.label.fontSize,
    lineHeight: textStyles.label.lineHeight,
    fontWeight: textStyles.label.fontWeight,
    letterSpacing: textStyles.label.letterSpacing,
  },
});
