/**
 * Community Rides — Spacing Tokens
 *
 * Built on an 8 px base unit with a 4 px half-step for fine adjustments.
 * All layout dimensions reference these tokens so spacing stays consistent.
 */

// ── Core scale ──────────────────────────────────────────────────────

export const spacing = {
  /** 4 px — hairline gaps, icon–label nudges */
  xs: 4,
  /** 8 px — tight internal padding */
  sm: 8,
  /** 12 px — default gap between related items */
  md: 12,
  /** 16 px — standard card/container padding */
  lg: 16,
  /** 20 px — comfortable breathing room */
  xl: 20,
  /** 24 px — section-level gap between groups */
  xxl: 24,
  /** 32 px — major layout divisions */
  xxxl: 32,
  /** 40 px — top-level screen sections */
  section: 40,
} as const;

export type SpacingToken = keyof typeof spacing;

// ── Layout helpers ──────────────────────────────────────────────────

/** Internal padding for ride / request cards */
export const cardPadding = 16 as const;

/** Vertical gap between elements inside a card */
export const cardGap = 12 as const;

/** Horizontal safe-area padding on screens */
export const screenPadding = 16 as const;

/** Vertical gap between screen sections */
export const sectionGap = 24 as const;

/** Minimum height for primary action buttons (touch-friendly) */
export const buttonHeight = 52 as const;

/** Minimum height for text inputs / selects */
export const inputHeight = 56 as const;

/** Minimum tap-target size per WCAG / Apple HIG */
export const minTapTarget = 48 as const;

// ── Convenience aggregate ───────────────────────────────────────────

export const layout = {
  cardPadding,
  cardGap,
  screenPadding,
  sectionGap,
  buttonHeight,
  inputHeight,
  minTapTarget,
} as const;

export type LayoutToken = keyof typeof layout;
