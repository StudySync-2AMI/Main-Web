import React, { useState } from 'react';
import { CalendarClock, MapPin, CheckCircle2, Search } from 'lucide-react';
import { sampleUsers } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';

const CAMPUS_ROOMS = [
  { name: 'Auditorium 2 (مدرج 2)', building: 'Building A • Ground Floor', status: 'In Lecture (CS301)', free: false },
  { name: 'Hall 402 (قاعة 402)', building: 'Building B • 4th Floor', status: 'Available until 2:00 PM', free: true },
  { name: 'Lab 4B (معمل 4ب)', building: 'Building B • 2nd Floor', status: 'Free Open Lab (32 PCs)', free: true },
  { name: 'Lab 3 (معمل 3)', building: 'Building C • Ground Floor', status: 'In Session (AI304)', free: false },
  { name: 'Room 304 (Dr. Ahmed Office)', building: 'Building B • 3rd Floor', status: 'Office Hours 12–2 PM', free: true },
];

export const OfficeHoursPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [tab, setTab] = useState<'booking' | 'rooms'>('booking');
  const [selectedStaff, setSelectedStaff] = useState(sampleUsers.dr_ahmed.id);
  const [selectedSlot, setSelectedSlot] = useState('Sunday 12:15 PM');
  const [topic, setTopic] = useState('');
  const [bookings, setBookings] = useState([
    { id: 'b1', staff: 'Prof. Dr. Ahmed Mansour', slot: 'Sunday 12:15 PM', topic: 'CS301 DP Recurrence Question', status: 'Confirmed' },
  ]);
  const [roomSearch, setRoomSearch] = useState('');

  const staffOptions = [sampleUsers.dr_ahmed, sampleUsers.ta_sarah];
  const slots = ['Sunday 12:00 PM', 'Sunday 12:15 PM', 'Sunday 12:30 PM', 'Tuesday 12:00 PM', 'Tuesday 1:00 PM'];

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    const staffObj = staffOptions.find((s) => s.id === selectedStaff) || sampleUsers.dr_ahmed;
    setBookings([
      { id: 'bk-' + Date.now(), staff: staffObj.name, slot: selectedSlot, topic: topic.trim(), status: 'Pending' },
      ...bookings,
    ]);
    setTopic('');
  };

  const filteredRooms = CAMPUS_ROOMS.filter(
    (r) => r.name.toLowerCase().includes(roomSearch.toLowerCase()) || r.building.toLowerCase().includes(roomSearch.toLowerCase())
  );

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {isAr ? 'حجز الساعات المكتبية ودليل القاعات' : 'Office Hours & Campus Rooms'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAr
                ? 'احجز موعداً مع أستاذ المادة أو المعيد وتابع القاعات والمعامل المتاحة الآن'
                : 'Book 15-minute faculty advising slots and check live lab availability'}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-xl text-xs font-semibold self-start">
            <button
              type="button"
              onClick={() => setTab('booking')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                tab === 'booking' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              {isAr ? 'الساعات المكتبية' : 'Office Hours'}
            </button>
            <button
              type="button"
              onClick={() => setTab('rooms')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${
                tab === 'rooms' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
              }`}
            >
              {isAr ? 'خريطة القاعات والمعامل' : 'Rooms & Free Labs'}
            </button>
          </div>
        </div>

        {tab === 'booking' ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <form onSubmit={handleBook} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4 text-xs">
              <h2 className="text-sm font-bold text-slate-900">
                {isAr ? 'حجز موعد جديد' : 'Book a 15-Minute Slot'}
              </h2>

              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'الدكتور / المعيد:' : 'Instructor / TA:'}</label>
                <select
                  value={selectedStaff}
                  onChange={(e) => setSelectedStaff(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  {staffOptions.map((s) => (
                    <option key={s.id} value={s.id}>
                      {isAr && s.nameAr ? s.nameAr : s.name} ({s.officeLocation})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'الموعد المتاح:' : 'Available Slot:'}</label>
                <div className="flex flex-wrap gap-1.5">
                  {slots.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedSlot(slot)}
                      className={`px-2.5 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer ${
                        selectedSlot === slot
                          ? 'bg-blue-600 text-white border-blue-600'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">{isAr ? 'موضوع المقابلة:' : 'Meeting Topic:'}</label>
                <input
                  type="text"
                  required
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder={isAr ? 'مثال: مناقشة مشروع التخرج أو مراجعة الميدتيرم' : 'e.g. Graduation project feedback or Midterm review'}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold cursor-pointer"
              >
                {isAr ? 'تأكيد الحجز' : 'Request Appointment'}
              </button>
            </form>

            <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
              <h2 className="text-sm font-bold text-slate-900">
                {isAr ? 'مواعيدي المحجوزة' : 'My Scheduled Appointments'}
              </h2>
              <div className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <div key={b.id} className="py-3 flex items-start justify-between gap-2 text-xs">
                    <div>
                      <p className="font-bold text-slate-900">{b.staff}</p>
                      <p className="text-slate-600 mt-0.5">{b.topic}</p>
                      <p className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1">
                        <CalendarClock className="w-3 h-3" />
                        {b.slot}
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold shrink-0">
                      <CheckCircle2 className="w-3 h-3" />
                      {b.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
            <div className="relative max-w-sm">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={roomSearch}
                onChange={(e) => setRoomSearch(e.target.value)}
                placeholder={isAr ? 'ابحث عن قاعة أو معمل...' : 'Search hall, lab, or building...'}
                className="w-full pl-9 rtl:pr-9 rtl:pl-3 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="divide-y divide-slate-100">
              {filteredRooms.map((room, i) => (
                <div key={i} className="py-3 flex items-center justify-between gap-3 text-xs">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                    <div className="min-w-0">
                      <p className="font-bold text-slate-900 truncate">{room.name}</p>
                      <p className="text-[11px] text-slate-500">{room.building}</p>
                    </div>
                  </div>
                  <span
                    className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] shrink-0 border ${
                      room.free
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-slate-100 text-slate-600 border-slate-200'
                    }`}
                  >
                    {room.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

