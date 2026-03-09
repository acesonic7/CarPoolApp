/**
 * Community Rides — Shadow Tokens
 *
 * Subtle, warm shadows that reinforce the approachable civic tone.
 * Uses React Native's cross-platform shadow properties.
 */

import { Platform, ViewStyle } from 'react-native';

export interface ShadowStyle {
  shadowColor: string;
  shadowOffset: { width: number; height: number };
  shadowOpacity: number;
  shadowRadius: number;
  elevation: number;
}

/**
 * Helper that merges iOS shadow props with Android elevation
 * so consumers can spread a single object onto any View.
 */
const createShadow = (
  offsetY: number,
  opacity: number,
  radius: number,
  elevation: number,
): ShadowStyle => ({
  shadowColor: '#1F2937',
  shadowOffset: { width: 0, height: offsetY },
  shadowOpacity: opacity,
  shadowRadius: radius,
  elevation,
});

// ── Shadow tokens ───────────────────────────────────────────────────

export const shadows = {
  /** No shadow — flat surfaces, inline elements */
  none: createShadow(0, 0, 0, 0),

  /** Slight shadow for ride cards and list items */
  card: createShadow(1, 0.06, 3, 2),

  /** Pronounced shadow for bottom sheets, modals, FABs */
  elevated: createShadow(4, 0.1, 12, 8),
} as const;

export type ShadowToken = keyof typeof shadows;
