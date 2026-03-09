export type TrustBadgeType =
  | 'verified-phone'
  | 'verified-identity'
  | 'regular-driver'
  | 'frequent-driver'
  | 'community-supported'
  | 'municipality-verified'
  | 'designated-volunteer'
  | 'trusted-route';

export interface TrustBadge {
  type: TrustBadgeType;
  awardedAt: string;
  awardedBy: 'system' | string;
  expiresAt: string | null;
}

export type SupportTagType =
  | 'supported-route'
  | 'community-ride'
  | 'essential-trip'
  | 'women-only'
  | 'volunteer-ride'
  | 'subsidized';

export interface SupportTag {
  type: SupportTagType;
  addedBy: string;
}
