import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, textStyles, spacing } from '../../design-system/tokens';
import { ActionButton } from '../ActionButton/ActionButton';

export interface EmptyStateProps {
  icon?: string;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon,
  title,
  message,
  actionLabel,
  onAction,
}) => {
  return (
    <View style={styles.container} accessibilityRole="text">
      {icon && (
        <View style={styles.iconContainer}>
          <Ionicons
            name={icon as keyof typeof Ionicons.glyphMap}
            size={48}
            color={colors.textMuted}
          />
        </View>
      )}
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
      {actionLabel && onAction && (
        <View style={styles.actionContainer}>
          <ActionButton
            label={actionLabel}
            onPress={onAction}
            variant="primary"
            size="medium"
          />
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing.xxxl,
    paddingVertical: spacing.section,
  },
  iconContainer: {
    marginBottom: spacing.lg,
  },
  title: {
    fontFamily: textStyles.heading3.fontFamily,
    fontSize: textStyles.heading3.fontSize,
    lineHeight: textStyles.heading3.lineHeight,
    fontWeight: textStyles.heading3.fontWeight,
    color: colors.textPrimary,
    textAlign: 'center',
    marginBottom: spacing.sm,
  },
  message: {
    fontFamily: textStyles.body.fontFamily,
    fontSize: textStyles.body.fontSize,
    lineHeight: textStyles.body.lineHeight,
    fontWeight: textStyles.body.fontWeight,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  actionContainer: {
    marginTop: spacing.xxl,
  },
});
