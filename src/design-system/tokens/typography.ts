/**
 * Community Rides — Typography Tokens
 *
 * System-font stack for maximum performance and native feel.
 * All sizes use an accessible, readable scale with comfortable line-heights.
 */

import { TextStyle } from 'react-native';

// ── Font families ────────────────────────────────────────────────────

export const fontFamily = {
  regular: 'System',
  medium: 'System',
  bold: 'System',
} as const;

export type FontFamilyToken = keyof typeof fontFamily;

// ── Font sizes (px) ─────────────────────────────────────────────────

export const fontSize = {
  xs: 12,
  sm: 14,
  md: 16,
  lg: 18,
  xl: 20,
  xxl: 24,
  hero: 32,
} as const;

export type FontSizeToken = keyof typeof fontSize;

// ── Line heights (multiplier) ───────────────────────────────────────

export const lineHeight = {
  tight: 1.3,
  normal: 1.5,
  relaxed: 1.7,
} as const;

export type LineHeightToken = keyof typeof lineHeight;

// ── Pre-composed text styles ────────────────────────────────────────

export interface TypographyStyle {
  fontFamily: string;
  fontSize: number;
  lineHeight: number;
  fontWeight: TextStyle['fontWeight'];
  letterSpacing?: number;
}

export const textStyles: Record<string, TypographyStyle> = {
  /** Page titles, hero sections */
  heading1: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.hero,
    lineHeight: Math.round(fontSize.hero * lineHeight.tight),
    fontWeight: '700',
    letterSpacing: -0.5,
  },

  /** Section headings */
  heading2: {
    fontFamily: fontFamily.bold,
    fontSize: fontSize.xxl,
    lineHeight: Math.round(fontSize.xxl * lineHeight.tight),
    fontWeight: '700',
    letterSpacing: -0.3,
  },

  /** Card titles, sub-section headings */
  heading3: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xl,
    lineHeight: Math.round(fontSize.xl * lineHeight.tight),
    fontWeight: '600',
  },

  /** Default body text */
  body: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.md,
    lineHeight: Math.round(fontSize.md * lineHeight.normal),
    fontWeight: '400',
  },

  /** Secondary body text, descriptions */
  bodySmall: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.sm,
    lineHeight: Math.round(fontSize.sm * lineHeight.normal),
    fontWeight: '400',
  },

  /** Form labels, metadata keys */
  label: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.sm,
    lineHeight: Math.round(fontSize.sm * lineHeight.normal),
    fontWeight: '500',
    letterSpacing: 0.1,
  },

  /** Status badges, tags */
  badge: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.xs,
    lineHeight: Math.round(fontSize.xs * lineHeight.normal),
    fontWeight: '600',
    letterSpacing: 0.3,
  },

  /** Button labels */
  button: {
    fontFamily: fontFamily.medium,
    fontSize: fontSize.md,
    lineHeight: Math.round(fontSize.md * lineHeight.tight),
    fontWeight: '600',
    letterSpacing: 0.2,
  },

  /** Timestamps, helper text, fine print */
  caption: {
    fontFamily: fontFamily.regular,
    fontSize: fontSize.xs,
    lineHeight: Math.round(fontSize.xs * lineHeight.normal),
    fontWeight: '400',
  },
} as const;

export type TextStyleToken = keyof typeof textStyles;
