import React, { useMemo, useState } from 'react';
import {
  MapPin,
  Search,
  Users,
  Check,
  X,
  Calendar,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import {
  RoomCategory,
  CampusRoom,
  INITIAL_ROOMS,
} from '../components/officeHours/officeHoursData';

export const RoomsPage: React.FC = () => {
  const { t } = useTranslation('campus');

  const [toastMsg, setToastMsg] = useState<string | null>(null);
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
      t('ui.campus_pages_OfficeHoursPage.reserved', {
        v0: reserveRoom.name,
        v1: reserveTime,
      })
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
          <div className="fixed bottom-5 right-5 rtl:right-auto rtl:left-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('ui.campus_pages_OfficeHoursPage.rooms_study_spaces')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t('ui.campus_pages_RoomsPage.subtitle')}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row gap-3 md:items-center justify-between shadow-2xs">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={roomSearch}
              onChange={(e) => setRoomSearch(e.target.value)}
              placeholder={t('ui.campus_pages_OfficeHoursPage.search_room_building_or_facility')}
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
                  {reserveRoom.building} • {reserveRoom.capacity} {t('ui.campus_pages_OfficeHoursPage.seats')}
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
                      {s.time}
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
                placeholder={t('ui.campus_pages_OfficeHoursPage.e_g_group_study_4_students_or_pr')}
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

