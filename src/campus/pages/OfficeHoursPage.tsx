import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  MapPin,
  CheckCircle2,
  Search,
  Video,
  Building2,
  Clock,
  Users,
  XCircle,
  Check,
  X,
  Calendar,
  Filter,
  ChevronRight,
} from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

type Modality = 'in_person' | 'online';
type RoomCategory = 'hall' | 'seminar' | 'lab' | 'study';

interface StaffMember {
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

interface Appointment {
  id: string;
  staffName: string;
  courseCode: string;
  slot: string;
  modality: Modality;
  locationOrLink: string;
  topic: string;
  status: 'Confirmed' | 'Pending' | 'Cancelled';
}

interface CampusRoom {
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

const STAFF_DIRECTORY: StaffMember[] = [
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

const INITIAL_ROOMS: CampusRoom[] = [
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

export const OfficeHoursPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [tab, setTab] = useState<'booking' | 'rooms'>('booking');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Staff Directory Filters
  const [staffSearch, setStaffSearch] = useState('');
  const [staffScope, setStaffScope] = useState<'my_courses' | 'all'>('my_courses');
  const [roleFilter, setRoleFilter] = useState<'all' | 'Professor' | 'TA'>('all');

  const [selectedStaffId, setSelectedStaffId] = useState(STAFF_DIRECTORY[0].id);
  const [selectedSlotId, setSelectedSlotId] = useState(STAFF_DIRECTORY[0].slots[0].id);
  const [courseCode, setCourseCode] = useState(STAFF_DIRECTORY[0].courses[0]);
  const [topic, setTopic] = useState('');

  const [bookings, setBookings] = useState<Appointment[]>([
    {
      id: 'b1',
      staffName: 'Prof. Dr. Ahmed Mansour',
      courseCode: 'GP400',
      slot: 'Sun, Dec 1 • 12:15 PM',
      modality: 'in_person',
      locationOrLink: 'Bldg B • Rm 304',
      topic: 'GP Milestone 2 Methodology Review',
      status: 'Confirmed',
    },
  ]);

  // Rooms state & reservation modal
  const [roomSearch, setRoomSearch] = useState('');
  const [roomCategory, setRoomCategory] = useState<'all' | RoomCategory>('all');
  const [onlyFreeRooms, setOnlyFreeRooms] = useState(false);
  const [reserveRoom, setReserveRoom] = useState<CampusRoom | null>(null);
  const [reserveTime, setReserveTime] = useState('11:00 AM – 12:00 PM');
  const [reservePurpose, setReservePurpose] = useState('');
  const [myRoomReservations, setMyRoomReservations] = useState<
    { id: string; roomName: string; time: string; purpose: string }[]
  >([]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const filteredStaff = useMemo(() => {
    return STAFF_DIRECTORY.filter((s) => {
      if (staffScope === 'my_courses' && !s.myCourse) return false;
      if (roleFilter !== 'all' && s.role !== roleFilter) return false;
      if (staffSearch.trim()) {
        const q = staffSearch.toLowerCase();
        const hay = `${s.name} ${s.nameAr} ${s.department} ${s.courses.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [staffScope, roleFilter, staffSearch]);

  const selectedStaff = useMemo(
    () => STAFF_DIRECTORY.find((s) => s.id === selectedStaffId) || STAFF_DIRECTORY[0],
    [selectedStaffId]
  );

  const selectedSlot = useMemo(
    () => selectedStaff.slots.find((sl) => sl.id === selectedSlotId) || selectedStaff.slots[0],
    [selectedStaff, selectedSlotId]
  );

  const handleSelectStaff = (staff: StaffMember) => {
    setSelectedStaffId(staff.id);
    const firstOpen = staff.slots.find((s) => !s.booked) || staff.slots[0];
    if (firstOpen) setSelectedSlotId(firstOpen.id);
    setCourseCode(staff.courses[0]);
  };

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim() || !selectedSlot || selectedSlot.booked) return;

    const newAppt: Appointment = {
      id: 'bk-' + Date.now(),
      staffName: isAr ? selectedStaff.nameAr : selectedStaff.name,
      courseCode,
      slot: `${selectedSlot.dateLabel} • ${selectedSlot.time}`,
      modality: selectedSlot.modality,
      locationOrLink:
        selectedSlot.modality === 'online' ? 'meet.studysync.edu/oh-slot' : selectedStaff.office,
      topic: topic.trim(),
      status: 'Pending',
    };
    setBookings((prev) => [newAppt, ...prev]);
    setTopic('');
    showToast(isAr ? 'تم إرسال طلب الحجز بنجاح' : 'Appointment request sent');
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b)));
    showToast(isAr ? 'تم إلغاء الموعد' : 'Appointment cancelled');
  };

  const handleConfirmRoomReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveRoom || !reservePurpose.trim()) return;
    setMyRoomReservations((prev) => [
      {
        id: 'rr-' + Date.now(),
        roomName: reserveRoom.name,
        time: reserveTime,
        purpose: reservePurpose.trim(),
      },
      ...prev,
    ]);
    showToast(
      isAr
        ? `تم حجز ${reserveRoom.name} (${reserveTime})`
        : `Reserved ${reserveRoom.name} (${reserveTime})`
    );
    setReservePurpose('');
    setReserveRoom(null);
  };

  const filteredRooms = useMemo(() => {
    return INITIAL_ROOMS.filter((r) => {
      if (roomCategory !== 'all' && r.category !== roomCategory) return false;
      if (onlyFreeRooms && !r.freeNow) return false;
      if (roomSearch.trim()) {
        const q = roomSearch.toLowerCase();
        const hay = `${r.name} ${r.building} ${r.facilities.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [roomCategory, onlyFreeRooms, roomSearch]);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? 'الساعات المكتبية والقاعات الدراسية' : 'Office Hours & Campus Spaces'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'ابحث في دليل أعضاء هيئة التدريس والمعيدين واحجز موعدك، أو استعرض جداول القاعات المتاحة.'
                : 'Search the full faculty & TA directory to book advising slots, or check room schedules.'}
            </p>
          </div>

          <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setTab('booking')}
              className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'booking'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isAr ? 'الساعات المكتبية' : 'Office Hours'}
            </button>
            <button
              type="button"
              onClick={() => setTab('rooms')}
              className={`px-3.5 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'rooms'
                  ? 'bg-white text-slate-900 shadow-xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {isAr ? 'القاعات ومساحات المذاكرة' : 'Rooms & Study Spaces'}
            </button>
          </div>
        </div>

        {tab === 'booking' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* LEFT: Searchable Instructor Directory (5 cols) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden flex flex-col">
              <div className="p-4 border-b border-slate-100 space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {isAr ? 'دليل الدكاترة والمعيدين' : 'Faculty & TA Directory'}
                  </h2>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {filteredStaff.length} {isAr ? 'متاح' : 'listed'}
                  </span>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={staffSearch}
                    onChange={(e) => setStaffSearch(e.target.value)}
                    placeholder={
                      isAr
                        ? 'ابحث بالاسم، المادة، أو القسم...'
                        : 'Search name, course (e.g. HUM201), or dept...'
                    }
                    className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                </div>

                <div className="flex items-center justify-between gap-2 text-[11px] flex-wrap">
                  <div className="inline-flex bg-slate-100 p-0.5 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setStaffScope('my_courses')}
                      className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                        staffScope === 'my_courses'
                          ? 'bg-white text-blue-700 shadow-2xs'
                          : 'text-slate-600'
                      }`}
                    >
                      {isAr ? 'مقرراتي' : 'My Courses'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setStaffScope('all')}
                      className={`px-2.5 py-1 rounded-md font-semibold cursor-pointer ${
                        staffScope === 'all'
                          ? 'bg-white text-blue-700 shadow-2xs'
                          : 'text-slate-600'
                      }`}
                    >
                      {isAr ? 'كل الكلية' : 'All Faculty'}
                    </button>
                  </div>

                  <div className="inline-flex items-center gap-1">
                    <Filter className="w-3 h-3 text-slate-400" />
                    {(['all', 'Professor', 'TA'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRoleFilter(r)}
                        className={`px-2 py-1 rounded-md font-semibold cursor-pointer ${
                          roleFilter === r
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {r === 'all' ? (isAr ? 'الكل' : 'All') : r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Scrollable Directory List (scales to 50+ instructors cleanly) */}
              <div className="divide-y divide-slate-100 max-h-[430px] overflow-y-auto">
                {filteredStaff.length === 0 ? (
                  <p className="p-6 text-center text-xs text-slate-500">
                    {isAr ? 'لا يوجد نتائج مطابقة.' : 'No matching instructors found.'}
                  </p>
                ) : (
                  filteredStaff.map((staff) => {
                    const active = staff.id === selectedStaff.id;
                    return (
                      <button
                        key={staff.id}
                        type="button"
                        onClick={() => handleSelectStaff(staff)}
                        className={`w-full p-3.5 text-left rtl:text-right flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                          active ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                              {isAr ? staff.nameAr : staff.name}
                            </span>
                            <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                              {isAr ? staff.roleAr : staff.role}
                            </span>
                          </div>
                          <p className="text-[11px] text-slate-500 mt-0.5 truncate">
                            {staff.department} • {staff.office}
                          </p>
                          <div className="flex items-center gap-1 flex-wrap mt-1.5 pl-4 rtl:pr-4 rtl:pl-0">
                            {staff.courses.map((c) => (
                              <span
                                key={c}
                                className="text-[10px] font-mono font-semibold bg-white border border-slate-200 px-1.5 py-0.5 rounded text-slate-700"
                              >
                                {c}
                              </span>
                            ))}
                            {staff.bookingType === 'drop_in' && (
                              <span className="text-[10px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-1.5 py-0.5 rounded">
                                {isAr ? 'مفتوح بدون حجز' : 'Drop-in'}
                              </span>
                            )}
                          </div>
                        </div>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 rtl:rotate-180 ${
                            active ? 'text-blue-600' : 'text-slate-300'
                          }`}
                        />
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* RIGHT: Selected Instructor Booking + My Appointments (7 cols) */}
            <div className="lg:col-span-7 space-y-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4 text-xs">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-100">
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-base font-extrabold text-slate-900">
                        {isAr ? selectedStaff.nameAr : selectedStaff.name}
                      </h2>
                      <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200">
                        {isAr ? selectedStaff.roleAr : selectedStaff.role}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {selectedStaff.department} • {selectedStaff.office}
                    </p>
                  </div>
                </div>

                {selectedStaff.bookingType === 'drop_in' ? (
                  <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 space-y-1.5">
                    <p className="text-xs font-bold text-emerald-900">
                      {isAr
                        ? 'ساعات مكتبية مفتوحة (بدون حجز مسبق)'
                        : 'Open Drop-In Office Hours (No Booking Needed)'}
                    </p>
                    <p className="text-xs text-emerald-800">
                      {selectedStaff.dropInWindow} • {selectedStaff.office}
                    </p>
                    <p className="text-[11px] text-emerald-700">
                      {isAr
                        ? 'يمكنك التوجه للمكتب مباشرة خلال هذه الأوقات.'
                        : 'Walk in directly during this window — first-come, first-served.'}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleBook} className="space-y-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-2">
                        {isAr ? 'اختر الموعد المتاح (١٥ دقيقة):' : 'Select Available 15-Min Slot:'}
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {selectedStaff.slots.map((slot) => {
                          const isSelected = slot.id === selectedSlot?.id;
                          return (
                            <button
                              key={slot.id}
                              type="button"
                              disabled={slot.booked}
                              onClick={() => setSelectedSlotId(slot.id)}
                              className={`p-2.5 rounded-xl border text-left rtl:text-right transition-all ${
                                slot.booked
                                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed line-through'
                                  : isSelected
                                    ? 'bg-blue-600 border-blue-600 text-white cursor-pointer shadow-xs'
                                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-blue-300 cursor-pointer'
                              }`}
                            >
                              <div className="font-bold">{slot.dateLabel}</div>
                              <div className="text-[11px] opacity-90">{slot.time}</div>
                              <div
                                className={`text-[10px] mt-1 inline-flex items-center gap-1 ${
                                  isSelected ? 'text-blue-100' : 'text-slate-500'
                                }`}
                              >
                                {slot.modality === 'online' ? (
                                  <>
                                    <Video className="w-3 h-3" />
                                    <span>{isAr ? 'أونلاين' : 'Online'}</span>
                                  </>
                                ) : (
                                  <>
                                    <Building2 className="w-3 h-3" />
                                    <span>{isAr ? 'حضوري' : 'In-Person'}</span>
                                  </>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block font-bold text-slate-700 mb-1">
                          {isAr ? 'المقرر:' : 'Course:'}
                        </label>
                        <select
                          value={courseCode}
                          onChange={(e) => setCourseCode(e.target.value)}
                          className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl font-mono font-bold"
                        >
                          {selectedStaff.courses.map((c) => (
                            <option key={c} value={c}>
                              {c}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <label className="block font-bold text-slate-700 mb-1">
                          {isAr ? 'موضوع المقابلة:' : 'Topic / Purpose:'}
                        </label>
                        <input
                          type="text"
                          required
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          placeholder={
                            isAr
                              ? 'مثال: مراجعة درجة الامتحان أو استفسار عن البحث...'
                              : 'e.g. Midterm review, essay feedback, or advising'
                          }
                          className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={!selectedSlot || selectedSlot.booked || !topic.trim()}
                      className="w-full h-10 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl font-bold cursor-pointer transition-colors"
                    >
                      {selectedSlot
                        ? isAr
                          ? `طلب موعد (${selectedSlot.dateLabel} • ${selectedSlot.time})`
                          : `Request Appointment (${selectedSlot.dateLabel} • ${selectedSlot.time})`
                        : ''}
                    </button>
                  </form>
                )}
              </div>

              {/* My Appointments */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900">
                    {isAr ? 'مواعيدي المحجوزة' : 'My Scheduled Appointments'}
                  </h2>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {bookings.filter((b) => b.status !== 'Cancelled').length}{' '}
                    {isAr ? 'نشط' : 'active'}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {bookings.map((b) => (
                    <div
                      key={b.id}
                      className={`p-3.5 rounded-xl border text-xs space-y-2 ${
                        b.status === 'Cancelled'
                          ? 'bg-slate-50 border-slate-200 opacity-60'
                          : 'bg-slate-50/60 border-slate-200'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono font-bold bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded border border-blue-200">
                              {b.courseCode}
                            </span>
                            <p className="font-bold text-slate-900 truncate">{b.staffName}</p>
                          </div>
                          <p className="text-slate-700 mt-1 font-medium">{b.topic}</p>
                        </div>

                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border shrink-0 ${
                            b.status === 'Confirmed'
                              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                              : b.status === 'Pending'
                                ? 'bg-amber-50 text-amber-800 border-amber-200'
                                : 'bg-slate-100 text-slate-500 border-slate-200'
                          }`}
                        >
                          {b.status === 'Confirmed' && <CheckCircle2 className="w-3 h-3" />}
                          {b.status === 'Pending' && <Clock className="w-3 h-3" />}
                          {b.status === 'Cancelled' && <XCircle className="w-3 h-3" />}
                          <span>{b.status}</span>
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 border-t border-slate-200/70 text-[11px] text-slate-500">
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="w-3.5 h-3.5 text-slate-400" />
                          {b.slot} • {b.locationOrLink}
                        </span>

                        {b.status !== 'Cancelled' && (
                          <button
                            type="button"
                            onClick={() => handleCancelBooking(b.id)}
                            className="text-rose-600 hover:underline font-semibold cursor-pointer shrink-0"
                          >
                            {isAr ? 'إلغاء' : 'Cancel'}
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* ROOMS & STUDY SPACES TAB */
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row gap-3 md:items-center justify-between shadow-2xs">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={roomSearch}
                  onChange={(e) => setRoomSearch(e.target.value)}
                  placeholder={
                    isAr
                      ? 'ابحث عن قاعة، معمل، مبنى، أو تجهيزات...'
                      : 'Search room, building, or facility...'
                  }
                  className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap text-xs">
                {(
                  [
                    { id: 'all', label: isAr ? 'الكل' : 'All Spaces' },
                    { id: 'study', label: isAr ? 'غرف مذاكرة' : 'Study Pods' },
                    { id: 'seminar', label: isAr ? 'قاعات سيمينار' : 'Seminar' },
                    { id: 'lab', label: isAr ? 'معامل' : 'Labs & Studios' },
                    { id: 'hall', label: isAr ? 'مدرجات' : 'Halls' },
                  ] as const
                ).map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setRoomCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                      roomCategory === cat.id
                        ? 'bg-slate-900 text-white'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => setOnlyFreeRooms((v) => !v)}
                  className={`px-3 py-1.5 rounded-lg font-semibold border cursor-pointer ${
                    onlyFreeRooms
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {isAr ? 'المتاح الآن فقط' : 'Free Now'}
                </button>
              </div>
            </div>

            {myRoomReservations.length > 0 && (
              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-blue-900">
                  {isAr ? 'حجوزاتك اليوم:' : 'Your Room Reservations:'}
                </span>
                {myRoomReservations.map((res) => (
                  <span
                    key={res.id}
                    className="bg-white border border-blue-200 text-blue-800 px-2.5 py-1 rounded-lg font-semibold"
                  >
                    {res.roomName} ({res.time}) — {res.purpose}
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs flex flex-col justify-between gap-3 text-xs"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2.5 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                          <MapPin className="w-4 h-4 text-slate-600" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="text-sm font-bold text-slate-900 truncate">{room.name}</h3>
                          <p className="text-slate-500">
                            {room.building} • {room.floor}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-lg font-bold text-[11px] shrink-0 border ${
                          room.freeNow
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {room.freeNow
                          ? isAr
                            ? 'متاح الآن'
                            : 'Free Now'
                          : isAr
                            ? 'مشغول حالياً'
                            : 'Occupied'}
                      </span>
                    </div>

                    {/* Today's Schedule */}
                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {isAr ? 'جدول اليوم' : "Today's Schedule"}
                      </span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {room.scheduleToday.map((slot, idx) => (
                          <div
                            key={idx}
                            className={`px-2 py-1 rounded-md text-[11px] flex items-center justify-between gap-1 border ${
                              slot.free
                                ? 'bg-white border-emerald-200 text-emerald-800'
                                : 'bg-slate-100 border-slate-200 text-slate-500'
                            }`}
                          >
                            <span className="font-mono">{slot.time}</span>
                            <span className="truncate font-semibold">{slot.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold bg-slate-100 text-slate-700 px-2 py-0.5 rounded-md">
                        <Users className="w-3 h-3" />
                        {room.capacity} {isAr ? 'مقعد' : 'seats'}
                      </span>
                      {room.facilities.map((f) => (
                        <span
                          key={f}
                          className="text-[11px] bg-slate-50 border border-slate-200 text-slate-600 px-2 py-0.5 rounded-md"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-end pt-2 border-t border-slate-100">
                    {room.bookable ? (
                      <button
                        type="button"
                        onClick={() => setReserveRoom(room)}
                        className="h-9 px-3.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs cursor-pointer"
                      >
                        {isAr ? 'حجز فترة زمنية' : 'Book Time Slot'}
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-medium">
                        {isAr ? 'للمحاضرات والتدريب الحر فقط' : 'Walk-in / Scheduled Classes Only'}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Room Reservation Modal */}
      {reserveRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setReserveRoom(null)}
        >
          <form
            onSubmit={handleConfirmRoomReserve}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-extrabold text-slate-900">
                  {isAr ? `حجز ${reserveRoom.name}` : `Reserve ${reserveRoom.name}`}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {reserveRoom.building} • {reserveRoom.capacity} seats
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReserveRoom(null)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {isAr ? 'اختر الفترة المتاحة:' : 'Select Available Window:'}
              </label>
              <select
                value={reserveTime}
                onChange={(e) => setReserveTime(e.target.value)}
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                {reserveRoom.scheduleToday
                  .filter((s) => s.free)
                  .map((s, i) => (
                    <option key={i} value={s.time}>
                      Today • {s.time}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {isAr ? 'سبب الحجز / عدد الطلاب:' : 'Purpose / Group Size:'}
              </label>
              <input
                type="text"
                required
                value={reservePurpose}
                onChange={(e) => setReservePurpose(e.target.value)}
                placeholder={
                  isAr
                    ? 'مثال: مذاكرة جماعية (٤ طلاب) أو تحضير مشروع'
                    : 'e.g. Group study (4 students) or project rehearsal'
                }
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {isAr ? 'تأكيد الحجز' : 'Confirm Reservation'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
