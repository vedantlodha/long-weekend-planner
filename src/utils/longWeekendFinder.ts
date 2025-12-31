import { format, differenceInCalendarDays } from 'date-fns';
import { Holiday, LongWeekend, LeaveDay } from '../types';
import {
  isWeekendDay,
  getSeason,
  getConsecutiveDays,
  getDaysBetween,
  toISOString,
  fromISOString,
  getDayOfWeek,
  getDateBefore,
  getDateAfter,
  isMonday,
  isFriday,
  isTuesday,
  isThursday,
  isWednesday,
  isSameDay
} from './dateHelpers';

/**
 * Main function to find all long weekend opportunities
 */
export function findLongWeekends(
  holidays: Holiday[],
  minDays: number = 4,
  maxLeaveDays: number = 2
): LongWeekend[] {
  const longWeekends: LongWeekend[] = [];

  // Convert holidays to Date objects
  const holidaysWithDates = holidays.map(h => ({
    ...h,
    dateObj: fromISOString(h.date)
  }));

  // Strategy 1: Analyze each individual holiday
  for (const holiday of holidaysWithDates) {
    const opportunities = analyzeHolidayProximity(holiday, maxLeaveDays);
    longWeekends.push(...opportunities);
  }

  // Strategy 2: Find holiday clusters
  const clusters = findHolidayClusters(holidaysWithDates, maxLeaveDays);
  longWeekends.push(...clusters);

  // Filter by minimum days
  const filtered = longWeekends.filter(lw => lw.totalDays >= minDays);

  // Remove duplicates and overlapping periods
  const deduplicated = deduplicateLongWeekends(filtered);

  // Sort by start date
  return deduplicated.sort((a, b) =>
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
}

/**
 * Analyze a single holiday for long weekend opportunities
 */
function analyzeHolidayProximity(
  holiday: { id: string; name: string; date: string; type: string; dateObj: Date },
  maxLeaveDays: number
): LongWeekend[] {
  const opportunities: LongWeekend[] = [];
  const holidayDate = holiday.dateObj;

  // Skip if holiday is already on weekend
  if (isWeekendDay(holidayDate)) {
    return opportunities;
  }

  // Monday holiday: Can extend weekend by taking Friday off
  if (isMonday(holidayDate)) {
    const friday = getDateBefore(holidayDate, 3); // Previous Friday
    const saturday = getDateBefore(holidayDate, 2);

    // Option 1: Just the 3-day weekend (Sat, Sun, Mon)
    const basicWeekend = buildLongWeekend(
      saturday,
      holidayDate,
      [holiday],
      []
    );
    if (basicWeekend) {
      opportunities.push(basicWeekend);
    }

    // Option 2: Take Friday off for 4-day weekend
    if (maxLeaveDays >= 1) {
      const extendedWeekend = buildLongWeekend(
        friday,
        holidayDate,
        [holiday],
        [{ date: toISOString(friday), isStrategic: true }]
      );
      if (extendedWeekend) {
        opportunities.push(extendedWeekend);
      }
    }
  }

  // Friday holiday: Can extend weekend by taking Monday off
  if (isFriday(holidayDate)) {
    const sunday = getDateAfter(holidayDate, 2);
    const monday = getDateAfter(holidayDate, 3);

    // Option 1: Just the 3-day weekend (Fri, Sat, Sun)
    const basicWeekend = buildLongWeekend(
      holidayDate,
      sunday,
      [holiday],
      []
    );
    if (basicWeekend) {
      opportunities.push(basicWeekend);
    }

    // Option 2: Take Monday off for 4-day weekend
    if (maxLeaveDays >= 1) {
      const extendedWeekend = buildLongWeekend(
        holidayDate,
        monday,
        [holiday],
        [{ date: toISOString(monday), isStrategic: true }]
      );
      if (extendedWeekend) {
        opportunities.push(extendedWeekend);
      }
    }
  }

  // Tuesday holiday: Take Monday off to bridge to weekend
  if (isTuesday(holidayDate) && maxLeaveDays >= 1) {
    const monday = getDateBefore(holidayDate, 1);
    const saturday = getDateBefore(holidayDate, 3);

    const bridgedWeekend = buildLongWeekend(
      saturday,
      holidayDate,
      [holiday],
      [{ date: toISOString(monday), isStrategic: true }]
    );
    if (bridgedWeekend) {
      opportunities.push(bridgedWeekend);
    }
  }

  // Thursday holiday: Take Friday off to bridge to weekend
  if (isThursday(holidayDate) && maxLeaveDays >= 1) {
    const friday = getDateAfter(holidayDate, 1);
    const sunday = getDateAfter(holidayDate, 3);

    const bridgedWeekend = buildLongWeekend(
      holidayDate,
      sunday,
      [holiday],
      [{ date: toISOString(friday), isStrategic: true }]
    );
    if (bridgedWeekend) {
      opportunities.push(bridgedWeekend);
    }
  }

  // Wednesday holiday: Requires 2 leaves for 5-day weekend
  if (isWednesday(holidayDate) && maxLeaveDays >= 2) {
    const tuesday = getDateBefore(holidayDate, 1);
    const monday = getDateBefore(holidayDate, 2);
    const saturday = getDateBefore(holidayDate, 4);

    // Option 1: Take Mon+Tue for 5-day weekend (Sat-Wed)
    const option1 = buildLongWeekend(
      saturday,
      holidayDate,
      [holiday],
      [
        { date: toISOString(monday), isStrategic: true },
        { date: toISOString(tuesday), isStrategic: true }
      ]
    );
    if (option1) {
      opportunities.push(option1);
    }

    // Option 2: Take Thu+Fri for 5-day weekend (Wed-Sun)
    const thursday = getDateAfter(holidayDate, 1);
    const friday = getDateAfter(holidayDate, 2);
    const nextSunday = getDateAfter(holidayDate, 4);

    const option2 = buildLongWeekend(
      holidayDate,
      nextSunday,
      [holiday],
      [
        { date: toISOString(thursday), isStrategic: true },
        { date: toISOString(friday), isStrategic: true }
      ]
    );
    if (option2) {
      opportunities.push(option2);
    }
  }

  return opportunities;
}

/**
 * Find clusters of holidays that are close together
 */
function findHolidayClusters(
  holidays: Array<{ id: string; name: string; date: string; type: string; dateObj: Date }>,
  maxLeaveDays: number
): LongWeekend[] {
  const clusters: LongWeekend[] = [];

  for (let i = 0; i < holidays.length - 1; i++) {
    for (let j = i + 1; j < holidays.length; j++) {
      const holiday1 = holidays[i];
      const holiday2 = holidays[j];

      const gap = differenceInCalendarDays(holiday2.dateObj, holiday1.dateObj);

      // If holidays are within a week of each other
      if (gap > 0 && gap <= 7) {
        const cluster = analyzeCluster([holiday1, holiday2], maxLeaveDays);
        if (cluster) {
          clusters.push(cluster);
        }
      }
    }
  }

  return clusters;
}

/**
 * Analyze a cluster of holidays to find long weekend opportunities
 */
function analyzeCluster(
  holidays: Array<{ id: string; name: string; date: string; type: string; dateObj: Date }>,
  maxLeaveDays: number
): LongWeekend | null {
  if (holidays.length < 2) return null;

  const sortedHolidays = [...holidays].sort((a, b) =>
    a.dateObj.getTime() - b.dateObj.getTime()
  );

  const firstHoliday = sortedHolidays[0];
  const lastHoliday = sortedHolidays[sortedHolidays.length - 1];

  // Find the range that includes weekends
  let startDate = firstHoliday.dateObj;
  let endDate = lastHoliday.dateObj;

  // Extend to include adjacent weekends
  const firstDayOfWeek = getDayOfWeek(startDate);
  if (firstDayOfWeek > 0) { // Not Sunday
    const prevSaturday = getDateBefore(startDate, firstDayOfWeek === 6 ? 0 : firstDayOfWeek + 1);
    if (!isWeekendDay(startDate) && firstDayOfWeek >= 6) {
      startDate = prevSaturday;
    }
  }

  const lastDayOfWeek = getDayOfWeek(endDate);
  if (lastDayOfWeek < 6) { // Not Saturday
    const nextSunday = getDateAfter(endDate, 7 - lastDayOfWeek);
    if (!isWeekendDay(endDate)) {
      endDate = nextSunday;
    }
  }

  // Calculate required leave days (weekdays that aren't holidays)
  const allDays = getConsecutiveDays(startDate, endDate);
  const holidayDates = holidays.map(h => h.dateObj);

  const leaveDays: LeaveDay[] = [];
  for (const day of allDays) {
    const isHoliday = holidayDates.some(hDate => isSameDay(hDate, day));
    const isWeekend = isWeekendDay(day);

    if (!isHoliday && !isWeekend) {
      leaveDays.push({ date: toISOString(day), isStrategic: true });
    }
  }

  // Only create if within leave budget
  if (leaveDays.length <= maxLeaveDays) {
    return buildLongWeekend(
      startDate,
      endDate,
      sortedHolidays,
      leaveDays
    );
  }

  return null;
}

/**
 * Build a LongWeekend object
 */
function buildLongWeekend(
  startDate: Date,
  endDate: Date,
  holidays: Array<{ id: string; name: string; date: string; type: string }>,
  leaveDays: LeaveDay[]
): LongWeekend | null {
  const totalDays = getDaysBetween(startDate, endDate);
  const leaveDaysRequired = leaveDays.length;

  if (totalDays < 3) return null; // Not worth it

  const id = `lw-${format(startDate, 'yyyy-MM-dd')}-${format(endDate, 'yyyy-MM-dd')}`;

  return {
    id,
    startDate: toISOString(startDate),
    endDate: toISOString(endDate),
    totalDays,
    holidays: holidays.map(h => ({
      id: h.id,
      name: h.name,
      date: h.date,
      type: h.type as 'national' | 'regional'
    })),
    leaveDaysRequired,
    leaveStrategy: leaveDays,
    efficiency: leaveDaysRequired > 0 ? totalDays / leaveDaysRequired : totalDays,
    season: getSeason(startDate)
  };
}

/**
 * Remove duplicate and overlapping long weekends
 */
function deduplicateLongWeekends(longWeekends: LongWeekend[]): LongWeekend[] {
  const seen = new Set<string>();
  const result: LongWeekend[] = [];

  // Sort by efficiency descending, then by total days descending
  const sorted = [...longWeekends].sort((a, b) => {
    if (b.efficiency !== a.efficiency) {
      return b.efficiency - a.efficiency;
    }
    return b.totalDays - a.totalDays;
  });

  for (const lw of sorted) {
    const key = `${lw.startDate}-${lw.endDate}`;

    // Check if we already have this exact period
    if (seen.has(key)) {
      continue;
    }

    // Check for overlaps with already selected weekends
    const hasOverlap = result.some(existing => {
      const existingStart = new Date(existing.startDate);
      const existingEnd = new Date(existing.endDate);
      const currentStart = new Date(lw.startDate);
      const currentEnd = new Date(lw.endDate);

      return (
        (currentStart >= existingStart && currentStart <= existingEnd) ||
        (currentEnd >= existingStart && currentEnd <= existingEnd) ||
        (currentStart <= existingStart && currentEnd >= existingEnd)
      );
    });

    if (!hasOverlap) {
      seen.add(key);
      result.push(lw);
    }
  }

  return result;
}

/**
 * Optimize leave allocation across the year
 */
export function optimizeYearlyLeaves(
  longWeekends: LongWeekend[],
  totalAvailableLeaves: number = 20
): LongWeekend[] {
  // Sort by efficiency (total days / leave days)
  const sorted = [...longWeekends].sort((a, b) => b.efficiency - a.efficiency);

  const selected: LongWeekend[] = [];
  let leavesUsed = 0;

  for (const lw of sorted) {
    if (leavesUsed + lw.leaveDaysRequired <= totalAvailableLeaves) {
      // Check for overlaps
      const hasOverlap = selected.some(existing => {
        const existingStart = new Date(existing.startDate);
        const existingEnd = new Date(existing.endDate);
        const currentStart = new Date(lw.startDate);
        const currentEnd = new Date(lw.endDate);

        return (
          (currentStart >= existingStart && currentStart <= existingEnd) ||
          (currentEnd >= existingStart && currentEnd <= existingEnd) ||
          (currentStart <= existingStart && currentEnd >= existingEnd)
        );
      });

      if (!hasOverlap) {
        selected.push(lw);
        leavesUsed += lw.leaveDaysRequired;
      }
    }
  }

  return selected.sort((a, b) =>
    new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
  );
}
