import { create } from 'zustand';
import { AppState } from '../types';

export const useAppStore = create<AppState>((set) => ({
  longWeekends: [],
  selectedWeekend: null,
  filters: {
    minDays: 4,
    maxLeaveDays: 2,
    seasons: []
  },

  setLongWeekends: (weekends) => set({ longWeekends: weekends }),

  selectWeekend: (weekend) => set({ selectedWeekend: weekend }),

  updateFilters: (newFilters) =>
    set((state) => ({
      filters: { ...state.filters, ...newFilters }
    }))
}));
