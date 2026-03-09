import { RidePreferences } from './ride';

export type RecurringType = 'ride-offer' | 'ride-request';

export interface RecurringRule {
  id: string;
  userId: string;
  type: RecurringType;
  origin: string;
  destination: string;
  pickupPointId: string | null;
  departureTime: string;
  totalSeats: number | null;
  contribution: number | null;
  daysOfWeek: number[];
  startDate: string;
  endDate: string | null;
  paused: boolean;
  preferences: RidePreferences;
  createdAt: string;
  lastGeneratedDate: string;
}
