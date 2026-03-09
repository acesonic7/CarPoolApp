import { create } from 'zustand';
import type {
  User,
  Ride,
  RideStatus,
  RideRequest,
  RequestStatus,
  SeatBooking,
  BookingStatus,
  AppNotification,
  PickupPoint,
} from '../types';
import {
  mockUsers,
  mockRides,
  mockRequests,
  mockBookings,
  mockNotifications,
  mockPickupPoints,
  USER_IDS,
} from '../data/mock';

// ---------------------------------------------------------------------------
// State shape
// ---------------------------------------------------------------------------
export interface AppState {
  // Current user
  currentUser: User | null;

  // Domain data
  rides: Ride[];
  requests: RideRequest[];
  bookings: SeatBooking[];
  notifications: AppNotification[];
  pickupPoints: PickupPoint[];

  // UI state
  isLoading: boolean;

  // ---- Actions ----

  // User
  setCurrentUser: (user: User) => void;

  // Rides
  addRide: (ride: Ride) => void;
  updateRideStatus: (rideId: string, status: RideStatus) => void;

  // Requests
  addRequest: (request: RideRequest) => void;
  updateRequestStatus: (requestId: string, status: RequestStatus) => void;

  // Bookings
  addBooking: (booking: SeatBooking) => void;
  updateBookingStatus: (bookingId: string, status: BookingStatus) => void;

  // Notifications
  addNotification: (notification: AppNotification) => void;
  markNotificationRead: (notificationId: string) => void;
  getUnreadCount: () => number;

  // Search / filter
  searchRides: (origin: string, destination: string, date: string) => Ride[];
  getNearbyRides: () => Ride[];
  getNearbyRequests: () => RideRequest[];

  // Initialization
  loadMockData: () => void;
}

// ---------------------------------------------------------------------------
// Store
// ---------------------------------------------------------------------------
export const useAppStore = create<AppState>()((set, get) => ({
  // ---- Initial state ----
  currentUser: null,
  rides: [],
  requests: [],
  bookings: [],
  notifications: [],
  pickupPoints: [],
  isLoading: false,

  // ---- Actions ----

  setCurrentUser: (user) => set({ currentUser: user }),

  // -- Rides --

  addRide: (ride) =>
    set((state) => ({ rides: [...state.rides, ride] })),

  updateRideStatus: (rideId, status) =>
    set((state) => ({
      rides: state.rides.map((r) =>
        r.id === rideId ? { ...r, status, updatedAt: new Date().toISOString() } : r,
      ),
    })),

  // -- Requests --

  addRequest: (request) =>
    set((state) => ({ requests: [...state.requests, request] })),

  updateRequestStatus: (requestId, status) =>
    set((state) => ({
      requests: state.requests.map((req) =>
        req.id === requestId ? { ...req, status } : req,
      ),
    })),

  // -- Bookings --

  addBooking: (booking) =>
    set((state) => ({ bookings: [...state.bookings, booking] })),

  updateBookingStatus: (bookingId, status) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b.id === bookingId ? { ...b, status } : b,
      ),
    })),

  // -- Notifications --

  addNotification: (notification) =>
    set((state) => ({
      notifications: [notification, ...state.notifications],
    })),

  markNotificationRead: (notificationId) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === notificationId ? { ...n, read: true } : n,
      ),
    })),

  getUnreadCount: () => {
    const { notifications, currentUser } = get();
    if (!currentUser) return 0;
    return notifications.filter(
      (n) => n.userId === currentUser.id && !n.read,
    ).length;
  },

  // -- Search / filter --

  searchRides: (origin, destination, date) => {
    const { rides } = get();
    const originLower = origin.toLowerCase();
    const destinationLower = destination.toLowerCase();

    return rides.filter((ride) => {
      const matchesOrigin =
        !origin || ride.origin.toLowerCase().includes(originLower);
      const matchesDest =
        !destination || ride.destination.toLowerCase().includes(destinationLower);
      const matchesDate =
        !date || ride.departureDate.startsWith(date);
      const isAvailable =
        ride.status === 'published' && ride.availableSeats > 0;

      return matchesOrigin && matchesDest && matchesDate && isAvailable;
    });
  },

  getNearbyRides: () => {
    const { rides } = get();
    // In the pilot / mock context we return all published rides with seats
    return rides.filter(
      (r) => r.status === 'published' && r.availableSeats > 0,
    );
  },

  getNearbyRequests: () => {
    const { requests } = get();
    // Return all open requests
    return requests.filter((req) => req.status === 'open');
  },

  // -- Initialization --

  loadMockData: () => {
    const defaultUser =
      mockUsers.find((u) => u.id === USER_IDS.kostas) ?? mockUsers[0];

    set({
      currentUser: defaultUser,
      rides: mockRides,
      requests: mockRequests,
      bookings: mockBookings,
      notifications: mockNotifications,
      pickupPoints: mockPickupPoints,
      isLoading: false,
    });
  },
}));
