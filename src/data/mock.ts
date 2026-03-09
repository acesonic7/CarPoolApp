import { addDays, nextTuesday, formatISO, startOfDay } from 'date-fns';
import type {
  PickupPoint,
  User,
  Ride,
  RideRequest,
  SeatBooking,
  AppNotification,
} from '../types';

// ---------------------------------------------------------------------------
// Date helpers – all dates are relative to "today" so mock data stays fresh
// ---------------------------------------------------------------------------
const today = startOfDay(new Date());
const tomorrow = addDays(today, 1);
const dayAfterTomorrow = addDays(today, 2);
const tuesdayNext = nextTuesday(today);

const toISO = (d: Date) => formatISO(d);

// Past timestamps for "created at" fields
const daysAgo = (n: number) => toISO(addDays(today, -n));

// ---------------------------------------------------------------------------
// User IDs
// ---------------------------------------------------------------------------
export const USER_IDS = {
  kostas: 'a1b2c3d4-1111-4aaa-b111-000000000001',
  eleni: 'a1b2c3d4-2222-4aaa-b222-000000000002',
  maria: 'a1b2c3d4-3333-4aaa-b333-000000000003',
  stavros: 'a1b2c3d4-4444-4aaa-b444-000000000004',
  nikos: 'a1b2c3d4-5555-4aaa-b555-000000000005',
  katerina: 'a1b2c3d4-6666-4aaa-b666-000000000006',
} as const;

// ---------------------------------------------------------------------------
// Pickup Point IDs
// ---------------------------------------------------------------------------
export const PICKUP_IDS = {
  villageSquare: 'pp-0001-aaaa-bbbb-cccc-000000000001',
  church: 'pp-0002-aaaa-bbbb-cccc-000000000002',
  pharmacy: 'pp-0003-aaaa-bbbb-cccc-000000000003',
  school: 'pp-0004-aaaa-bbbb-cccc-000000000004',
  port: 'pp-0005-aaaa-bbbb-cccc-000000000005',
  hospital: 'pp-0006-aaaa-bbbb-cccc-000000000006',
  townHall: 'pp-0007-aaaa-bbbb-cccc-000000000007',
  junction: 'pp-0008-aaaa-bbbb-cccc-000000000008',
} as const;

// ---------------------------------------------------------------------------
// Ride IDs
// ---------------------------------------------------------------------------
export const RIDE_IDS = {
  kostasToTown: 'ride-0001-aaaa-bbbb-cccc-000000000001',
  eleniToTown: 'ride-0002-aaaa-bbbb-cccc-000000000002',
  stavrosToHospital: 'ride-0003-aaaa-bbbb-cccc-000000000003',
  kostasReturn: 'ride-0004-aaaa-bbbb-cccc-000000000004',
  eleniReturn: 'ride-0005-aaaa-bbbb-cccc-000000000005',
} as const;

// ---------------------------------------------------------------------------
// Request IDs
// ---------------------------------------------------------------------------
export const REQUEST_IDS = {
  mariaHospital: 'req-0001-aaaa-bbbb-cccc-000000000001',
  nikosPort: 'req-0002-aaaa-bbbb-cccc-000000000002',
  katerinaTown: 'req-0003-aaaa-bbbb-cccc-000000000003',
} as const;

// ---------------------------------------------------------------------------
// Booking IDs
// ---------------------------------------------------------------------------
export const BOOKING_IDS = {
  mariaOnStavros: 'book-0001-aaaa-bbbb-cccc-000000000001',
} as const;

// ---------------------------------------------------------------------------
// Notification IDs
// ---------------------------------------------------------------------------
export const NOTIFICATION_IDS = {
  mariaConfirmed: 'notif-0001-aaaa-bbbb-cccc-000000000001',
  kostasRequested: 'notif-0002-aaaa-bbbb-cccc-000000000002',
  nikosMatchFound: 'notif-0003-aaaa-bbbb-cccc-000000000003',
} as const;

// ---------------------------------------------------------------------------
// Community ID
// ---------------------------------------------------------------------------
export const COMMUNITY_ID = 'community-chios-001';

