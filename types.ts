
export interface City {
  id: string;
  name: string;
  coords: [number, number, number]; // x, y, z in 3D space
  description?: string;
}

export interface Route {
  id: string;
  from: string;
  to: string;
  distance: number; // km
  duration: string;
  price: number; // in UZS
  frequency: string;
  type: 'bus' | 'minibus';
}

export type ViewState = 'HOME' | 'ROUTES' | 'DETAILS' | 'BOOKING' | 'ABOUT' | 'CONTACT';

export interface BookingState {
  route: Route | null;
  selectedSeats: number[];
  date: string;
}
