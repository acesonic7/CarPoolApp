import { TrustBadge } from './trust';

export type UserRole = 'resident' | 'driver' | 'coordinator' | 'admin';
export type VerificationLevel = 'phone' | 'identity' | 'municipality';
export type ContactPreference = 'in-app' | 'phone' | 'both';
export type VisibilityLevel = 'name-only' | 'name-and-photo';

export interface UserPreferences {
  defaultOrigin: string | null;
  defaultPickupPointId: string | null;
  contactPreference: ContactPreference;
  visibilityLevel: VisibilityLevel;
}

export interface TrustProfile {
  completedRides: number;
  completedOffers: number;
  cancellations: number;
  lateCancellations: number;
  noShows: number;
  badges: TrustBadge[];
  reportCount: number;
  blockedUserIds: string[];
}

export interface User {
  id: string;
  phone: string;
  firstName: string;
  lastInitial: string;
  profilePhoto: string | null;
  role: UserRole;
  verificationLevel: VerificationLevel;
  communityId: string | null;
  preferences: UserPreferences;
  trustProfile: TrustProfile;
  createdAt: string;
  lastActiveAt: string;
}
