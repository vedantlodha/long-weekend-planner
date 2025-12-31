import { MapPin, Users, Clock } from 'lucide-react';
import { Destination } from '../types';

interface Props {
  destinations?: Destination[];
}

export default function DestinationSuggestions({ destinations }: Props) {
  if (!destinations || destinations.length === 0) {
    return (
      <div className="mt-4 p-4 bg-gray-50 rounded-lg text-center text-gray-500">
        <p>No destination suggestions available</p>
        <p className="text-sm mt-1">Run the AI generation script to add destinations</p>
      </div>
    );
  }

  const getBudgetColor = (budget: string) => {
    switch (budget) {
      case 'budget':
        return 'bg-green-100 text-green-800';
      case 'moderate':
        return 'bg-yellow-100 text-yellow-800';
      case 'luxury':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="mt-4 space-y-4">
      <h4 className="font-semibold text-gray-800 flex items-center gap-2">
        <MapPin className="w-5 h-5 text-indigo-600" />
        Recommended Destinations
      </h4>

      {destinations.map((dest, idx) => (
        <div
          key={idx}
          className="border-l-4 border-indigo-500 pl-4 py-3 bg-gray-50 rounded-r-lg"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h5 className="font-bold text-gray-800">
                {dest.name}, {dest.state}
              </h5>
              <p className="text-sm text-gray-600 mt-1">{dest.description}</p>
            </div>
            <span
              className={`px-2 py-1 rounded-full text-xs font-semibold ${getBudgetColor(
                dest.budget
              )}`}
            >
              {dest.budget}
            </span>
          </div>

          <div className="mt-3 flex flex-wrap gap-2">
            {dest.highlights.map((highlight, i) => (
              <span
                key={i}
                className="text-xs bg-white text-gray-700 px-2 py-1 rounded border border-gray-200"
              >
                {highlight}
              </span>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap gap-4 text-xs text-gray-600">
            <div className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              <span>{dest.idealFor.join(', ')}</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{dest.travelTime}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
