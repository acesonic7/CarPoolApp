import { SupportTag } from './trust';

export type RideStatus = 'draft' | 'published' | 'full' | 'departed' | 'completed' | 'cancelled';
export type RideType = 'one-off' | 'recurring-instance';

export interface RidePreferences {
  noSmoking: boolean;
  luggageOk: boolean;
  petFriendly: boolean;
  womenOnly: boolean;
  elderlyFriendly: boolean;
  childSeatAvailable: boolean;
}

export interface Ride {
  id: string;
  driverId: string;
  status: RideStatus;
  rideType: RideType;
  recurringRuleId: string | null;
  origin: string;
  originCoords: { lat: number; lng: number } | null;
  destination: string;
  destinationCoords: { lat: number; lng: number } | null;
  pickupPointId: string | null;
  pickupPointCustom: string | null;
  departureDate: string;
  departureTime: string;
  flexibilityMinutes: number;
  totalSeats: number;
  availableSeats: number;
  contribution: number | null;
  contributionNote: string | null;
  preferences: RidePreferences;
  returnRideId: string | null;
  supportTags: SupportTag[];
  createdAt: string;
  updatedAt: string;
  departedAt: string | null;
  completedAt: string | null;
}
