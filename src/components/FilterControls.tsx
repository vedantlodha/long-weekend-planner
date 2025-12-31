import { useAppStore } from '../store/useAppStore';

export default function FilterControls() {
  const { filters, updateFilters } = useAppStore();

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h3 className="font-bold text-lg mb-4 text-gray-800">Filters</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Minimum Days
          </label>
          <select
            value={filters.minDays}
            onChange={(e) => updateFilters({ minDays: Number(e.target.value) })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value={3}>3+ days</option>
            <option value={4}>4+ days</option>
            <option value={5}>5+ days</option>
            <option value={6}>6+ days</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Max Leave Days
          </label>
          <select
            value={filters.maxLeaveDays}
            onChange={(e) => updateFilters({ maxLeaveDays: Number(e.target.value) })}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value={0}>0 days (no leave)</option>
            <option value={1}>1 day</option>
            <option value={2}>2 days</option>
            <option value={3}>3 days</option>
          </select>
        </div>
      </div>
    </div>
  );
}
