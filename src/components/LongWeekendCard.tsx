import { useState } from 'react';
import { Calendar, TrendingUp, ChevronDown, ChevronUp } from 'lucide-react';
import { format } from 'date-fns';
import { LongWeekend } from '../types';
import DestinationSuggestions from './DestinationSuggestions';

interface Props {
  weekend: LongWeekend;
}

export default function LongWeekendCard({ weekend }: Props) {
  const [showDestinations, setShowDestinations] = useState(false);

  const getSeasonColor = (season: string) => {
    switch (season) {
      case 'winter':
        return 'bg-blue-100 text-blue-800';
      case 'summer':
        return 'bg-orange-100 text-orange-800';
      case 'monsoon':
        return 'bg-green-100 text-green-800';
      case 'spring':
        return 'bg-pink-100 text-pink-800';
      case 'autumn':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getEfficiencyColor = (efficiency: number) => {
    if (efficiency >= 4) return 'text-green-600';
    if (efficiency >= 3) return 'text-yellow-600';
    return 'text-gray-600';
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
      {/* Header */}
      <div className="flex justify-between items-start mb-4">
        <div className="flex-1">
          <h3 className="text-xl font-bold text-gray-800">
            {weekend.holidays.map(h => h.name).join(' + ')}
          </h3>
          <p className="text-sm text-gray-500 mt-1">
            {format(new Date(weekend.startDate), 'MMM d')} -{' '}
            {format(new Date(weekend.endDate), 'MMM d, yyyy')}
          </p>
        </div>
        <span
          className={`px-3 py-1 rounded-full text-sm font-semibold ${getSeasonColor(
            weekend.season
          )}`}
        >
          {weekend.season}
        </span>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-4">
        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <Calendar className="w-5 h-5 mx-auto mb-1 text-indigo-600" />
          <p className="text-2xl font-bold text-gray-800">{weekend.totalDays}</p>
          <p className="text-xs text-gray-500">Total Days</p>
        </div>

        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <TrendingUp className="w-5 h-5 mx-auto mb-1 text-orange-600" />
          <p className="text-2xl font-bold text-gray-800">
            {weekend.leaveDaysRequired}
          </p>
          <p className="text-xs text-gray-500">Leave Days</p>
        </div>

        <div className="text-center p-3 bg-gray-50 rounded-lg">
          <TrendingUp className="w-5 h-5 mx-auto mb-1 text-purple-600" />
          <p className={`text-2xl font-bold ${getEfficiencyColor(weekend.efficiency)}`}>
            {weekend.efficiency.toFixed(1)}x
          </p>
          <p className="text-xs text-gray-500">Efficiency</p>
        </div>
      </div>

      {/* Leave Strategy */}
      {weekend.leaveStrategy.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-semibold text-gray-700 mb-2">
            Leave Strategy:
          </h4>
          <div className="flex flex-wrap gap-2">
            {weekend.leaveStrategy.map((leave, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-yellow-100 text-yellow-800 text-xs rounded-full font-medium"
              >
                {format(new Date(leave.date), 'EEE, MMM d')}
              </span>
            ))}
          </div>
        </div>
      )}

      {weekend.leaveDaysRequired === 0 && (
        <div className="mb-4">
          <span className="inline-block px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium">
            ✓ No leave required!
          </span>
        </div>
      )}

      {/* Holidays involved */}
      <div className="mb-4 text-sm text-gray-600">
        <span className="font-semibold">Holidays: </span>
        {weekend.holidays.map(h => h.name).join(', ')}
      </div>

      {/* Action Button */}
      <button
        onClick={() => setShowDestinations(!showDestinations)}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2"
      >
        {showDestinations ? (
          <>
            <ChevronUp className="w-4 h-4" />
            Hide Destinations
          </>
        ) : (
          <>
            <ChevronDown className="w-4 h-4" />
            View Destinations
          </>
        )}
      </button>

      {/* Destinations */}
      {showDestinations && (
        <DestinationSuggestions destinations={weekend.destinations} />
      )}
    </div>
  );
}