// ===========================================================================
// PICKUP POINTS
// ===========================================================================
export const mockPickupPoints: PickupPoint[] = [
  {
    id: PICKUP_IDS.villageSquare,
    name: 'Village Square',
    area: 'Ano Chora',
    coords: { lat: 38.3645, lng: 26.0125 },
    type: 'square',
    addedBy: 'municipality',
    active: true,
  },
  {
    id: PICKUP_IDS.church,
    name: 'Church of Agios Nikolaos',
    area: 'Ano Chora',
    coords: { lat: 38.3652, lng: 26.0138 },
    type: 'church',
    addedBy: 'community',
    active: true,
  },
  {
    id: PICKUP_IDS.pharmacy,
    name: 'Pharmacy',
    area: 'Kambos',
    coords: { lat: 38.3480, lng: 26.0560 },
    type: 'pharmacy',
    addedBy: 'municipality',
    active: true,
  },
  {
    id: PICKUP_IDS.school,
    name: 'School Entrance',
    area: 'Kambos',
    coords: { lat: 38.3475, lng: 26.0545 },
    type: 'school',
    addedBy: 'municipality',
    active: true,
  },
  {
    id: PICKUP_IDS.port,
    name: 'Port Terminal',
    area: 'Town',
    coords: { lat: 38.3710, lng: 26.1360 },
    type: 'port',
    addedBy: 'system',
    active: true,
  },
  {
    id: PICKUP_IDS.hospital,
    name: 'Hospital Main Entrance',
    area: 'Town',
    coords: { lat: 38.3690, lng: 26.1280 },
    type: 'hospital',
    addedBy: 'system',
    active: true,
  },
  {
    id: PICKUP_IDS.townHall,
    name: 'Town Hall Square',
    area: 'Town',
    coords: { lat: 38.3720, lng: 26.1350 },
    type: 'square',
    addedBy: 'municipality',
    active: true,
  },
  {
    id: PICKUP_IDS.junction,
    name: 'Road Junction',
    area: 'Vrontados',
    coords: { lat: 38.3830, lng: 26.1150 },
    type: 'junction',
    addedBy: 'community',
    active: true,
  },
];

