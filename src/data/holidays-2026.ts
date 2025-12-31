import { Holiday } from '../types';

/**
 * Indian Public Holidays for 2026
 * Note: Dates for festivals based on lunar/religious calendars are approximate
 * and should be verified closer to the actual year.
 */
export const INDIAN_HOLIDAYS_2026: Holiday[] = [
  {
    id: 'republic-day',
    name: 'Republic Day',
    date: '2026-01-26', // Monday
    type: 'national',
    description: 'Celebrates the adoption of the Constitution of India'
  },
  {
    id: 'maha-shivaratri',
    name: 'Maha Shivaratri',
    date: '2026-02-26', // Thursday
    type: 'national',
    description: 'Hindu festival celebrated in honor of Lord Shiva'
  },
  {
    id: 'holi',
    name: 'Holi',
    date: '2026-03-14', // Saturday
    type: 'national',
    description: 'Festival of colors celebrating the arrival of spring'
  },
  {
    id: 'eid-ul-fitr',
    name: 'Eid ul-Fitr',
    date: '2026-03-31', // Tuesday
    type: 'national',
    description: 'Islamic festival marking the end of Ramadan'
  },
  {
    id: 'good-friday',
    name: 'Good Friday',
    date: '2026-04-03', // Friday
    type: 'national',
    description: 'Christian observance of the crucifixion of Jesus'
  },
  {
    id: 'mahavir-jayanti',
    name: 'Mahavir Jayanti',
    date: '2026-04-06', // Monday
    type: 'national',
    description: 'Celebrates the birth of Lord Mahavira'
  },
  {
    id: 'buddha-purnima',
    name: 'Buddha Purnima',
    date: '2026-05-04', // Monday
    type: 'national',
    description: 'Celebrates the birth of Gautama Buddha'
  },
  {
    id: 'eid-ul-adha',
    name: 'Eid ul-Adha (Bakrid)',
    date: '2026-06-08', // Monday
    type: 'national',
    description: 'Festival of Sacrifice'
  },
  {
    id: 'independence-day',
    name: 'Independence Day',
    date: '2026-08-15', // Saturday
    type: 'national',
    description: 'Commemorates Indian independence from British rule'
  },
  {
    id: 'janmashtami',
    name: 'Janmashtami',
    date: '2026-09-06', // Sunday
    type: 'national',
    description: 'Celebrates the birth of Lord Krishna'
  },
  {
    id: 'gandhi-jayanti',
    name: 'Gandhi Jayanti',
    date: '2026-10-02', // Friday
    type: 'national',
    description: 'Birthday of Mahatma Gandhi, Father of the Nation'
  },
  {
    id: 'dussehra',
    name: 'Dussehra (Vijayadashami)',
    date: '2026-10-22', // Thursday
    type: 'national',
    description: 'Celebrates the victory of good over evil'
  },
  {
    id: 'diwali',
    name: 'Diwali',
    date: '2026-11-11', // Wednesday
    type: 'national',
    description: 'Festival of lights celebrating the victory of light over darkness'
  },
  {
    id: 'guru-nanak-jayanti',
    name: 'Guru Nanak Jayanti',
    date: '2026-11-25', // Wednesday
    type: 'national',
    description: 'Birthday of Guru Nanak, founder of Sikhism'
  },
  {
    id: 'christmas',
    name: 'Christmas',
    date: '2026-12-25', // Friday
    type: 'national',
    description: 'Celebrates the birth of Jesus Christ'
  }
];

// Helper function to convert to Date objects
export function getHolidaysAsDateObjects() {
  return INDIAN_HOLIDAYS_2026.map(holiday => ({
    ...holiday,
    date: new Date(holiday.date)
  }));
}
