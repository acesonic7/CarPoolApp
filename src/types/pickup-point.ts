export type PickupPointType =
  | 'square'
  | 'church'
  | 'school'
  | 'pharmacy'
  | 'junction'
  | 'bus-stop'
  | 'port'
  | 'hospital'
  | 'custom';

export type PickupPointSource = 'system' | 'community' | 'municipality' | 'user';

export interface PickupPoint {
  id: string;
  name: string;
  area: string;
  coords: { lat: number; lng: number };
  type: PickupPointType;
  addedBy: PickupPointSource;
  active: boolean;
}