// ===========================================================================
// USERS
// ===========================================================================
export const mockUsers: User[] = [
  {
    id: USER_IDS.kostas,
    phone: '+30-694-111-0001',
    firstName: 'Kostas',
    lastInitial: 'M',
    profilePhoto: null,
    role: 'resident',
    verificationLevel: 'phone',
    communityId: COMMUNITY_ID,
    preferences: {
      defaultOrigin: 'Ano Chora',
      defaultPickupPointId: PICKUP_IDS.villageSquare,
      contactPreference: 'in-app',
      visibilityLevel: 'name-and-photo',
    },
    trustProfile: {
      completedRides: 12,
      completedOffers: 8,
      cancellations: 0,
      lateCancellations: 0,
      noShows: 0,
      badges: [
        { type: 'verified-phone', awardedAt: daysAgo(120), awardedBy: 'system', expiresAt: null },
        { type: 'regular-driver', awardedAt: daysAgo(30), awardedBy: 'system', expiresAt: null },
      ],
      reportCount: 0,
      blockedUserIds: [],
    },
    createdAt: daysAgo(150),
    lastActiveAt: daysAgo(0),
  },
  {
    id: USER_IDS.eleni,
    phone: '+30-694-222-0002',
    firstName: 'Eleni',
    lastInitial: 'P',
    profilePhoto: null,
    role: 'resident',
    verificationLevel: 'identity',
    communityId: COMMUNITY_ID,
    preferences: {
      defaultOrigin: 'Kambos',
      defaultPickupPointId: PICKUP_IDS.pharmacy,
      contactPreference: 'both',
      visibilityLevel: 'name-and-photo',
    },
    trustProfile: {
      completedRides: 28,
      completedOffers: 22,
      cancellations: 1,
      lateCancellations: 0,
      noShows: 0,
      badges: [
        { type: 'verified-phone', awardedAt: daysAgo(300), awardedBy: 'system', expiresAt: null },
        { type: 'verified-identity', awardedAt: daysAgo(280), awardedBy: 'system', expiresAt: null },
        { type: 'frequent-driver', awardedAt: daysAgo(45), awardedBy: 'system', expiresAt: null },
        { type: 'community-supported', awardedAt: daysAgo(60), awardedBy: 'system', expiresAt: null },
      ],
      reportCount: 0,
      blockedUserIds: [],
    },
    createdAt: daysAgo(365),
    lastActiveAt: daysAgo(0),
  },
  {
    id: USER_IDS.maria,
    phone: '+30-694-333-0003',
    firstName: 'Maria',
    lastInitial: 'K',
    profilePhoto: null,
    role: 'resident',
    verificationLevel: 'phone',
    communityId: COMMUNITY_ID,
    preferences: {
      defaultOrigin: 'Ano Chora',
      defaultPickupPointId: PICKUP_IDS.villageSquare,
      contactPreference: 'in-app',
      visibilityLevel: 'name-only',
    },
    trustProfile: {
      completedRides: 2,
      completedOffers: 0,
      cancellations: 0,
      lateCancellations: 0,
      noShows: 0,
      badges: [
        { type: 'verified-phone', awardedAt: daysAgo(20), awardedBy: 'system', expiresAt: null },
      ],
      reportCount: 0,
      blockedUserIds: [],
    },
    createdAt: daysAgo(25),
    lastActiveAt: daysAgo(1),
  },
  {
    id: USER_IDS.stavros,
    phone: '+30-694-444-0004',
    firstName: 'Stavros',
    lastInitial: 'D',
    profilePhoto: null,
    role: 'coordinator',
    verificationLevel: 'municipality',
    communityId: COMMUNITY_ID,
    preferences: {
      defaultOrigin: 'Ano Chora',
      defaultPickupPointId: PICKUP_IDS.villageSquare,
      contactPreference: 'both',
      visibilityLevel: 'name-and-photo',
    },
    trustProfile: {
      completedRides: 45,
      completedOffers: 40,
      cancellations: 0,
      lateCancellations: 0,
      noShows: 0,
      badges: [
        { type: 'verified-phone', awardedAt: daysAgo(500), awardedBy: 'system', expiresAt: null },
        { type: 'municipality-verified', awardedAt: daysAgo(400), awardedBy: 'system', expiresAt: null },
        { type: 'designated-volunteer', awardedAt: daysAgo(350), awardedBy: 'system', expiresAt: null },
        { type: 'frequent-driver', awardedAt: daysAgo(100), awardedBy: 'system', expiresAt: null },
      ],
      reportCount: 0,
      blockedUserIds: [],
    },
    createdAt: daysAgo(540),
    lastActiveAt: daysAgo(0),
  },
  {
    id: USER_IDS.nikos,
    phone: '+30-694-555-0005',
    firstName: 'Nikos',
    lastInitial: 'A',
    profilePhoto: null,
    role: 'resident',
    verificationLevel: 'phone',
    communityId: COMMUNITY_ID,
    preferences: {
      defaultOrigin: 'Ano Chora',
      defaultPickupPointId: null,
      contactPreference: 'in-app',
      visibilityLevel: 'name-only',
    },
    trustProfile: {
      completedRides: 0,
      completedOffers: 0,
      cancellations: 0,
      lateCancellations: 0,
      noShows: 0,
      badges: [
        { type: 'verified-phone', awardedAt: daysAgo(3), awardedBy: 'system', expiresAt: null },
      ],
      reportCount: 0,
      blockedUserIds: [],
    },
    createdAt: daysAgo(5),
    lastActiveAt: daysAgo(0),
  },
  {
    id: USER_IDS.katerina,
    phone: '+30-694-666-0006',
    firstName: 'Katerina',
    lastInitial: 'V',
    profilePhoto: null,
    role: 'resident',
    verificationLevel: 'phone',
    communityId: COMMUNITY_ID,
    preferences: {
      defaultOrigin: 'Ano Chora',
      defaultPickupPointId: PICKUP_IDS.villageSquare,
      contactPreference: 'phone',
      visibilityLevel: 'name-only',
    },
    trustProfile: {
      completedRides: 1,
      completedOffers: 0,
      cancellations: 0,
      lateCancellations: 0,
      noShows: 0,
      badges: [
        { type: 'verified-phone', awardedAt: daysAgo(60), awardedBy: 'system', expiresAt: null },
      ],
      reportCount: 0,
      blockedUserIds: [],
    },
    createdAt: daysAgo(90),
    lastActiveAt: daysAgo(5),
  },
];

