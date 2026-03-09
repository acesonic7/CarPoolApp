export type BookingStatus =
  | 'requested'
  | 'confirmed'
  | 'declined'
  | 'cancelled-by-rider'
  | 'cancelled-by-driver'
  | 'no-show'
  | 'completed';

export type FeedbackType = 'positive' | 'negative';

export interface SeatBooking {
  id: string;
  rideId: string;
  riderId: string;
  requestId: string | null;
  status: BookingStatus;
  seatsBooked: number;
  requestedAt: string;
  confirmedAt: string | null;
  cancelledAt: string | null;
  completedAt: string | null;
  feedbackGiven: FeedbackType | null;
}
