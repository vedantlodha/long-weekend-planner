import { Calendar } from 'lucide-react';

interface HeaderProps {
  totalWeekends: number;
}

export default function Header({ totalWeekends }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Calendar className="w-8 h-8 text-indigo-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">
                Long Weekend Planner 2026
              </h1>
              <p className="text-sm text-gray-600 mt-1">
                Maximize your holidays in India
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="text-3xl font-bold text-indigo-600">{totalWeekends}</p>
            <p className="text-sm text-gray-600">Opportunities Found</p>
          </div>
        </div>
      </div>
    </header>
  );
}
