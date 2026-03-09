export type NotificationType =
  | 'seat-requested'
  | 'seat-confirmed'
  | 'seat-declined'
  | 'ride-cancelled'
  | 'ride-updated'
  | 'match-found'
  | 'return-available'
  | 'recurring-reminder'
  | 'departure-reminder'
  | 'feedback-prompt'
  | 'alert-triggered';

export interface AppNotification {
  id: string;
  userId: string;
  type: NotificationType;
  relatedRideId: string | null;
  relatedRequestId: string | null;
  title: string;
  body: string;
  read: boolean;
  createdAt: string;
}
