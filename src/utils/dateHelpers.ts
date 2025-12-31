import {
  isWeekend,
  addDays,
  differenceInCalendarDays,
  format,
  eachDayOfInterval,
  startOfDay
} from 'date-fns';
import { Season } from '../types';

/**
 * Check if a given date is a weekend (Saturday or Sunday)
 */
export function isWeekendDay(date: Date): boolean {
  return isWeekend(date);
}

/**
 * Determine the season based on the month
 * Indian seasons:
 * - Winter: November, December, January
 * - Spring: February, March, April
 * - Summer: May, June
 * - Monsoon: July, August, September
 * - Autumn: October
 */
export function getSeason(date: Date): Season {
  const month = date.getMonth(); // 0-11

  if (month === 10 || month === 11 || month === 0) {
    return 'winter'; // Nov, Dec, Jan
  } else if (month >= 1 && month <= 3) {
    return 'spring'; // Feb, Mar, Apr
  } else if (month === 4 || month === 5) {
    return 'summer'; // May, Jun
  } else if (month >= 6 && month <= 8) {
    return 'monsoon'; // Jul, Aug, Sep
  } else {
    return 'autumn'; // Oct
  }
}

/**
 * Get all consecutive days between start and end (inclusive)
 */
export function getConsecutiveDays(startDate: Date, endDate: Date): Date[] {
  return eachDayOfInterval({ start: startDate, end: endDate });
}

/**
 * Calculate the number of days between two dates
 */
export function getDaysBetween(startDate: Date, endDate: Date): number {
  return differenceInCalendarDays(endDate, startDate) + 1;
}

/**
 * Find the next Monday from a given date
 */
export function getNextMonday(date: Date): Date {
  const dayOfWeek = date.getDay();
  const daysUntilMonday = dayOfWeek === 0 ? 1 : 8 - dayOfWeek;
  return addDays(date, daysUntilMonday);
}

/**
 * Find the previous Friday from a given date
 */
export function getPreviousFriday(date: Date): Date {
  const dayOfWeek = date.getDay();
  const daysSinceFriday = dayOfWeek === 0 ? 2 : dayOfWeek === 6 ? 1 : dayOfWeek + 2;
  return addDays(date, -daysSinceFriday);
}

/**
 * Format a date as an ISO string
 */
export function toISOString(date: Date): string {
  return format(startOfDay(date), 'yyyy-MM-dd');
}

/**
 * Convert ISO date string to Date object
 */
export function fromISOString(dateStr: string): Date {
  return new Date(dateStr);
}

/**
 * Check if two dates are the same day
 */
export function isSameDay(date1: Date, date2: Date): boolean {
  return (
    date1.getFullYear() === date2.getFullYear() &&
    date1.getMonth() === date2.getMonth() &&
    date1.getDate() === date2.getDate()
  );
}

/**
 * Get the day of week (0-6, where 0 is Sunday)
 */
export function getDayOfWeek(date: Date): number {
  return date.getDay();
}

/**
 * Check if a date is a Monday
 */
export function isMonday(date: Date): boolean {
  return date.getDay() === 1;
}

/**
 * Check if a date is a Friday
 */
export function isFriday(date: Date): boolean {
  return date.getDay() === 5;
}

/**
 * Check if a date is a Tuesday
 */
export function isTuesday(date: Date): boolean {
  return date.getDay() === 2;
}

/**
 * Check if a date is a Thursday
 */
export function isThursday(date: Date): boolean {
  return date.getDay() === 4;
}

/**
 * Check if a date is a Wednesday
 */
export function isWednesday(date: Date): boolean {
  return date.getDay() === 3;
}

/**
 * Get the date N days before a given date
 */
export function getDateBefore(date: Date, days: number): Date {
  return addDays(date, -days);
}

/**
 * Get the date N days after a given date
 */
export function getDateAfter(date: Date, days: number): Date {
  return addDays(date, days);
}
