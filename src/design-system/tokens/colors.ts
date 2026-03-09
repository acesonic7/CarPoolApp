/**
 * Community Rides — Color Tokens
 *
 * Warm civic palette designed for trust, readability, and clear hierarchy.
 * Every color has a semantic role; avoid using raw hex values outside this file.
 */

export const colors = {
  // ── Brand / Primary ────────────────────────────────────────────────
  /** Warm teal — CTAs, active states, trustworthy civic tone */
  primary: '#1B7F79',
  /** Tinted background for primary-context surfaces */
  primaryLight: '#E6F4F3',
  /** Pressed / dark variant of primary */
  primaryDark: '#145C58',

  // ── Secondary ──────────────────────────────────────────────────────
  /** Warm grey — secondary text, icons, less-prominent UI */
  secondary: '#6B7280',
  /** Light background for secondary surfaces */
  secondaryLight: '#F3F4F6',

  // ── Semantic ───────────────────────────────────────────────────────
  /** Soft green — verified badges, trust indicators */
  trust: '#2D9F6F',
  trustLight: '#E8F5EE',

  /** Warm amber — community highlights, social proof */
  community: '#D97706',
  communityLight: '#FEF3C7',

  /** Calm deep orange — essential / urgent ride markers */
  essential: '#C2410C',
  essentialLight: '#FFF7ED',

  /** Civic blue — government-supported / subsidised rides */
  supported: '#2563EB',
  supportedLight: '#EFF6FF',

  // ── Feedback ───────────────────────────────────────────────────────
  /** Clear red — errors, destructive actions */
  danger: '#DC2626',
  dangerLight: '#FEF2F2',

  /** Green — success confirmations */
  success: '#059669',
  successLight: '#ECFDF5',

  // ── Surfaces ───────────────────────────────────────────────────────
  /** Warm off-white page background */
  background: '#FAFAF8',
  /** Default card / container surface */
  surface: '#FFFFFF',
  /** Elevated surface (modals, bottom sheets) */
  surfaceElevated: '#FFFFFF',

  // ── Text ───────────────────────────────────────────────────────────
  /** High-emphasis body & heading text */
  textPrimary: '#1F2937',
  /** Medium-emphasis supporting text */
  textSecondary: '#6B7280',
  /** Low-emphasis / disabled text */
  textMuted: '#9CA3AF',
  /** Text on dark / primary backgrounds */
  textInverse: '#FFFFFF',

  // ── Borders ────────────────────────────────────────────────────────
  /** Default border for cards, inputs */
  border: '#E5E7EB',
  /** Subtle divider / separator */
  borderLight: '#F3F4F6',

  // ── Feature-specific ──────────────────────────────────────────────
  /** Standard ride-offer card background */
  rideCardBackground: '#FFFFFF',
  /** Slightly warm tint to visually distinguish ride requests from offers */
  requestCardBackground: '#FFF7ED',
} as const;

/** Union of every colour key for type-safe lookups */
export type ColorToken = keyof typeof colors;
