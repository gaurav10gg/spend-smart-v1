// formatDate.js
// Format Unix timestamps into human-readable strings

/**
 * Format a timestamp into a friendly date string
 * @param {number} timestamp - Unix timestamp in ms
 * @returns {string} - "Today", "Yesterday", "Mon 13 Mar", etc.
 */
export function formatDate(timestamp) {
  if (!timestamp) return '';

  const date = new Date(timestamp);
  const now  = new Date();

  const isToday     = isSameDay(date, now);
  const isYesterday = isSameDay(date, new Date(now - 86400000));

  if (isToday)     return 'Today';
  if (isYesterday) return 'Yesterday';

  // Within this year — show "Mon 13 Mar"
  if (date.getFullYear() === now.getFullYear()) {
    return date.toLocaleDateString('en-IN', {
      weekday: 'short',
      day:     'numeric',
      month:   'short',
    });
  }

  // Older — show "13 Mar 2024"
  return date.toLocaleDateString('en-IN', {
    day:   'numeric',
    month: 'short',
    year:  'numeric',
  });
}

/**
 * Format a timestamp into a time string
 * @param {number} timestamp
 * @returns {string} - "2:34 PM"
 */
export function formatTime(timestamp) {
  if (!timestamp) return '';
  return new Date(timestamp).toLocaleTimeString('en-IN', {
    hour:   'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Format timestamp as full date + time
 * @param {number} timestamp
 * @returns {string} - "Today, 2:34 PM"
 */
export function formatDateTime(timestamp) {
  if (!timestamp) return '';
  return `${formatDate(timestamp)}, ${formatTime(timestamp)}`;
}

/**
 * Get month name from timestamp
 * @param {number} timestamp
 * @returns {string} - "March 2026"
 */
export function formatMonth(timestamp) {
  if (!timestamp) return '';
  return new Date(timestamp).toLocaleDateString('en-IN', {
    month: 'long',
    year:  'numeric',
  });
}

// Helper — check if two dates are the same calendar day
function isSameDay(a, b) {
  return (
    a.getDate()     === b.getDate()     &&
    a.getMonth()    === b.getMonth()    &&
    a.getFullYear() === b.getFullYear()
  );
}