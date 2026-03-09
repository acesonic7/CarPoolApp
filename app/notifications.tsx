import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import {
  colors,
  textStyles,
  spacing,
  screenPadding,
  shadows,
  cardPadding,
  minTapTarget,
} from '../src/design-system/tokens';
import { useAppStore } from '../src/store';
import { EmptyState } from '../src/components';
import type { AppNotification, NotificationType } from '../src/types';

const NOTIFICATION_ICONS: Record<NotificationType, string> = {
  'seat-requested': 'hand-left-outline',
  'seat-confirmed': 'checkmark-circle-outline',
  'seat-declined': 'close-circle-outline',
  'ride-cancelled': 'close-circle-outline',
  'ride-updated': 'create-outline',
  'match-found': 'search-outline',
  'return-available': 'swap-horizontal-outline',
  'recurring-reminder': 'repeat-outline',
  'departure-reminder': 'alarm-outline',
  'feedback-prompt': 'star-outline',
  'alert-triggered': 'notifications-outline',
};

const NOTIFICATION_COLORS: Record<NotificationType, string> = {
  'seat-requested': colors.community,
  'seat-confirmed': colors.success,
  'seat-declined': colors.danger,
  'ride-cancelled': colors.danger,
  'ride-updated': colors.primary,
  'match-found': colors.primary,
  'return-available': colors.primary,
  'recurring-reminder': colors.textSecondary,
  'departure-reminder': colors.community,
  'feedback-prompt': colors.community,
  'alert-triggered': colors.primary,
};

const formatTimeAgo = (dateString: string): string => {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now.getTime() - date.getTime();
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffHours < 1) return 'Just now';
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays === 1) return 'Yesterday';
  return `${diffDays}d ago`;
};

export default function NotificationsScreen() {
  const router = useRouter();
  const currentUser = useAppStore((s) => s.currentUser);
  const notifications = useAppStore((s) => s.notifications);
  const markNotificationRead = useAppStore((s) => s.markNotificationRead);

  const userNotifications = currentUser
    ? notifications.filter((n) => n.userId === currentUser.id)
    : [];

  const handlePress = (notification: AppNotification) => {
    markNotificationRead(notification.id);

    if (notification.relatedRideId) {
      router.push(`/ride/${notification.relatedRideId}`);
    } else if (notification.relatedRequestId) {
      router.push(`/request/${notification.relatedRequestId}`);
    }
  };

  const renderNotification = ({ item }: { item: AppNotification }) => {
    const iconName = NOTIFICATION_ICONS[item.type] || 'notifications-outline';
    const iconColor = NOTIFICATION_COLORS[item.type] || colors.primary;

    return (
      <TouchableOpacity
        style={[styles.notificationCard, !item.read && styles.unreadCard]}
        activeOpacity={0.7}
        onPress={() => handlePress(item)}
        accessibilityRole="button"
        accessibilityLabel={`${item.title}. ${item.body}. ${item.read ? 'Read' : 'Unread'}`}
      >
        <View style={[styles.iconContainer, { backgroundColor: `${iconColor}15` }]}>
          <Ionicons
            name={iconName as keyof typeof Ionicons.glyphMap}
            size={22}
            color={iconColor}
          />
        </View>
        <View style={styles.textContainer}>
          <View style={styles.titleRow}>
            <Text style={[styles.title, !item.read && styles.unreadTitle]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.time}>{formatTimeAgo(item.createdAt)}</Text>
          </View>
          <Text style={styles.body} numberOfLines={2}>
            {item.body}
          </Text>
        </View>
        {!item.read && <View style={styles.unreadDot} />}
      </TouchableOpacity>
    );
  };

  if (userNotifications.length === 0) {
    return (
      <View style={styles.container}>
        <EmptyState
          icon="notifications-off-outline"
          title="Nothing new right now"
          message="You will see notifications here when someone requests a seat, a ride matches your request, or there are updates to your trips."
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={userNotifications}
        renderItem={renderNotification}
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
  listContent: {
    paddingHorizontal: screenPadding,
    paddingVertical: spacing.md,
    gap: spacing.sm,
  },
  notificationCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: colors.surface,
    borderRadius: 12,
    padding: cardPadding,
    gap: spacing.md,
    minHeight: minTapTarget,
    ...shadows.card,
  },
  unreadCard: {
    backgroundColor: colors.primaryLight,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.xs,
  },
  title: {
    ...textStyles.label,
    color: colors.textPrimary,
    fontWeight: '500',
    flex: 1,
    marginRight: spacing.sm,
  },
  unreadTitle: {
    fontWeight: '700',
  },
  time: {
    ...textStyles.caption,
    color: colors.textMuted,
  },
  body: {
    ...textStyles.bodySmall,
    color: colors.textSecondary,
  },
  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
    marginTop: spacing.xs,
  },
});
