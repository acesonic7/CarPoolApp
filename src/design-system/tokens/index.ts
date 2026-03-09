/**
 * Community Rides — Design System Tokens
 *
 * Single entry-point for the entire token set.
 * Import { theme } for the unified object, or cherry-pick individual modules.
 */

// ── Re-exports ──────────────────────────────────────────────────────

export { colors } from './colors';
export type { ColorToken } from './colors';

export {
  fontFamily,
  fontSize,
  lineHeight,
  textStyles,
} from './typography';
export type {
  FontFamilyToken,
  FontSizeToken,
  LineHeightToken,
  TypographyStyle,
  TextStyleToken,
} from './typography';

export {
  spacing,
  cardPadding,
  cardGap,
  screenPadding,
  sectionGap,
  buttonHeight,
  inputHeight,
  minTapTarget,
  layout,
} from './spacing';
export type { SpacingToken, LayoutToken } from './spacing';

export { shadows } from './shadows';
export type { ShadowToken, ShadowStyle } from './shadows';

// ── Unified theme object ────────────────────────────────────────────

import { colors } from './colors';
import { fontFamily, fontSize, lineHeight, textStyles } from './typography';
import { spacing, layout } from './spacing';
import { shadows } from './shadows';

export const theme = {
  colors,
  typography: {
    fontFamily,
    fontSize,
    lineHeight,
    textStyles,
  },
  spacing,
  layout,
  shadows,
} as const;

export type Theme = typeof theme;