// ===========================================================================
// RIDES (offers)
// ===========================================================================
export const mockRides: Ride[] = [
  // Kostas: Ano Chora -> Town, tomorrow 08:45
  {
    id: RIDE_IDS.kostasToTown,
    driverId: USER_IDS.kostas,
    status: 'published',
    rideType: 'one-off',
    recurringRuleId: null,
    origin: 'Ano Chora',
    originCoords: { lat: 38.3645, lng: 26.0125 },
    destination: 'Town',
    destinationCoords: { lat: 38.3720, lng: 26.1350 },
    pickupPointId: PICKUP_IDS.villageSquare,
    pickupPointCustom: null,
    departureDate: toISO(tomorrow),
    departureTime: '08:45',
    flexibilityMinutes: 10,
    totalSeats: 3,
    availableSeats: 2,
    contribution: 3,
    contributionNote: 'Gas share',
    preferences: {
      noSmoking: true,
      luggageOk: true,
      petFriendly: false,
      womenOnly: false,
      elderlyFriendly: false,
      childSeatAvailable: false,
    },
    returnRideId: RIDE_IDS.kostasReturn,
    supportTags: [],
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
    departedAt: null,
    completedAt: null,
  },
  // Eleni: Kambos -> Town, tomorrow 09:15, recurring Mon-Fri
  {
    id: RIDE_IDS.eleniToTown,
    driverId: USER_IDS.eleni,
    status: 'published',
    rideType: 'recurring-instance',
    recurringRuleId: 'rec-rule-eleni-morning',
    origin: 'Kambos',
    originCoords: { lat: 38.3480, lng: 26.0560 },
    destination: 'Town',
    destinationCoords: { lat: 38.3720, lng: 26.1350 },
    pickupPointId: PICKUP_IDS.pharmacy,
    pickupPointCustom: null,
    departureDate: toISO(tomorrow),
    departureTime: '09:15',
    flexibilityMinutes: 5,
    totalSeats: 2,
    availableSeats: 1,
    contribution: null,
    contributionNote: null,
    preferences: {
      noSmoking: true,
      luggageOk: false,
      petFriendly: false,
      womenOnly: false,
      elderlyFriendly: false,
      childSeatAvailable: false,
    },
    returnRideId: RIDE_IDS.eleniReturn,
    supportTags: [
      { type: 'community-ride', addedBy: 'system' },
    ],
    createdAt: daysAgo(7),
    updatedAt: daysAgo(1),
    departedAt: null,
    completedAt: null,
  },
  // Stavros: Ano Chora -> Hospital, next Tuesday 09:30, volunteer
  {
    id: RIDE_IDS.stavrosToHospital,
    driverId: USER_IDS.stavros,
    status: 'published',
    rideType: 'recurring-instance',
    recurringRuleId: 'rec-rule-stavros-hospital',
    origin: 'Ano Chora',
    originCoords: { lat: 38.3645, lng: 26.0125 },
    destination: 'Hospital',
    destinationCoords: { lat: 38.3690, lng: 26.1280 },
    pickupPointId: PICKUP_IDS.villageSquare,
    pickupPointCustom: null,
    departureDate: toISO(tuesdayNext),
    departureTime: '09:30',
    flexibilityMinutes: 15,
    totalSeats: 4,
    availableSeats: 3,
    contribution: null,
    contributionNote: null,
    preferences: {
      noSmoking: true,
      luggageOk: false,
      petFriendly: false,
      womenOnly: false,
      elderlyFriendly: true,
      childSeatAvailable: false,
    },
    returnRideId: null,
    supportTags: [
      { type: 'volunteer-ride', addedBy: USER_IDS.stavros },
      { type: 'essential-trip', addedBy: 'system' },
    ],
    createdAt: daysAgo(14),
    updatedAt: daysAgo(2),
    departedAt: null,
    completedAt: null,
  },
  // Kostas: Town -> Ano Chora (return), tomorrow 14:00
  {
    id: RIDE_IDS.kostasReturn,
    driverId: USER_IDS.kostas,
    status: 'published',
    rideType: 'one-off',
    recurringRuleId: null,
    origin: 'Town',
    originCoords: { lat: 38.3720, lng: 26.1350 },
    destination: 'Ano Chora',
    destinationCoords: { lat: 38.3645, lng: 26.0125 },
    pickupPointId: PICKUP_IDS.townHall,
    pickupPointCustom: null,
    departureDate: toISO(tomorrow),
    departureTime: '14:00',
    flexibilityMinutes: 10,
    totalSeats: 3,
    availableSeats: 2,
    contribution: 2,
    contributionNote: 'Gas share',
    preferences: {
      noSmoking: true,
      luggageOk: true,
      petFriendly: false,
      womenOnly: false,
      elderlyFriendly: false,
      childSeatAvailable: false,
    },
    returnRideId: RIDE_IDS.kostasToTown,
    supportTags: [],
    createdAt: daysAgo(1),
    updatedAt: daysAgo(1),
    departedAt: null,
    completedAt: null,
  },
  // Eleni: Town -> Kambos (return), tomorrow 17:30, recurring Mon-Fri
  {
    id: RIDE_IDS.eleniReturn,
    driverId: USER_IDS.eleni,
    status: 'published',
    rideType: 'recurring-instance',
    recurringRuleId: 'rec-rule-eleni-evening',
    origin: 'Town',
    originCoords: { lat: 38.3720, lng: 26.1350 },
    destination: 'Kambos',
    destinationCoords: { lat: 38.3480, lng: 26.0560 },
    pickupPointId: PICKUP_IDS.townHall,
    pickupPointCustom: null,
    departureDate: toISO(tomorrow),
    departureTime: '17:30',
    flexibilityMinutes: 10,
    totalSeats: 2,
    availableSeats: 1,
    contribution: null,
    contributionNote: null,
    preferences: {
      noSmoking: true,
      luggageOk: false,
      petFriendly: false,
      womenOnly: false,
      elderlyFriendly: false,
      childSeatAvailable: false,
    },
    returnRideId: RIDE_IDS.eleniToTown,
    supportTags: [
      { type: 'community-ride', addedBy: 'system' },
    ],
    createdAt: daysAgo(7),
    updatedAt: daysAgo(1),
    departedAt: null,
    completedAt: null,
  },
];

