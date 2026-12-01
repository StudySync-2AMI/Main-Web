export type Modality = 'in_person' | 'online';
export type RoomCategory = 'hall' | 'seminar' | 'lab' | 'study';

export interface StaffMember {
  id: string;
  name: string;
  nameAr: string;
  role: 'Professor' | 'TA';
  roleAr: string;
  department: string;
  courses: string[];
  myCourse: boolean;
  office: string;
  bookingType: 'appointments' | 'drop_in';
  dropInWindow?: string;
  status: 'available' | 'in_class' | 'by_appt';
  slots: { id: string; dateLabel: string; time: string; modality: Modality; booked?: boolean }[];
}

export interface Appointment {
  id: string;
  staffName: string;
  courseCode: string;
  slot: string;
  modality: Modality;
  locationOrLink: string;
  topic: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

export interface CampusRoom {
  id: string;
  name: string;
  building: string;
  floor: string;
  category: RoomCategory;
  capacity: number;
  facilities: string[];
  freeNow: boolean;
  scheduleToday: { time: string; label: string; free: boolean }[];
  bookable: boolean;
}

export const STAFF_DIRECTORY: StaffMember[] = [
  {
    id: 'staff-1',
    name: 'Prof. Dr. Ahmed Mansour',
    nameAr: 'أ.د. أحمد منصور',
    role: 'Professor',
    roleAr: 'أستاذ',
    department: 'Computer Science',
    courses: ['CS301', 'GP400'],
    myCourse: true,
    office: 'Bldg B • Rm 304',
    bookingType: 'appointments',
    status: 'available',
    slots: [
      { id: 's1', dateLabel: 'Sun, Dec 1', time: '12:00 PM', modality: 'in_person' },
      { id: 's2', dateLabel: 'Sun, Dec 1', time: '12:15 PM', modality: 'in_person', booked: true },
      { id: 's3', dateLabel: 'Sun, Dec 1', time: '12:30 PM', modality: 'online' },
      { id: 's4', dateLabel: 'Tue, Dec 3', time: '01:00 PM', modality: 'in_person' },
      { id: 's5', dateLabel: 'Tue, Dec 3', time: '01:15 PM', modality: 'online' },
    ],
  },
  {
    id: 'staff-2',
    name: 'Eng. Sarah Nabil',
    nameAr: 'م. سارة نبيل',
    role: 'TA',
    roleAr: 'معيد',
    department: 'Computer Science',
    courses: ['CS301', 'CS302'],
    myCourse: true,
    office: 'Bldg C • TA 108',
    bookingType: 'appointments',
    status: 'available',
    slots: [
      { id: 't1', dateLabel: 'Mon, Dec 2', time: '11:00 AM', modality: 'in_person' },
      { id: 't2', dateLabel: 'Mon, Dec 2', time: '11:15 AM', modality: 'in_person' },
      { id: 't3', dateLabel: 'Wed, Dec 4', time: '02:00 PM', modality: 'online' },
    ],
  },
  {
    id: 'staff-3',
    name: 'Dr. Nadia El-Khouly',
    nameAr: 'د. نادية الخولي',
    role: 'Professor',
    roleAr: 'أستاذ',
    department: 'Humanities & Ethics',
    courses: ['HUM201', 'ENG204'],
    myCourse: true,
    office: 'Bldg A • Rm 215',
    bookingType: 'appointments',
    status: 'in_class',
    slots: [
      { id: 'n1', dateLabel: 'Thu, Dec 5', time: '10:30 AM', modality: 'in_person' },
      { id: 'n2', dateLabel: 'Thu, Dec 5', time: '10:45 AM', modality: 'in_person' },
    ],
  },
  {
    id: 'staff-4',
    name: 'Dr. Karim Abdel-Aziz',
    nameAr: 'د. كريم عبد العزيز',
    role: 'Professor',
    roleAr: 'أستاذ',
    department: 'Software Engineering',
    courses: ['SE301', 'SE402'],
    myCourse: true,
    office: 'Bldg B • Rm 412',
    bookingType: 'drop_in',
    dropInWindow: 'Mon & Wed • 12:00 PM – 1:30 PM',
    status: 'available',
    slots: [],
  },
  {
    id: 'staff-5',
    name: 'Eng. Omar Sherif',
    nameAr: 'م. عمر شريف',
    role: 'TA',
    roleAr: 'معيد',
    department: 'Artificial Intelligence',
    courses: ['AI304', 'SE301'],
    myCourse: true,
    office: 'Bldg C • TA 204',
    bookingType: 'appointments',
    status: 'by_appt',
    slots: [
      { id: 'o1', dateLabel: 'Tue, Dec 3', time: '03:00 PM', modality: 'online' },
      { id: 'o2', dateLabel: 'Tue, Dec 3', time: '03:15 PM', modality: 'online' },
    ],
  },
  {
    id: 'staff-6',
    name: 'Prof. Dr. Hala Mostafa',
    nameAr: 'أ.د. هالة مصطفى',
    role: 'Professor',
    roleAr: 'أستاذ',
    department: 'Business & Economics',
    courses: ['BUS101', 'MGT204'],
    myCourse: false,
    office: 'Bldg D • Rm 109',
    bookingType: 'appointments',
    status: 'by_appt',
    slots: [
      { id: 'h1', dateLabel: 'Wed, Dec 4', time: '11:30 AM', modality: 'in_person' },
      { id: 'h2', dateLabel: 'Wed, Dec 4', time: '11:45 AM', modality: 'online' },
    ],
  },
  {
    id: 'staff-7',
    name: 'Dr. Tarek El-Shenawy',
    nameAr: 'د. طارق الشناوي',
    role: 'Professor',
    roleAr: 'أستاذ',
    department: 'Mathematics & Physics',
    courses: ['MTH201', 'PHY102'],
    myCourse: false,
    office: 'Science Bldg • Rm 201',
    bookingType: 'drop_in',
    dropInWindow: 'Sun & Tue • 10:00 AM – 11:30 AM',
    status: 'in_class',
    slots: [],
  },
  {
    id: 'staff-8',
    name: 'Ms. Mariam Adel',
    nameAr: 'أ. مريم عادل',
    role: 'TA',
    roleAr: 'معيد',
    department: 'Languages & Writing',
    courses: ['ENG204', 'ENG101'],
    myCourse: true,
    office: 'Bldg A • Rm 112',
    bookingType: 'appointments',
    status: 'available',
    slots: [
      { id: 'm1', dateLabel: 'Mon, Dec 2', time: '01:30 PM', modality: 'in_person' },
      { id: 'm2', dateLabel: 'Thu, Dec 5', time: '12:00 PM', modality: 'online' },
    ],
  },
];

export const INITIAL_ROOMS: CampusRoom[] = [
  {
    id: 'rm-1',
    name: 'Study Pod S-12',
    building: 'Central Library',
    floor: '2nd Floor • Quiet Wing',
    category: 'study',
    capacity: 6,
    facilities: ['Whiteboard', 'Power Outlets', 'Wi-Fi'],
    freeNow: true,
    bookable: true,
    scheduleToday: [
      { time: '09:00 – 11:00', label: 'Available', free: true },
      { time: '11:00 – 01:00', label: 'Available', free: true },
      { time: '01:00 – 02:00', label: 'Reserved (Group #7)', free: false },
      { time: '02:00 – 05:00', label: 'Available', free: true },
    ],
  },
  {
    id: 'rm-2',
    name: 'Seminar Room B-402',
    building: 'Building B',
    floor: '4th Floor',
    category: 'seminar',
    capacity: 28,
    facilities: ['Projector', 'Whiteboard', 'AC'],
    freeNow: true,
    bookable: true,
    scheduleToday: [
      { time: '09:00 – 11:00', label: 'HUM201 Section', free: false },
      { time: '11:00 – 02:30', label: 'Available', free: true },
      { time: '02:30 – 04:30', label: 'ENG204 Seminar', free: false },
    ],
  },
  {
    id: 'rm-3',
    name: 'Practical Lab 4B',
    building: 'Building B',
    floor: '2nd Floor',
    category: 'lab',
    capacity: 32,
    facilities: ['Workstations', 'Projector', 'AC'],
    freeNow: true,
    bookable: false,
    scheduleToday: [
      { time: '10:00 – 04:00', label: 'Open Practice Hours', free: true },
      { time: '04:00 – 06:00', label: 'CS302 Lab Section', free: false },
    ],
  },
  {
    id: 'rm-4',
    name: 'Auditorium 2 (مدرج ٢)',
    building: 'Building A',
    floor: 'Ground Floor',
    category: 'hall',
    capacity: 180,
    facilities: ['Dual Screens', 'Audio System', 'Accessible'],
    freeNow: false,
    bookable: false,
    scheduleToday: [
      { time: '09:00 – 11:00', label: 'ENG204 Lecture', free: false },
      { time: '11:00 – 01:00', label: 'BUS101 Lecture', free: false },
      { time: '01:00 – 03:00', label: 'Available', free: true },
    ],
  },
  {
    id: 'rm-5',
    name: 'Design & Research Studio C-103',
    building: 'Building C',
    floor: '1st Floor',
    category: 'lab',
    capacity: 24,
    facilities: ['Lab Benches', 'Smart Board', 'Group Tables'],
    freeNow: false,
    bookable: true,
    scheduleToday: [
      { time: '09:30 – 01:30', label: 'In Session (SE301)', free: false },
      { time: '01:30 – 04:30', label: 'Available', free: true },
    ],
  },
];

