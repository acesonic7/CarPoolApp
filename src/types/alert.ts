export interface AlertSubscription {
  id: string;
  userId: string;
  origin: string;
  destination: string;
  date: string | null;
  timeWindow: { from: string; to: string };
  active: boolean;
  createdAt: string;
  expiresAt: string;
  lastTriggeredAt: string | null;
}
