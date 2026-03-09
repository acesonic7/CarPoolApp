import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  colors,
  spacing,
  screenPadding,
  sectionGap,
} from '../../src/design-system/tokens';
import { EmptyState, FallbackActionCard } from '../../src/components';

export default function NoMatchScreen() {
  const router = useRouter();
  const params = useLocalSearchParams<{
    from: string;
    to: string;
    date: string;
    time: string;
    flexibility: string;
  }>();

  const from = params.from || 'Ano Chora';
  const to = params.to || 'Town';

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <EmptyState
        icon="search-outline"
        title="No rides right now"
        message="Nothing matches your trip right now. Here is what you can do:"
      />

      <View style={styles.actionsContainer}>
        <FallbackActionCard
          icon="create-outline"
          title="Post your request"
          description="Let drivers know you need a ride on this route."
          onPress={() =>
            router.push({
              pathname: '/need-ride/post-request',
              params: {
                from,
                to,
                date: params.date,
                time: params.time,
                flexibility: params.flexibility,
              },
            })
          }
        />
        <FallbackActionCard
          icon="time-outline"
          title="Widen your time window"
          description="Go back and try a wider flexibility setting."
          onPress={() => router.back()}
        />
        <FallbackActionCard
          icon="map-outline"
          title="Check nearby villages"
          description="Try searching from a neighbouring area for more options."
          onPress={() => router.navigate('/need-ride' as any)}
        />
        <FallbackActionCard
          icon="notifications-outline"
          title="Save an alert"
          description="Get notified when a matching ride becomes available."
          onPress={() =>
            router.push({
              pathname: '/need-ride/post-request',
              params: {
                from,
                to,
                date: params.date,
                time: params.time,
                flexibility: params.flexibility,
              },
            })
          }
        />
        <FallbackActionCard
          icon="megaphone-outline"
          title="Notify nearby drivers"
          description="Send a nudge to drivers who travel this route."
          onPress={() =>
            router.push({
              pathname: '/need-ride/post-request',
              params: {
                from,
                to,
                date: params.date,
                time: params.time,
                flexibility: params.flexibility,
              },
            })
          }
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingBottom: spacing.section,
  },
  actionsContainer: {
    paddingHorizontal: screenPadding,
    gap: spacing.md,
  },
});
