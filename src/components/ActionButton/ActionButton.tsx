import React from 'react';
import {
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  View,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  buttonHeight,
  minTapTarget,
} from '../../design-system/tokens';

export interface ActionButtonProps {
  label: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'large' | 'medium' | 'small';
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  icon?: string;
}

const getVariantStyles = (
  variant: NonNullable<ActionButtonProps['variant']>,
  disabled: boolean,
): { container: ViewStyle; text: TextStyle } => {
  const opacity = disabled ? 0.5 : 1;

  switch (variant) {
    case 'primary':
      return {
        container: {
          backgroundColor: colors.primary,
          opacity,
        },
        text: {
          color: colors.textInverse,
        },
      };
    case 'secondary':
      return {
        container: {
          backgroundColor: colors.secondaryLight,
          opacity,
        },
        text: {
          color: colors.textPrimary,
        },
      };
    case 'outline':
      return {
        container: {
          backgroundColor: 'transparent',
          borderWidth: 1.5,
          borderColor: colors.primary,
          opacity,
        },
        text: {
          color: colors.primary,
        },
      };
    case 'danger':
      return {
        container: {
          backgroundColor: colors.danger,
          opacity,
        },
        text: {
          color: colors.textInverse,
        },
      };
  }
};

const getSizeStyles = (
  size: NonNullable<ActionButtonProps['size']>,
): { container: ViewStyle; text: TextStyle; iconSize: number } => {
  switch (size) {
    case 'large':
      return {
        container: {
          height: buttonHeight,
          paddingHorizontal: spacing.xxl,
        },
        text: {
          fontSize: textStyles.button.fontSize,
          lineHeight: textStyles.button.lineHeight,
        },
        iconSize: 20,
      };
    case 'medium':
      return {
        container: {
          height: minTapTarget,
          paddingHorizontal: spacing.xl,
        },
        text: {
          fontSize: textStyles.bodySmall.fontSize,
          lineHeight: textStyles.bodySmall.lineHeight,
        },
        iconSize: 18,
      };
    case 'small':
      return {
        container: {
          height: 36,
          paddingHorizontal: spacing.lg,
        },
        text: {
          fontSize: textStyles.badge.fontSize,
          lineHeight: textStyles.badge.lineHeight,
        },
        iconSize: 14,
      };
  }
};

export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  onPress,
  variant = 'primary',
  size = 'large',
  disabled = false,
  loading = false,
  fullWidth = false,
  icon,
}) => {
  const variantStyles = getVariantStyles(variant, disabled || loading);
  const sizeStyles = getSizeStyles(size);
  const spinnerColor = variant === 'outline' ? colors.primary : colors.textInverse;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.7}
      style={[
        styles.container,
        variantStyles.container,
        sizeStyles.container,
        fullWidth && styles.fullWidth,
      ]}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: disabled || loading, busy: loading }}
    >
      {loading ? (
        <ActivityIndicator size="small" color={spinnerColor} />
      ) : (
        <View style={styles.content}>
          {icon && (
            <Ionicons
              name={icon as keyof typeof Ionicons.glyphMap}
              size={sizeStyles.iconSize}
              color={variantStyles.text.color}
              style={styles.icon}
            />
          )}
          <Text
            style={[
              styles.label,
              variantStyles.text,
              sizeStyles.text,
            ]}
            numberOfLines={1}
          >
            {label}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'flex-start',
    minHeight: minTapTarget,
  },
  fullWidth: {
    alignSelf: 'stretch',
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    marginRight: spacing.sm,
  },
  label: {
    fontFamily: textStyles.button.fontFamily,
    fontWeight: textStyles.button.fontWeight,
    letterSpacing: textStyles.button.letterSpacing,
  },
});
