import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, textStyles, spacing } from '../../design-system/tokens';
import type { SupportTagType } from '../../types';

export interface SupportTagProps {
  type: SupportTagType;
}

interface TagConfig {
  label: string;
  backgroundColor: string;
  textColor: string;
}

const tagConfigs: Record<SupportTagType, TagConfig> = {
  'supported-route': {
    label: 'Supported route',
    backgroundColor: colors.supportedLight,
    textColor: colors.supported,
  },
  'community-ride': {
    label: 'Community ride',
    backgroundColor: colors.communityLight,
    textColor: colors.community,
  },
  'essential-trip': {
    label: 'Essential trip',
    backgroundColor: colors.essentialLight,
    textColor: colors.essential,
  },
  'women-only': {
    label: 'Women only',
    backgroundColor: colors.trustLight,
    textColor: colors.trust,
  },
  'volunteer-ride': {
    label: 'Volunteer ride',
    backgroundColor: colors.communityLight,
    textColor: colors.community,
  },
  'subsidized': {
    label: 'Subsidized',
    backgroundColor: colors.supportedLight,
    textColor: colors.supported,
  },
};

export const SupportTag: React.FC<SupportTagProps> = ({ type }) => {
  const config = tagConfigs[type];

  return (
    <View
      style={[styles.container, { backgroundColor: config.backgroundColor }]}
      accessibilityRole="text"
      accessibilityLabel={config.label}
    >
      <Text style={[styles.label, { color: config.textColor }]}>
        {config.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: 100,
    alignSelf: 'flex-start',
  },
  label: {
    fontFamily: textStyles.badge.fontFamily,
    fontSize: textStyles.badge.fontSize,
    lineHeight: textStyles.badge.lineHeight,
    fontWeight: textStyles.badge.fontWeight,
    letterSpacing: textStyles.badge.letterSpacing,
  },
});
