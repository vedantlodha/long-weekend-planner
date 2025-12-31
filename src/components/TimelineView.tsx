import { LongWeekend } from '../types';

interface Props {
  weekends: LongWeekend[];
}

export default function TimelineView({ weekends }: Props) {
  // Group weekends by month
  const byMonth = weekends.reduce((acc, weekend) => {
    const month = new Date(weekend.startDate).getMonth();
    if (!acc[month]) acc[month] = [];
    acc[month].push(weekend);
    return acc;
  }, {} as Record<number, LongWeekend[]>);

  const months = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December'
  ];

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">2026 Timeline</h2>
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300 hidden md:block"></div>

        {months.map((month, idx) => (
          <div key={idx} className="relative md:pl-12 pb-6">
            {/* Month marker */}
            <div className="absolute left-0 top-1 w-8 h-8 bg-indigo-600 rounded-full items-center justify-center text-white font-bold text-sm hidden md:flex">
              {idx + 1}
            </div>

            {/* Month content */}
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-bold text-lg text-gray-800 mb-2">{month}</h3>

              {byMonth[idx] ? (
                <div className="space-y-2">
                  {byMonth[idx].map(weekend => (
                    <div
                      key={weekend.id}
                      className="bg-white p-3 rounded-lg border-l-4 border-indigo-500"
                    >
                      <p className="font-semibold text-sm text-gray-800">
                        {weekend.holidays.map(h => h.name).join(', ')}
                      </p>
                      <div className="flex gap-4 mt-1 text-xs text-gray-600">
                        <span>{weekend.totalDays} days</span>
                        <span>•</span>
                        <span>{weekend.leaveDaysRequired} leave{weekend.leaveDaysRequired !== 1 ? 's' : ''}</span>
                        <span>•</span>
                        <span className="font-semibold text-indigo-600">
                          {weekend.efficiency.toFixed(1)}x efficiency
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-gray-400 text-sm italic">No long weekends</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
