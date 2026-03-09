export type RequestStatus = 'open' | 'matched' | 'fulfilled' | 'expired' | 'cancelled';
export type TripCategory = 'routine' | 'essential' | 'volunteer' | 'supported';

export interface SpecialNeeds {
  elderlyAssistance: boolean;
  childSeat: boolean;
  accessibility: boolean;
  luggage: boolean;
  womenOnly: boolean;
  trustedOnly: boolean;
}

export interface RideRequest {
  id: string;
  riderId: string;
  status: RequestStatus;
  origin: string;
  originCoords: { lat: number; lng: number } | null;
  destination: string;
  destinationCoords: { lat: number; lng: number } | null;
  pickupPointPreferenceId: string | null;
  requestedDate: string;
  preferredTime: string;
  flexibilityMinutes: number;
  passengers: number;
  returnNeeded: boolean;
  returnTime: string | null;
  returnFlexibilityMinutes: number | null;
  specialNeeds: SpecialNeeds;
  tripCategory: TripCategory | null;
  matchedRideId: string | null;
  note: string | null;
  createdAt: string;
  expiresAt: string;
}
