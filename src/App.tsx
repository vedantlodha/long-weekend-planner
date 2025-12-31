import { useEffect, useMemo } from 'react';
import { useAppStore } from './store/useAppStore';
import enrichedWeekends from './data/enriched-weekends.json';
import Header from './components/Header';
import FilterControls from './components/FilterControls';
import LongWeekendCard from './components/LongWeekendCard';
import { LongWeekend } from './types';

function App() {
  const { longWeekends, setLongWeekends, filters } = useAppStore();

  // Load enriched weekends data (with destinations) on mount
  useEffect(() => {
    setLongWeekends(enrichedWeekends as LongWeekend[]);
  }, [setLongWeekends]);

  // Filter weekends by minimum days and max leave days
  const filteredBySettings = useMemo(() => {
    return longWeekends.filter(weekend =>
      weekend.totalDays >= filters.minDays &&
      weekend.leaveDaysRequired <= filters.maxLeaveDays
    );
  }, [longWeekends, filters.minDays, filters.maxLeaveDays]);

  // Filter weekends by season if season filter is active
  const filteredWeekends = useMemo(() => {
    if (filters.seasons.length === 0) {
      return filteredBySettings;
    }
    return filteredBySettings.filter(weekend =>
      filters.seasons.includes(weekend.season)
    );
  }, [filteredBySettings, filters.seasons]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header totalWeekends={filteredWeekends.length} />

      <main className="container mx-auto px-4 py-8">
        {/* Introduction */}
        <section className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Plan Your Perfect Getaways
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover strategic opportunities to maximize your holidays in 2026.
            Take smart leaves and turn ordinary weekends into extended vacations.
          </p>
        </section>

        {/* Filters */}
        <FilterControls />

        {/* Results */}
        {filteredWeekends.length > 0 ? (
          <>
            {/* Grid of Cards */}
            <section className="mb-8">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                Your 2026 Long Weekends
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredWeekends.map(weekend => (
                  <LongWeekendCard key={weekend.id} weekend={weekend} />
                ))}
              </div>
            </section>
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-xl text-gray-600">
              No long weekends found with current filter settings.
            </p>
            <p className="text-gray-500 mt-2">
              Try adjusting the filters above.
            </p>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-600 text-sm py-6 border-t border-gray-200">
          <p>Long Weekend Planner 2026 - Plan smarter, travel more</p>
          <p className="mt-2">
            Note: Dates for festivals based on lunar/religious calendars are approximate
          </p>
        </footer>
      </main>
    </div>
  );
}

export default App;
