/**
 * Get today's date as YYYY-MM-DD string
 */
export const getDateString = (date: Date = new Date()): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

/**
 * Check if a date string matches today
 */
export const isToday = (dateString: string | null): boolean => {
  if (!dateString) return false;
  return dateString === getDateString();
};

/**
 * Check if a date string matches yesterday
 */
export const isYesterday = (dateString: string | null): boolean => {
  if (!dateString) return false;
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  return dateString === getDateString(yesterday);
};

/**
 * Check if streak should continue (last check-in was today or yesterday)
 */
export const shouldStreakContinue = (lastCheckInDate: string | null): boolean => {
  if (!lastCheckInDate) return false;
  return isToday(lastCheckInDate) || isYesterday(lastCheckInDate);
};

/**
 * Format a date string for display (e.g., "Mon, Dec 2")
 */
export const formatDateForDisplay = (dateString: string): string => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });
};

/**
 * Get the number of days since a date
 */
export const daysSince = (dateString: string): number => {
  if (!dateString) return Infinity;
  const date = new Date(dateString);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  date.setHours(0, 0, 0, 0);
  const diffTime = today.getTime() - date.getTime();
  return Math.floor(diffTime / (1000 * 60 * 60 * 24));
};

/**
 * Get array of last N days as date strings
 */
export const getLastNDays = (n: number): string[] => {
  const days: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    days.push(getDateString(date));
  }
  return days;
};

/**
 * Get day of week (0-6, Sunday-Saturday)
 */
export const getDayOfWeek = (dateString: string): number => {
  return new Date(dateString).getDay();
};

/**
 * Get week number of the year
 */
export const getWeekNumber = (dateString: string): number => {
  const date = new Date(dateString);
  const firstDayOfYear = new Date(date.getFullYear(), 0, 1);
  const pastDaysOfYear = (date.getTime() - firstDayOfYear.getTime()) / 86400000;
  return Math.ceil((pastDaysOfYear + firstDayOfYear.getDay() + 1) / 7);
};
