import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  shadows,
  cardPadding,
  minTapTarget,
} from '../../design-system/tokens';

export interface FallbackActionCardProps {
  icon: string;
  title: string;
  description: string;
  onPress: () => void;
}

export const FallbackActionCard: React.FC<FallbackActionCardProps> = ({
  icon,
  title,
  description,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      style={styles.container}
      accessibilityRole="button"
      accessibilityLabel={`${title}. ${description}`}
    >
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon as keyof typeof Ionicons.glyphMap}
          size={24}
          color={colors.primary}
        />
      </View>
      <View style={styles.textContainer}>
        <Text style={styles.title} numberOfLines={1}>
          {title}
        </Text>
        <Text style={styles.description} numberOfLines={2}>
          {description}
        </Text>
      </View>
      <Ionicons
        name="chevron-forward"
        size={20}
        color={colors.textMuted}
        style={styles.arrow}
      />
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: cardPadding,
    minHeight: minTapTarget,
    ...shadows.card,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 10,
    backgroundColor: colors.primaryLight,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  textContainer: {
    flex: 1,
    marginRight: spacing.sm,
  },
  title: {
    fontFamily: textStyles.label.fontFamily,
    fontSize: textStyles.body.fontSize,
    lineHeight: textStyles.body.lineHeight,
    fontWeight: '600',
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
  description: {
    fontFamily: textStyles.bodySmall.fontFamily,
    fontSize: textStyles.bodySmall.fontSize,
    lineHeight: textStyles.bodySmall.lineHeight,
    fontWeight: textStyles.bodySmall.fontWeight,
    color: colors.textSecondary,
  },
  arrow: {
    marginLeft: spacing.xs,
  },
});
