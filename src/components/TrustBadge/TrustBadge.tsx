import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, textStyles, spacing } from '../../design-system/tokens';
import type { TrustBadgeType } from '../../types';

export interface TrustBadgeProps {
  type: TrustBadgeType;
  size?: 'small' | 'medium';
}

interface BadgeConfig {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  backgroundColor: string;
  textColor: string;
}

const badgeConfigs: Record<TrustBadgeType, BadgeConfig> = {
  'verified-phone': {
    icon: 'checkmark-circle',
    label: 'Verified phone',
    backgroundColor: colors.secondaryLight,
    textColor: colors.textSecondary,
  },
  'verified-identity': {
    icon: 'shield-checkmark',
    label: 'Verified identity',
    backgroundColor: colors.trustLight,
    textColor: colors.trust,
  },
  'regular-driver': {
    icon: 'star',
    label: 'Regular driver',
    backgroundColor: colors.communityLight,
    textColor: colors.community,
  },
  'frequent-driver': {
    icon: 'star',
    label: 'Frequent driver',
    backgroundColor: colors.communityLight,
    textColor: colors.community,
  },
  'community-supported': {
    icon: 'people',
    label: 'Community-supported',
    backgroundColor: colors.communityLight,
    textColor: colors.community,
  },
  'municipality-verified': {
    icon: 'shield-checkmark',
    label: 'Municipality-verified',
    backgroundColor: colors.supportedLight,
    textColor: colors.supported,
  },
  'designated-volunteer': {
    icon: 'heart',
    label: 'Volunteer driver',
    backgroundColor: colors.communityLight,
    textColor: colors.community,
  },
  'trusted-route': {
    icon: 'navigate',
    label: 'Trusted route',
    backgroundColor: colors.secondaryLight,
    textColor: colors.textSecondary,
  },
};

export const TrustBadge: React.FC<TrustBadgeProps> = ({ type, size = 'small' }) => {
  const config = badgeConfigs[type];
  const isSmall = size === 'small';

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: config.backgroundColor },
        isSmall ? styles.containerSmall : styles.containerMedium,
      ]}
      accessibilityRole="text"
      accessibilityLabel={config.label}
    >
      <Ionicons
        name={config.icon}
        size={isSmall ? 12 : 14}
        color={config.textColor}
      />
      <Text
        style={[
          styles.label,
          { color: config.textColor },
          isSmall ? styles.labelSmall : styles.labelMedium,
        ]}
        numberOfLines={1}
      >
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 100,
  },
  containerSmall: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    gap: spacing.xs,
  },
  containerMedium: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.xs,
  },
  label: {
    fontFamily: textStyles.badge.fontFamily,
    fontWeight: textStyles.badge.fontWeight,
    letterSpacing: textStyles.badge.letterSpacing,
  },
  labelSmall: {
    fontSize: textStyles.badge.fontSize,
    lineHeight: textStyles.badge.lineHeight,
  },
  labelMedium: {
    fontSize: textStyles.bodySmall.fontSize,
    lineHeight: textStyles.bodySmall.lineHeight,
  },
});
