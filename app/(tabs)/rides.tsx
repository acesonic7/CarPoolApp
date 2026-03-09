import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  shadows,
} from '../../src/design-system/tokens';
import { useAppStore } from '../../src/store';
import { mockUsers } from '../../src/data/mock';
import { RideCard, RequestCard, EmptyState } from '../../src/components';
import type { Ride, RideRequest } from '../../src/types';

type TabMode = 'rides' | 'requests';

export default function RidesScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabMode>('rides');
  const allRides = useAppStore((s) => s.rides);
  const allRequests = useAppStore((s) => s.requests);

  const rides = useMemo(() => allRides.filter((r) => r.status === 'published'), [allRides]);
  const requests = useMemo(() => allRequests.filter((r) => r.status === 'open'), [allRequests]);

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

  const renderRequestItem = ({ item }: { item: RideRequest }) => (
    <View style={styles.cardWrapper}>
      <RequestCard
        request={item}
        riderName={getRiderName(item.riderId)}
        onPress={() => router.push(`/request/${item.id}`)}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Toggle chips */}
      <View style={styles.toggleRow}>
        <TouchableOpacity
          style={[
            styles.toggleChip,
            activeTab === 'rides' && styles.toggleChipActive,
          ]}
          onPress={() => setActiveTab('rides')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'rides' }}
        >
          <Text
            style={[
              styles.toggleText,
              activeTab === 'rides' && styles.toggleTextActive,
            ]}
          >
            Offered rides
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[
            styles.toggleChip,
            activeTab === 'requests' && styles.toggleChipActive,
          ]}
          onPress={() => setActiveTab('requests')}
          accessibilityRole="tab"
          accessibilityState={{ selected: activeTab === 'requests' }}
        >
          <Text
            style={[
              styles.toggleText,
              activeTab === 'requests' && styles.toggleTextActive,
            ]}
          >
            Ride requests
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      {activeTab === 'rides' ? (
        rides.length > 0 ? (
          <FlatList
            data={rides}
            renderItem={renderRideItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
          />
        ) : (
          <EmptyState
            icon="car-outline"
            title="No rides available"
            message="There are no offered rides right now. Check back later or post a request."
            actionLabel="Need a ride?"
            onAction={() => router.push('/need-ride' as any)}
          />
        )
      ) : requests.length > 0 ? (
        <FlatList
          data={requests}
          renderItem={renderRequestItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <EmptyState
          icon="hand-left-outline"
          title="No open requests"
          message="Nobody needs a ride right now. Offer a ride so people know you are available."
          actionLabel="Offer a ride"
          onAction={() => router.push('/offer-ride' as any)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  toggleRow: {
    flexDirection: 'row',
    paddingHorizontal: screenPadding,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  toggleChip: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: 100,
    backgroundColor: colors.secondaryLight,
  },
  toggleChipActive: {
    backgroundColor: colors.primary,
  },
  toggleText: {
    ...textStyles.label,
    color: colors.textSecondary,
  },
  toggleTextActive: {
    color: colors.textInverse,
  },
  listContent: {
    paddingHorizontal: screenPadding,
    paddingBottom: spacing.section,
    gap: spacing.md,
  },
  cardWrapper: {
    marginBottom: 0,
  },
});
