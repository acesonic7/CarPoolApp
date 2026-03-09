import React from 'react';
import { View, Text, StyleSheet, ScrollView, SectionList } from 'react-native';
import { useRouter } from 'expo-router';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  sectionGap,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { mockUsers } from '../../src/data/mock';
import { RideCard, RequestCard, EmptyState } from '../../src/components';

export default function MyTripsScreen() {
  const router = useRouter();
  const currentUser = useAppStore((s) => s.currentUser);
  const rides = useAppStore((s) => s.rides);
  const requests = useAppStore((s) => s.requests);
  const bookings = useAppStore((s) => s.bookings);

  if (!currentUser) {
    return (
      <EmptyState
        icon="person-outline"
        title="Not signed in"
        message="Sign in to see your trips."
      />
    );
  }

  const getDriverName = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? `${user.firstName} ${user.lastInitial}.` : 'Unknown';
  };

  const getDriverBadges = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? user.trustProfile.badges : [];
  };

  const getRiderName = (riderId: string) => {
    const user = mockUsers.find((u) => u.id === riderId);
    return user ? `${user.firstName} ${user.lastInitial}.` : 'Unknown';
  };

  // My offers - rides I am driving
  const myOffers = rides.filter(
    (r) => r.driverId === currentUser.id && r.status !== 'completed' && r.status !== 'cancelled'
  );

  // My requests
  const myRequests = requests.filter(
    (r) => r.riderId === currentUser.id && r.status !== 'fulfilled' && r.status !== 'cancelled'
  );

  // Upcoming - bookings I made that are confirmed, and the ride is still upcoming
  const myBookingRideIds = bookings
    .filter((b) => b.riderId === currentUser.id && b.status === 'confirmed')
    .map((b) => b.rideId);
  const upcomingRides = rides.filter(
    (r) => myBookingRideIds.includes(r.id) && r.status !== 'completed' && r.status !== 'cancelled'
  );

  // Past rides
  const pastOffers = rides.filter(
    (r) => r.driverId === currentUser.id && r.status === 'completed'
  );
  const pastBookingRideIds = bookings
    .filter((b) => b.riderId === currentUser.id && b.status === 'completed')
    .map((b) => b.rideId);
  const pastBookedRides = rides.filter((r) => pastBookingRideIds.includes(r.id));
  const pastRides = [...pastOffers, ...pastBookedRides];

  const isEmpty =
    myOffers.length === 0 &&
    myRequests.length === 0 &&
    upcomingRides.length === 0 &&
    pastRides.length === 0;

  if (isEmpty) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="briefcase-outline"
          title="No trips yet"
          message="Once you request or offer a ride, your trips appear here."
          actionLabel="Find a ride"
          onAction={() => router.push('/need-ride' as any)}
        />
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Upcoming section */}
      {upcomingRides.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Upcoming</Text>
          {upcomingRides.map((ride) => (
            <RideCard
              key={ride.id}
              ride={ride}
              driverName={getDriverName(ride.driverId)}
              trustBadges={getDriverBadges(ride.driverId)}
              variant="confirmed"
              onPress={() => router.push(`/ride/${ride.id}`)}
            />
          ))}
        </View>
      )}

      {/* My Offers section */}
      {myOffers.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>My Offers</Text>
          {myOffers.map((ride) => (
            <RideCard
              key={ride.id}
              ride={ride}
              driverName={getDriverName(ride.driverId)}
              trustBadges={getDriverBadges(ride.driverId)}
              variant="confirmed"
              onPress={() => router.push(`/ride/${ride.id}`)}
            />
          ))}
        </View>
      )}

      {/* My Requests section */}
      {myRequests.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>My Requests</Text>
          {myRequests.map((request) => (
            <RequestCard
              key={request.id}
              request={request}
              riderName={getRiderName(request.riderId)}
              onPress={() => router.push(`/request/${request.id}`)}
            />
          ))}
        </View>
      )}

      {/* Past section */}
      {pastRides.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionHeader}>Past</Text>
          {pastRides.map((ride) => (
            <RideCard
              key={ride.id}
              ride={ride}
              driverName={getDriverName(ride.driverId)}
              trustBadges={getDriverBadges(ride.driverId)}
              variant="compact"
              onPress={() => router.push(`/ride/${ride.id}`)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    padding: screenPadding,
    paddingBottom: spacing.section,
  },
  section: {
    marginBottom: sectionGap,
    gap: spacing.md,
  },
  sectionHeader: {
    ...textStyles.heading3,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
  },
});
