import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, textStyles, spacing, minTapTarget } from '../../design-system/tokens';

export interface RouteChipProps {
  origin: string;
  destination: string;
  onPress?: () => void;
}

export const RouteChip: React.FC<RouteChipProps> = ({ origin, destination, onPress }) => {
  const content = (
    <View style={styles.container}>
      <Text style={styles.text} numberOfLines={1}>
        {origin}
      </Text>
      <Ionicons
        name="arrow-forward"
        size={14}
        color={colors.textSecondary}
        style={styles.arrow}
      />
      <Text style={styles.text} numberOfLines={1}>
        {destination}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        onPress={onPress}
        activeOpacity={0.7}
        style={styles.touchable}
        accessibilityRole="button"
        accessibilityLabel={`Route from ${origin} to ${destination}`}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return (
    <View
      accessibilityRole="text"
      accessibilityLabel={`Route from ${origin} to ${destination}`}
    >
      {content}
    </View>
  );
};

const styles = StyleSheet.create({
  touchable: {
    minHeight: minTapTarget,
    justifyContent: 'center',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.secondaryLight,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: 8,
    alignSelf: 'flex-start',
  },
  text: {
    fontFamily: textStyles.body.fontFamily,
    fontSize: textStyles.body.fontSize,
    lineHeight: textStyles.body.lineHeight,
    fontWeight: textStyles.body.fontWeight,
    color: colors.textPrimary,
    flexShrink: 1,
  },
  arrow: {
    marginHorizontal: spacing.sm,
  },
});
