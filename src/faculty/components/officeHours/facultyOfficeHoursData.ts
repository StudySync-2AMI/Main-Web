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

export interface GpTeamItem {
  id: string;
  title: string;
  members: string;
  milestone: string;
  status: 'Pending Review' | 'Approved' | 'Revision Requested';
}

export const INITIAL_BOOKINGS: BookingRequest[] = [
  {
    id: 'ob-1',
    student: 'Kareem Tarek El-Masry',
    studentId: '202401842',
    courseCode: 'GP400',
    slot: 'Sun, Dec 1 • 12:15 PM',
    modality: 'in_person',
    topic: 'GP Milestone 2 Architecture & Dataset Review',
    status: 'Confirmed',
  },
  {
    id: 'ob-2',
    student: 'Omar Sherif Hassan',
    studentId: '202401915',
    courseCode: 'CS301',
    slot: 'Tue, Dec 3 • 1:00 PM',
    modality: 'online',
    topic: 'Dynamic Programming Assignment Rubric Question',
    status: 'Pending',
  },
];

export const INITIAL_GP_TEAMS: GpTeamItem[] = [
  {
    id: 'gpt-1',
    title: 'Arabic Lecture Summarizer & Smart Study Assistant',
    members: 'Kareem Tarek, Youssef, Salma, Omar',
    milestone: 'Milestone 2: RAG Pipeline & Evaluation Benchmark',
    status: 'Pending Review',
  },
  {
    id: 'gpt-2',
    title: 'Real-Time Campus Attendance & Edge Vision Verification',
    members: 'Nour El-Din Adel + 2',
    milestone: 'Final Deliverable & Committee Defense',
    status: 'Approved',
  },
];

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

