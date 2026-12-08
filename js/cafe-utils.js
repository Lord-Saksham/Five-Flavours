/**
 * Pure utility functions for Five Flavours Cafe interactions and status logic.
 */

export function matchesCategory(itemCategory, selectedFilter) {
  if (!selectedFilter || selectedFilter === 'all') {
    return true;
  }
  return itemCategory === selectedFilter;
}

export function normalizeAddressText(rawText) {
  if (!rawText || typeof rawText !== 'string') {
    return '';
  }
  return rawText.replace(/\s+/g, ' ').trim();
}

/**
 * Computes whether the café is currently open (11:00 AM – 11:00 PM IST).
 * Accepts optional minutesSinceMidnight for deterministic unit testing.
 */
export function getCafeOpenStatus(minutesSinceMidnight) {
  let currentMinutes = minutesSinceMidnight;

  if (typeof currentMinutes !== 'number' || Number.isNaN(currentMinutes)) {
    const now = new Date();
    const utcMinutes = now.getUTCHours() * 60 + now.getUTCMinutes();
    // IST is UTC+5:30 (330 minutes)
    currentMinutes = (utcMinutes + 330) % 1440;
  }

  const openMinutes = 11 * 60; // 11:00 AM
  const closeMinutes = 23 * 60; // 11:00 PM

  if (currentMinutes >= openMinutes && currentMinutes < closeMinutes) {
    return {
      isOpen: true,
      label: 'Open Now · Closes 11:00 PM',
    };
  }

  return {
    isOpen: false,
    label: 'Closed Now · Opens 11:00 AM',
  };
}
