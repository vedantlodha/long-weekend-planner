export type Season = 'winter' | 'spring' | 'summer' | 'monsoon' | 'autumn';

export type HolidayType = 'national' | 'regional';

export type BudgetCategory = 'budget' | 'moderate' | 'luxury';

export interface Holiday {
  id: string;
  name: string;
  date: string; // ISO date string for JSON serialization
  type: HolidayType;
  description?: string;
}

export interface LeaveDay {
  date: string; // ISO date string
  isStrategic: boolean;
}

export interface Destination {
  name: string;
  state: string;
  description: string;
  highlights: string[];
  idealFor: string[];
  budget: BudgetCategory;
  travelTime: string;
}

export interface LongWeekend {
  id: string;
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  totalDays: number;
  holidays: Holiday[];
  leaveDaysRequired: number;
  leaveStrategy: LeaveDay[];
  efficiency: number; // totalDays / leaveDaysRequired
  season: Season;
  destinations?: Destination[];
}

export interface Filters {
  minDays: number;
  maxLeaveDays: number;
  seasons: Season[];
}

export interface AppState {
  longWeekends: LongWeekend[];
  selectedWeekend: LongWeekend | null;
  filters: Filters;
  setLongWeekends: (weekends: LongWeekend[]) => void;
  selectWeekend: (weekend: LongWeekend | null) => void;
  updateFilters: (filters: Partial<Filters>) => void;
}
