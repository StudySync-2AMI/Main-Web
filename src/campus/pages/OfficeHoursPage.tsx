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
import { useTranslation } from '../../shared/LanguageContext';
import { Modality, RoomCategory, StaffMember, Appointment, CampusRoom, STAFF_DIRECTORY, INITIAL_ROOMS } from '../components/officeHours/officeHoursData';

export const OfficeHoursPage: React.FC = () => {
  const { t, language } = useTranslation('campus');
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
    showToast(t('ui.campus_pages_OfficeHoursPage.appointment_request_sent'));
  };

  const handleCancelBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Cancelled' } : b)));
    showToast(t('ui.campus_pages_OfficeHoursPage.appointment_cancelled'));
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
      t('ui.campus_pages_OfficeHoursPage.reserved', { v0: reserveRoom.name, v1: reserveTime })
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
              {t('ui.campus_pages_OfficeHoursPage.office_hours_campus_spaces')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t('ui.campus_pages_OfficeHoursPage.search_the_full_faculty_ta_direc')}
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
              {t('ui.campus_pages_OfficeHoursPage.office_hours')}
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
              {t('ui.campus_pages_OfficeHoursPage.rooms_study_spaces')}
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
                    {t('ui.campus_pages_OfficeHoursPage.faculty_ta_directory')}
                  </h2>
                  <span className="text-[11px] font-semibold text-slate-400">
                    {filteredStaff.length} {t('ui.campus_pages_OfficeHoursPage.listed')}
                  </span>
                </div>

                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={staffSearch}
                    onChange={(e) => setStaffSearch(e.target.value)}
                    placeholder={
                      t('ui.campus_pages_OfficeHoursPage.search_name_course_e_g_hum201_or')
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
                      {t('ui.campus_pages_OfficeHoursPage.my_courses')}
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
                      {t('ui.campus_pages_OfficeHoursPage.all_faculty')}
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
                        {r === 'all' ? (t('ui.campus_pages_OfficeHoursPage.all')) : r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Scrollable Directory List (scales to 50+ instructors cleanly) */}
              <div className="divide-y divide-slate-100 max-h-[430px] overflow-y-auto">
                {filteredStaff.length === 0 ? (
                  <p className="p-6 text-center text-xs text-slate-500">
                    {t('ui.campus_pages_OfficeHoursPage.no_matching_instructors_found')}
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
                                {t('ui.campus_pages_OfficeHoursPage.drop_in')}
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
                      {t('ui.campus_pages_OfficeHoursPage.open_drop_in_office_hours_no_boo')}
                    </p>
                    <p className="text-xs text-emerald-800">
                      {selectedStaff.dropInWindow} • {selectedStaff.office}
                    </p>
                    <p className="text-[11px] text-emerald-700">
                      {t('ui.campus_pages_OfficeHoursPage.walk_in_directly_during_this_win')}
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleBook} className="space-y-4">
                    <div>
                      <label className="block font-bold text-slate-700 mb-2">
                        {t('ui.campus_pages_OfficeHoursPage.select_available_15_min_slot')}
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
                                    <span>{t('ui.campus_pages_OfficeHoursPage.online')}</span>
                                  </>
                                ) : (
                                  <>
                                    <Building2 className="w-3 h-3" />
                                    <span>{t('ui.campus_pages_OfficeHoursPage.in_person')}</span>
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
                          {t('ui.campus_pages_OfficeHoursPage.course')}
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
                          {t('ui.campus_pages_OfficeHoursPage.topic_purpose')}
                        </label>
                        <input
                          type="text"
                          required
                          value={topic}
                          onChange={(e) => setTopic(e.target.value)}
                          placeholder={
                            t('ui.campus_pages_OfficeHoursPage.e_g_midterm_review_essay_feedbac')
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
                        ? t('ui.campus_pages_OfficeHoursPage.request_appointment', { v0: selectedSlot.dateLabel, v1: selectedSlot.time })
                        : ''}
                    </button>
                  </form>
                )}
              </div>

              {/* My Appointments */}
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-900">
                    {t('ui.campus_pages_OfficeHoursPage.my_scheduled_appointments')}
                  </h2>
                  <span className="text-[11px] font-semibold text-slate-500">
                    {bookings.filter((b) => b.status !== 'Cancelled').length}{' '}
                    {t('ui.campus_pages_OfficeHoursPage.active')}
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
                            {t('ui.campus_pages_OfficeHoursPage.cancel')}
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
                    t('ui.campus_pages_OfficeHoursPage.search_room_building_or_facility')
                  }
                  className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>

              <div className="flex items-center gap-1.5 flex-wrap text-xs">
                {(
                  [
                    { id: 'all', label: t('ui.campus_pages_OfficeHoursPage.all_spaces') },
                    { id: 'study', label: t('ui.campus_pages_OfficeHoursPage.study_pods') },
                    { id: 'seminar', label: t('ui.campus_pages_OfficeHoursPage.seminar') },
                    { id: 'lab', label: t('ui.campus_pages_OfficeHoursPage.labs_studios') },
                    { id: 'hall', label: t('ui.campus_pages_OfficeHoursPage.halls') },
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
                  {t('ui.campus_pages_OfficeHoursPage.free_now')}
                </button>
              </div>
            </div>

            {myRoomReservations.length > 0 && (
              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-blue-900">
                  {t('ui.campus_pages_OfficeHoursPage.your_room_reservations')}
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
                          ? t('ui.campus_pages_OfficeHoursPage.free_now')
                          : t('ui.campus_pages_OfficeHoursPage.occupied')}
                      </span>
                    </div>

                    {/* Today's Schedule */}
                    <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 space-y-1.5">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {t('ui.campus_pages_OfficeHoursPage.today_s_schedule')}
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
                        {room.capacity} {t('ui.campus_pages_OfficeHoursPage.seats')}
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
                        {t('ui.campus_pages_OfficeHoursPage.book_time_slot')}
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-400 font-medium">
                        {t('ui.campus_pages_OfficeHoursPage.walk_in_scheduled_classes_only')}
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
                  {t('ui.campus_pages_OfficeHoursPage.reserve', { v0: reserveRoom.name })}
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
                {t('ui.campus_pages_OfficeHoursPage.select_available_window')}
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
                {t('ui.campus_pages_OfficeHoursPage.purpose_group_size')}
              </label>
              <input
                type="text"
                required
                value={reservePurpose}
                onChange={(e) => setReservePurpose(e.target.value)}
                placeholder={
                  t('ui.campus_pages_OfficeHoursPage.e_g_group_study_4_students_or_pr')
                }
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {t('ui.campus_pages_OfficeHoursPage.confirm_reservation')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
