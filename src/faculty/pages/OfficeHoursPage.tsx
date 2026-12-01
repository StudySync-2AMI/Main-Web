import React, { useMemo, useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  FolderKanban,
  Video,
  Building2,
  Plus,
  XCircle,
  Clock,
  MapPin,
  Users,
  Check,
  Search,
  X,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import { Modality, OfficeHourBlock, BookingRequest, FacultyRoom, INITIAL_BLOCKS, INITIAL_ROOMS } from '../components/officeHours/facultyOfficeHoursData';

export const OfficeHoursPage: React.FC = () => {
  const { t } = useTranslation('faculty');

  const [tab, setTab] = useState<'bookings' | 'rooms' | 'gp'>('bookings');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [myBlocks, setMyBlocks] = useState<OfficeHourBlock[]>(INITIAL_BLOCKS);
  const [showAddBlock, setShowAddBlock] = useState(false);
  const [newDay, setNewDay] = useState('Monday');
  const [newTime, setNewTime] = useState('11:00 AM – 12:00 PM');
  const [newModality, setNewModality] = useState<Modality>('in_person');
  const [newBookingType, setNewBookingType] = useState<'appointments' | 'drop_in'>('appointments');
  const [newLocation, setNewLocation] = useState('Bldg B • Rm 304');

  const [bookings, setBookings] = useState<BookingRequest[]>([
    {
      id: 'ob-1',
      student: 'Kareem Tarek El-Masry',
      studentId: '202401842',
      courseCode: 'GP400',
      slot: 'Sun, Dec 1 • 12:15 PM',
      modality: 'in_person',
      topic: 'GP Milestone 2 Methodology Review',
      status: 'Confirmed',
    },
    {
      id: 'ob-2',
      student: 'Omar Sherif Hassan',
      studentId: '202401915',
      courseCode: 'HUM201',
      slot: 'Tue, Dec 3 • 1:00 PM',
      modality: 'online',
      topic: 'Case Brief #2 Citation & Rubric Question',
      status: 'Pending',
    },
  ]);

  // Room reservation modal
  const [roomSearch, setRoomSearch] = useState('');
  const [reserveRoom, setReserveRoom] = useState<FacultyRoom | null>(null);
  const [reserveTime, setReserveTime] = useState('');
  const [reservePurpose, setReservePurpose] = useState('');
  const [reservedList, setReservedList] = useState<{ room: string; time: string; purpose: string }[]>([]);

  const [gpTeams, setGpTeams] = useState([
    {
      id: 'gpt-1',
      title: 'Autonomous Campus Logistics & Smart Routing Study',
      members: 'Kareem Tarek, Youssef, Salma, Omar',
      milestone: 'Methodology, Architecture & Evidence Plan',
      status: 'Pending Review' as 'Pending Review' | 'Approved' | 'Revision Requested',
    },
    {
      id: 'gpt-2',
      title: 'Hospital Triage Wait-Time Optimization & Ethics Audit',
      members: 'Nour El-Din + 2',
      milestone: 'Final Deliverable & Committee Defense',
      status: 'Approved' as 'Pending Review' | 'Approved' | 'Revision Requested',
    },
  ]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleAddBlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTime.trim() || !newLocation.trim()) return;
    setMyBlocks((prev) => [
      ...prev,
      {
        id: 'oh-' + Date.now(),
        day: newDay,
        timeRange: newTime.trim(),
        modality: newModality,
        bookingType: newBookingType,
        locationOrLink: newLocation.trim(),
        active: true,
      },
    ]);
    setShowAddBlock(false);
    showToast(t('ui.faculty_pages_OfficeHoursPage.office_hour_block_published'));
  };

  const toggleBlockActive = (id: string) => {
    setMyBlocks((prev) => prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s)));
  };

  const updateBookingStatus = (id: string, status: BookingRequest['status']) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status } : b)));
    showToast(
      status === 'Confirmed'
        ? t('ui.faculty_pages_OfficeHoursPage.appointment_confirmed')
        : t('ui.faculty_pages_OfficeHoursPage.appointment_declined')
    );
  };

  const openRoomReserve = (room: FacultyRoom) => {
    const firstFree = room.scheduleToday.find((s) => s.free)?.time || '1:00 – 2:30';
    setReserveTime(firstFree);
    setReservePurpose('');
    setReserveRoom(room);
  };

  const handleConfirmRoomReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveRoom || !reservePurpose.trim()) return;
    setReservedList((prev) => [
      { room: reserveRoom.name, time: reserveTime, purpose: reservePurpose.trim() },
      ...prev,
    ]);
    showToast(
      t('ui.faculty_pages_OfficeHoursPage.reserved', { v0: reserveRoom.name, v1: reserveTime })
    );
    setReserveRoom(null);
  };

  const updateGpStatus = (id: string, status: 'Approved' | 'Revision Requested') => {
    setGpTeams((prev) => prev.map((g) => (g.id === id ? { ...g, status } : g)));
    showToast(
      status === 'Approved'
        ? t('ui.faculty_pages_OfficeHoursPage.milestone_approved')
        : t('ui.faculty_pages_OfficeHoursPage.revision_requested_from_team')
    );
  };

  const filteredRooms = useMemo(() => {
    return INITIAL_ROOMS.filter((r) => {
      if (!roomSearch.trim()) return true;
      const q = roomSearch.toLowerCase();
      return `${r.name} ${r.building} ${r.facilities.join(' ')}`.toLowerCase().includes(q);
    });
  }, [roomSearch]);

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
              {t('ui.faculty_pages_OfficeHoursPage.office_hours_rooms_supervision')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t('ui.faculty_pages_OfficeHoursPage.configure_appointment_or_drop_in')}
            </p>
          </div>

          <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setTab('bookings')}
              className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'bookings' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600'
              }`}
            >
              {t('ui.faculty_pages_OfficeHoursPage.office_hours')}
            </button>
            <button
              type="button"
              onClick={() => setTab('rooms')}
              className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'rooms' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600'
              }`}
            >
              {t('ui.faculty_pages_OfficeHoursPage.campus_rooms')}
            </button>
            <button
              type="button"
              onClick={() => setTab('gp')}
              className={`px-3 py-2 rounded-lg transition-all cursor-pointer ${
                tab === 'gp' ? 'bg-white text-slate-900 shadow-xs font-bold' : 'text-slate-600'
              }`}
            >
              {t('ui.faculty_pages_OfficeHoursPage.project_teams')}
            </button>
          </div>
        </div>

        {tab === 'bookings' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
            {/* Left: Availability Blocks (5 cols) */}
            <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-2xs space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.faculty_pages_OfficeHoursPage.my_office_hour_blocks')}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowAddBlock((v) => !v)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>{t('ui.faculty_pages_OfficeHoursPage.add_block')}</span>
                </button>
              </div>

              {showAddBlock && (
                <form
                  onSubmit={handleAddBlock}
                  className="p-3.5 rounded-xl bg-blue-50/50 border border-blue-200 space-y-2.5 text-xs"
                >
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newDay}
                      onChange={(e) => setNewDay(e.target.value)}
                      className="h-9 px-2.5 bg-white border border-slate-200 rounded-lg font-semibold"
                    >
                      <option value="Sunday">Sunday</option>
                      <option value="Monday">Monday</option>
                      <option value="Tuesday">Tuesday</option>
                      <option value="Wednesday">Wednesday</option>
                      <option value="Thursday">Thursday</option>
                    </select>
                    <select
                      value={newModality}
                      onChange={(e) => {
                        const mod = e.target.value as Modality;
                        setNewModality(mod);
                        setNewLocation(
                          mod === 'online' ? 'meet.studysync.edu/oh-slot' : 'Bldg B • Rm 304'
                        );
                      }}
                      className="h-9 px-2.5 bg-white border border-slate-200 rounded-lg font-semibold"
                    >
                      <option value="in_person">{t('ui.faculty_pages_OfficeHoursPage.in_person')}</option>
                      <option value="online">{t('ui.faculty_pages_OfficeHoursPage.online')}</option>
                    </select>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      placeholder="11:00 AM – 12:00 PM"
                      className="h-9 px-3 bg-white border border-slate-200 rounded-lg"
                    />
                    <select
                      value={newBookingType}
                      onChange={(e) =>
                        setNewBookingType(e.target.value as 'appointments' | 'drop_in')
                      }
                      className="h-9 px-2.5 bg-white border border-slate-200 rounded-lg font-semibold"
                    >
                      <option value="appointments">15-min Slots</option>
                      <option value="drop_in">Open Drop-in</option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    placeholder="Office room or meeting URL"
                    className="w-full h-9 px-3 bg-white border border-slate-200 rounded-lg"
                  />
                  <button
                    type="submit"
                    className="w-full h-9 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold cursor-pointer"
                  >
                    {t('ui.faculty_pages_OfficeHoursPage.save_availability')}
                  </button>
                </form>
              )}

              <div className="space-y-2.5">
                {myBlocks.map((block) => (
                  <div
                    key={block.id}
                    className={`p-3.5 rounded-xl border text-xs flex items-center justify-between gap-2 ${
                      block.active
                        ? 'bg-slate-50/70 border-slate-200'
                        : 'bg-slate-100/70 border-slate-200 opacity-60'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-slate-900">{block.day}</span>
                        <span className="text-slate-600">{block.timeRange}</span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white border border-slate-200 text-slate-600">
                          {block.bookingType === 'drop_in'
                            ? t('ui.faculty_pages_OfficeHoursPage.drop_in')
                            : t('ui.faculty_pages_OfficeHoursPage.15_min_slots')}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] text-slate-500 mt-1">
                        {block.modality === 'online' ? (
                          <Video className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                        ) : (
                          <Building2 className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                        )}
                        <span className="truncate">{block.locationOrLink}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleBlockActive(block.id)}
                      className={`px-2.5 py-1 rounded-lg font-semibold text-[11px] border cursor-pointer shrink-0 ${
                        block.active
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-white text-slate-500 border-slate-200'
                      }`}
                    >
                      {block.active ? (t('ui.faculty_pages_OfficeHoursPage.active')) : t('ui.faculty_pages_OfficeHoursPage.paused')}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Student Requests (7 cols) */}
            <div className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden">
              <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.faculty_pages_OfficeHoursPage.student_appointment_requests')}
                </h2>
                <span className="text-xs font-semibold text-slate-500">
                  {bookings.filter((b) => b.status === 'Pending').length}{' '}
                  {t('ui.faculty_pages_OfficeHoursPage.pending')}
                </span>
              </div>

              <div className="divide-y divide-slate-100">
                {bookings.map((b) => (
                  <div
                    key={b.id}
                    className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded border border-blue-200">
                          {b.courseCode}
                        </span>
                        <span className="font-bold text-sm text-slate-900">{b.student}</span>
                        <span className="font-mono text-slate-400">#{b.studentId}</span>
                      </div>
                      <p className="text-slate-700 font-medium">{b.topic}</p>
                      <p className="text-[11px] text-slate-500 inline-flex items-center gap-2">
                        <span className="inline-flex items-center gap-1">
                          <CalendarClock className="w-3.5 h-3.5 text-slate-400" />
                          {b.slot}
                        </span>
                        <span>•</span>
                        <span>{b.modality === 'online' ? 'Online' : 'In-Person'}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {b.status === 'Confirmed' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          {t('ui.faculty_pages_OfficeHoursPage.confirmed')}
                        </span>
                      ) : b.status === 'Declined' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 text-slate-500 border border-slate-200 font-semibold">
                          <XCircle className="w-3.5 h-3.5" />
                          {t('ui.faculty_pages_OfficeHoursPage.declined')}
                        </span>
                      ) : (
                        <>
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'Declined')}
                            className="h-8 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold cursor-pointer"
                          >
                            {t('ui.faculty_pages_OfficeHoursPage.decline')}
                          </button>
                          <button
                            type="button"
                            onClick={() => updateBookingStatus(b.id, 'Confirmed')}
                            className="h-8 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold cursor-pointer"
                          >
                            {t('ui.faculty_pages_OfficeHoursPage.confirm')}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {tab === 'rooms' && (
          <div className="space-y-4">
            <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col sm:flex-row gap-3 sm:items-center justify-between shadow-2xs">
              <div className="relative flex-1 max-w-md">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={roomSearch}
                  onChange={(e) => setRoomSearch(e.target.value)}
                  placeholder={
                    t('ui.faculty_pages_OfficeHoursPage.search_room_for_makeup_session_r')
                  }
                  className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>
              <span className="text-xs text-slate-500">
                {t('ui.faculty_pages_OfficeHoursPage.pick_an_available_window_to_rese')}
              </span>
            </div>

            {reservedList.length > 0 && (
              <div className="bg-blue-50/70 border border-blue-200 rounded-xl p-3.5 flex flex-wrap items-center gap-3 text-xs">
                <span className="font-bold text-blue-900">
                  {t('ui.faculty_pages_OfficeHoursPage.your_reserved_sessions')}
                </span>
                {reservedList.map((r, i) => (
                  <span key={i} className="bg-white border border-blue-200 px-2.5 py-1 rounded-lg font-semibold text-blue-800">
                    {r.room} ({r.time}) — {r.purpose}
                  </span>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
              {filteredRooms.map((room) => (
                <div
                  key={room.id}
                  className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-3 text-xs"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-start gap-2 min-w-0">
                        <MapPin className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" />
                        <div className="min-w-0">
                          <h3 className="font-bold text-sm text-slate-900 truncate">{room.name}</h3>
                          <p className="text-slate-500">{room.building}</p>
                        </div>
                      </div>
                      <span
                        className={`px-2 py-0.5 rounded-md font-bold text-[10px] border shrink-0 ${
                          room.freeNow
                            ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                            : 'bg-rose-50 text-rose-700 border-rose-200'
                        }`}
                      >
                        {room.freeNow ? (t('ui.faculty_pages_OfficeHoursPage.free_now')) : t('ui.faculty_pages_OfficeHoursPage.occupied')}
                      </span>
                    </div>

                    <div className="space-y-1 bg-slate-50 p-2 rounded-lg border border-slate-200/70">
                      {room.scheduleToday.map((s, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[11px]">
                          <span className="font-mono text-slate-500">{s.time}</span>
                          <span className={s.free ? 'text-emerald-700 font-semibold' : 'text-slate-500'}>
                            {s.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      <span className="inline-flex items-center gap-1 bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-semibold">
                        <Users className="w-3 h-3" />
                        {room.capacity}
                      </span>
                      {room.facilities.map((f) => (
                        <span
                          key={f}
                          className="bg-slate-50 border border-slate-200 text-slate-600 px-2 py-0.5 rounded"
                        >
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openRoomReserve(room)}
                    className="w-full h-9 rounded-xl font-bold bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
                  >
                    {t('ui.faculty_pages_OfficeHoursPage.reserve_time_slot')}
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'gp' && (
          <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs divide-y divide-slate-100">
            {gpTeams.map((g) => (
              <div
                key={g.id}
                className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
              >
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                    <FolderKanban className="w-4 h-4 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-bold text-sm text-slate-900">{g.title}</p>
                    <p className="text-slate-500 mt-0.5">
                      {t('ui.faculty_pages_OfficeHoursPage.team')} {g.members}
                    </p>
                    <p className="text-slate-700 font-medium mt-0.5">
                      {t('ui.faculty_pages_OfficeHoursPage.milestone')} {g.milestone}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {g.status === 'Approved' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {t('ui.faculty_pages_OfficeHoursPage.approved')}
                    </span>
                  ) : g.status === 'Revision Requested' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                      <Clock className="w-3.5 h-3.5" />
                      {t('ui.faculty_pages_OfficeHoursPage.revision_requested')}
                    </span>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={() => updateGpStatus(g.id, 'Revision Requested')}
                        className="h-8 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold cursor-pointer"
                      >
                        {t('ui.faculty_pages_OfficeHoursPage.request_revision')}
                      </button>
                      <button
                        type="button"
                        onClick={() => updateGpStatus(g.id, 'Approved')}
                        className="h-8 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold cursor-pointer"
                      >
                        {t('ui.faculty_pages_OfficeHoursPage.approve_milestone')}
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))}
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
                  {t('ui.faculty_pages_OfficeHoursPage.reserve', { v0: reserveRoom.name })}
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
                {t('ui.faculty_pages_OfficeHoursPage.available_window_today')}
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
                {t('ui.faculty_pages_OfficeHoursPage.course_session_purpose')}
              </label>
              <input
                type="text"
                required
                value={reservePurpose}
                onChange={(e) => setReservePurpose(e.target.value)}
                placeholder={
                  t('ui.faculty_pages_OfficeHoursPage.e_g_hum201_makeup_seminar_or_gp_')
                }
                className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              {t('ui.faculty_pages_OfficeHoursPage.confirm_reservation')}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
