export type Modality = 'in_person' | 'online';

export interface OfficeHourBlock {
  id: string;
  day: string;
  timeRange: string;
  modality: Modality;
  bookingType: 'appointments' | 'drop_in';
  locationOrLink: string;
  active: boolean;
}

export interface BookingRequest {
  id: string;
  student: string;
  studentId: string;
  courseCode: string;
  slot: string;
  modality: Modality;
  topic: string;
  status: 'Pending' | 'Confirmed' | 'Declined';
  declineReason?: string;
}

export interface FacultyRoom {
  id: string;
  name: string;
  building: string;
  capacity: number;
  facilities: string[];
  freeNow: boolean;
  scheduleToday: { time: string; label: string; free: boolean }[];
}

export const INITIAL_BLOCKS: OfficeHourBlock[] = [
  {
    id: 'oh-1',
    day: 'Sunday',
    timeRange: '12:00 PM – 1:30 PM',
    modality: 'in_person',
    bookingType: 'appointments',
    locationOrLink: 'Bldg B • Rm 304',
    active: true,
  },
  {
    id: 'oh-2',
    day: 'Tuesday',
    timeRange: '1:00 PM – 2:00 PM',
    modality: 'online',
    bookingType: 'appointments',
    locationOrLink: 'meet.studysync.edu/oh-slot',
    active: true,
  },
  {
    id: 'oh-3',
    day: 'Thursday',
    timeRange: '11:00 AM – 12:00 PM',
    modality: 'in_person',
    bookingType: 'drop_in',
    locationOrLink: 'Bldg B • Rm 304',
    active: true,
  },
];

export const INITIAL_ROOMS: FacultyRoom[] = [
  {
    id: 'fr-1',
    name: 'Seminar Room B-402',
    building: 'Building B • 4th Floor',
    capacity: 28,
    facilities: ['Projector', 'Whiteboard', 'AC'],
    freeNow: true,
    scheduleToday: [
      { time: '11:00 – 02:30', label: 'Available', free: true },
      { time: '02:30 – 04:30', label: 'ENG204 Seminar', free: false },
    ],
  },
  {
    id: 'fr-2',
    name: 'Auditorium 2 (مدرج ٢)',
    building: 'Building A • Ground Floor',
    capacity: 180,
    facilities: ['Dual Screens', 'Audio System'],
    freeNow: false,
    scheduleToday: [
      { time: '09:00 – 01:00', label: 'Lectures', free: false },
      { time: '01:00 – 03:00', label: 'Available', free: true },
    ],
  },
  {
    id: 'fr-3',
    name: 'Design & Research Studio C-103',
    building: 'Building C • 1st Floor',
    capacity: 24,
    facilities: ['Smart Board', 'Group Tables'],
    freeNow: false,
    scheduleToday: [
      { time: '09:30 – 01:30', label: 'SE301 Session', free: false },
      { time: '01:30 – 04:30', label: 'Available', free: true },
    ],
  },
];

