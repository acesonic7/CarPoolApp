import { format, isToday, isTomorrow, parseISO } from 'date-fns';

/**
 * Format a date string (ISO or YYYY-MM-DD) into a friendly label.
 * Returns "Today", "Tomorrow", or a formatted date like "Tue, 14 Mar".
 */
export function formatDateLabel(dateStr: string): string {
  try {
    // Handle both full ISO strings and plain YYYY-MM-DD
    const date = dateStr.length > 10 ? parseISO(dateStr) : new Date(dateStr + 'T00:00:00');

    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';

    return format(date, 'EEE, d MMM');
  } catch {
    return dateStr;
  }
}

/**
 * Format a time string (HH:mm or HH:mm:ss) into a display time.
 * Returns "08:45" from "08:45" or "08:45:00".
 */
export function formatTimeLabel(timeStr: string): string {
  // Already in HH:mm format
  if (/^\d{2}:\d{2}$/.test(timeStr)) return timeStr;
  // Strip seconds
  if (/^\d{2}:\d{2}:\d{2}$/.test(timeStr)) return timeStr.slice(0, 5);
  return timeStr;
}