// ===========================================================================
// RIDE REQUESTS
// ===========================================================================
export const mockRequests: RideRequest[] = [
  // Maria: Village -> Hospital, next Tuesday ~10:00
  {
    id: REQUEST_IDS.mariaHospital,
    riderId: USER_IDS.maria,
    status: 'matched',
    origin: 'Ano Chora',
    originCoords: { lat: 38.3645, lng: 26.0125 },
    destination: 'Hospital',
    destinationCoords: { lat: 38.3690, lng: 26.1280 },
    pickupPointPreferenceId: PICKUP_IDS.villageSquare,
    requestedDate: toISO(tuesdayNext),
    preferredTime: '10:00',
    flexibilityMinutes: 60,
    passengers: 1,
    returnNeeded: true,
    returnTime: '13:00',
    returnFlexibilityMinutes: 60,
    specialNeeds: {
      elderlyAssistance: true,
      childSeat: false,
      accessibility: false,
      luggage: false,
      womenOnly: false,
      trustedOnly: true,
    },
    tripCategory: 'essential',
    matchedRideId: RIDE_IDS.stavrosToHospital,
    note: 'Medical appointment, need assistance getting in/out of car.',
    createdAt: daysAgo(2),
    expiresAt: toISO(addDays(tuesdayNext, 1)),
  },
  // Nikos: Ano Chora -> Port, day after tomorrow 11:00
  {
    id: REQUEST_IDS.nikosPort,
    riderId: USER_IDS.nikos,
    status: 'open',
    origin: 'Ano Chora',
    originCoords: { lat: 38.3645, lng: 26.0125 },
    destination: 'Port',
    destinationCoords: { lat: 38.3710, lng: 26.1360 },
    pickupPointPreferenceId: PICKUP_IDS.villageSquare,
    requestedDate: toISO(dayAfterTomorrow),
    preferredTime: '11:00',
    flexibilityMinutes: 30,
    passengers: 1,
    returnNeeded: false,
    returnTime: null,
    returnFlexibilityMinutes: null,
    specialNeeds: {
      elderlyAssistance: false,
      childSeat: false,
      accessibility: false,
      luggage: true,
      womenOnly: false,
      trustedOnly: false,
    },
    tripCategory: 'routine',
    matchedRideId: null,
    note: 'Have one suitcase, catching the afternoon ferry.',
    createdAt: daysAgo(0),
    expiresAt: toISO(addDays(dayAfterTomorrow, 1)),
  },
  // Katerina: Ano Chora -> Town, tomorrow 10:00
  {
    id: REQUEST_IDS.katerinaTown,
    riderId: USER_IDS.katerina,
    status: 'open',
    origin: 'Ano Chora',
    originCoords: { lat: 38.3645, lng: 26.0125 },
    destination: 'Town',
    destinationCoords: { lat: 38.3720, lng: 26.1350 },
    pickupPointPreferenceId: PICKUP_IDS.villageSquare,
    requestedDate: toISO(tomorrow),
    preferredTime: '10:00',
    flexibilityMinutes: 60,
    passengers: 1,
    returnNeeded: true,
    returnTime: '14:00',
    returnFlexibilityMinutes: 60,
    specialNeeds: {
      elderlyAssistance: true,
      childSeat: false,
      accessibility: false,
      luggage: false,
      womenOnly: false,
      trustedOnly: true,
    },
    tripCategory: 'routine',
    matchedRideId: null,
    note: 'Need to visit the pharmacy and do some errands.',
    createdAt: daysAgo(1),
    expiresAt: toISO(addDays(tomorrow, 1)),
  },
];

