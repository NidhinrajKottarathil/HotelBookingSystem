/**
 * Date utilities for booking system
 */

export const DateUtils = {
  /**
   * Format date to YYYY-MM-DD
   */
  formatDate: (date: Date): string => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  },

  /**
   * Calculate number of nights between two dates
   */
  calculateNights: (checkIn: Date, checkOut: Date): number => {
    const millisecondsPerDay = 1000 * 60 * 60 * 24;
    return Math.ceil((checkOut.getTime() - checkIn.getTime()) / millisecondsPerDay);
  },

  /**
   * Check if date is in the past
   */
  isPastDate: (date: Date): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return date < today;
  },

  /**
   * Add days to date
   */
  addDays: (date: Date, days: number): Date => {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  },

  /**
   * Check if date range overlaps with another date range
   */
  rangesOverlap: (
    start1: Date,
    end1: Date,
    start2: Date,
    end2: Date
  ): boolean => {
    return !(end1 <= start2 || end2 <= start1);
  },

  /**
   * Format date and time for display
   */
  formatDateTime: (date: Date): string => {
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  },

  /**
   * Get date range for current month
   */
  getCurrentMonthRange: () => {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    return { startDate: startOfMonth, endDate: endOfMonth };
  },
};
