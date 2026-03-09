import React, { useMemo } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  sectionGap,
  shadows,
  cardPadding,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { mockUsers } from '../../src/data/mock';
import { RideCard, FallbackActionCard, EmptyState } from '../../src/components';
import type { Ride } from '../../src/types';

export default function ResultsScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    from: string;
    to: string;
    date: string;
    time: string;
    flexibility: string;
    tripType: string;
    passengers: string;
  }>();

  const from = params.from || 'Ano Chora';
  const to = params.to || 'Town';
  const dateLabel = params.date === 'today' ? 'Today' : params.date === 'tomorrow' ? 'Tomorrow' : params.date || 'Tomorrow';
  const time = params.time || 'Morning';
  const flexibility = params.flexibility || '30';

  const allRides = useAppStore((s) => s.rides);

  // Filter rides matching origin/destination
  const results = useMemo(() => {
    const originLower = from.toLowerCase();
    const toLower = to.toLowerCase();
    return allRides.filter((ride) => {
      const matchesOrigin = !from || ride.origin.toLowerCase().includes(originLower);
      const matchesDest = !to || ride.destination.toLowerCase().includes(toLower);
      return matchesOrigin && matchesDest && ride.status === 'published' && ride.availableSeats > 0;
    });
  }, [allRides, from, to]);

  const getDriverName = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? `${user.firstName} ${user.lastInitial}.` : 'Unknown';
  };

  const getDriverBadges = (driverId: string) => {
    const user = mockUsers.find((u) => u.id === driverId);
    return user ? user.trustProfile.badges : [];
  };

  const renderRideItem = ({ item }: { item: Ride }) => (
    <View style={styles.cardWrapper}>
      <RideCard
        ride={item}
        driverName={getDriverName(item.driverId)}
        trustBadges={getDriverBadges(item.driverId)}
        variant="full"
        onPress={() => router.push(`/ride/${item.id}`)}
        onRequestSeat={() => router.push(`/ride/${item.id}`)}
      />
    </View>
  );

  if (results.length === 0) {
    return (
      <View style={styles.container}>
        {/* Search summary */}
        <View style={styles.summaryContainer}>
          <View style={styles.summaryChip}>
            <Text style={styles.summaryText}>
              {from} {'\u2192'} {to} {'\u00B7'} {dateLabel} {'\u00B7'} ~{time} ({'\u00B1'}{flexibility} min)
            </Text>
          </View>
        </View>

        <EmptyState
          icon="search-outline"
          title="No rides found"
          message="Nothing matches your trip right now. Here is what you can do:"
        />

        <View style={styles.fallbackContainer}>
          <FallbackActionCard
            icon="create-outline"
            title="Post your request"
            description="Let drivers know you need a ride on this route."
            onPress={() =>
              router.push({
                pathname: '/need-ride/post-request',
                params: { from, to, date: params.date, time, flexibility },
              })
            }
          />
          <FallbackActionCard
            icon="time-outline"
            title="Widen your time window"
            description="Try a bigger flexibility window to find more matches."
            onPress={() => router.back()}
          />
          <FallbackActionCard
            icon="notifications-outline"
            title="Save an alert"
            description="Get notified when a matching ride appears."
            onPress={() =>
              router.push({
                pathname: '/need-ride/post-request',
                params: { from, to, date: params.date, time, flexibility },
              })
            }
          />
          <FallbackActionCard
            icon="megaphone-outline"
            title="Notify nearby drivers"
            description="Send a nudge to drivers who cover this area."
            onPress={() =>
              router.push({
                pathname: '/need-ride/post-request',
                params: { from, to, date: params.date, time, flexibility },
              })
            }
          />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search summary */}
      <View style={styles.summaryContainer}>
        <View style={styles.summaryChip}>
          <Text style={styles.summaryText}>
            {from} {'\u2192'} {to} {'\u00B7'} {dateLabel} {'\u00B7'} ~{time} ({'\u00B1'}{flexibility} min)
          </Text>
        </View>
      </View>

      <FlatList
        data={results}
        renderItem={renderRideItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  summaryContainer: {
    paddingHorizontal: screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.sm,
  },
  summaryChip: {
    backgroundColor: colors.primaryLight,
    borderRadius: 8,
    padding: spacing.md,
  },
  summaryText: {
    ...textStyles.label,
    color: colors.primary,
    textAlign: 'center',
  },
  listContent: {
    paddingHorizontal: screenPadding,
    paddingTop: spacing.md,
    paddingBottom: spacing.section,
    gap: spacing.md,
  },
  cardWrapper: {
    marginBottom: 0,
  },
  fallbackContainer: {
    paddingHorizontal: screenPadding,
    gap: spacing.md,
    paddingBottom: spacing.section,
  },
});