// ===========================================================================
// SEAT BOOKINGS
// ===========================================================================
export const mockBookings: SeatBooking[] = [
  // Maria booked on Stavros's hospital ride (confirmed)
  {
    id: BOOKING_IDS.mariaOnStavros,
    rideId: RIDE_IDS.stavrosToHospital,
    riderId: USER_IDS.maria,
    requestId: REQUEST_IDS.mariaHospital,
    status: 'confirmed',
    seatsBooked: 1,
    requestedAt: daysAgo(2),
    confirmedAt: daysAgo(1),
    cancelledAt: null,
    completedAt: null,
    feedbackGiven: null,
  },
];

// ===========================================================================
// NOTIFICATIONS
// ===========================================================================
export const mockNotifications: AppNotification[] = [
  {
    id: NOTIFICATION_IDS.mariaConfirmed,
    userId: USER_IDS.maria,
    type: 'seat-confirmed',
    relatedRideId: RIDE_IDS.stavrosToHospital,
    relatedRequestId: REQUEST_IDS.mariaHospital,
    title: 'Seat Confirmed',
    body: 'Stavros D. confirmed your seat on the ride to Hospital on Tuesday at 09:30.',
    read: false,
    createdAt: daysAgo(1),
  },
  {
    id: NOTIFICATION_IDS.kostasRequested,
    userId: USER_IDS.kostas,
    type: 'seat-requested',
    relatedRideId: RIDE_IDS.kostasToTown,
    relatedRequestId: null,
    title: 'Seat Requested',
    body: 'Maria K. has requested a seat on your ride to Town tomorrow at 08:45.',
    read: false,
    createdAt: daysAgo(0),
  },
  {
    id: NOTIFICATION_IDS.nikosMatchFound,
    userId: USER_IDS.nikos,
    type: 'match-found',
    relatedRideId: null,
    relatedRequestId: REQUEST_IDS.nikosPort,
    title: 'Ride Available',
    body: 'A ride to Port is now available. Check it out and request a seat!',
    read: false,
    createdAt: daysAgo(0),
  },
];
