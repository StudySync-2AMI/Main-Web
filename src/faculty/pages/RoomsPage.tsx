import React, { useMemo, useState } from 'react';
import {
  Building2,
  MapPin,
  Users,
  Search,
  Check,
  X,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import {
  FacultyRoom,
  INITIAL_ROOMS,
} from '../components/officeHours/facultyOfficeHoursData';

export const RoomsPage: React.FC = () => {
  const { t } = useTranslation('faculty');
  const [roomSearch, setRoomSearch] = useState('');
  const [reserveRoom, setReserveRoom] = useState<FacultyRoom | null>(null);
  const [reserveTime, setReserveTime] = useState('');
  const [reservePurpose, setReservePurpose] = useState('');
  const [reservedList, setReservedList] = useState<
    { room: string; time: string; purpose: string }[]
  >([]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const filteredRooms = useMemo(() => {
    if (!roomSearch.trim()) return INITIAL_ROOMS;
    const q = roomSearch.toLowerCase();
    return INITIAL_ROOMS.filter((r) =>
      `${r.name} ${r.building} ${r.facilities.join(' ')}`
        .toLowerCase()
        .includes(q)
    );
  }, [roomSearch]);

  const openRoomReserve = (room: FacultyRoom) => {
    const firstFree = room.scheduleToday.find((s) => s.free)?.time || '1:00 – 2:30';
    setReserveTime(firstFree);
    setReservePurpose('');
    setReserveRoom(room);
  };

  const handleConfirmRoomReserve = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reserveRoom) return;
    setReservedList((prev) => [
      {
        room: reserveRoom.name,
        time: reserveTime,
        purpose: reservePurpose.trim() || 'Extra Session / Seminar',
      },
      ...prev,
    ]);
    showToast(
      t('ui.faculty_pages_OfficeHoursPage.reserved', {
        v0: reserveRoom.name,
        v1: reserveTime,
      })
    );
    setReserveRoom(null);
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 rtl:right-auto rtl:left-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {t('ui.faculty_pages_RoomsPage.title')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {t('ui.faculty_pages_RoomsPage.subtitle')}
            </p>
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={roomSearch}
              onChange={(e) => setRoomSearch(e.target.value)}
              placeholder={t('ui.faculty_pages_RoomsPage.search_placeholder')}
              className="w-full h-9 pl-8 pr-3 rtl:pl-3 rtl:pr-8 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        {reservedList.length > 0 && (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 text-xs space-y-1.5">
            <p className="font-bold text-emerald-900">
              {t('ui.faculty_pages_RoomsPage.your_reservations')}
            </p>
            <div className="flex flex-wrap gap-2">
              {reservedList.map((r, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 bg-white border border-emerald-200 rounded-lg font-semibold text-emerald-800"
                >
                  {r.room} • {r.time} ({r.purpose})
                </span>
              ))}
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRooms.map((room) => (
            <div
              key={room.id}
              className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col justify-between gap-4 text-xs"
            >
              <div className="space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      <Building2 className="w-4 h-4 text-blue-600 shrink-0" />
                      <span>{room.name}</span>
                    </h3>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3" />
                      <span>{room.building}</span>
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      room.freeNow
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {room.freeNow
                      ? t('ui.faculty_pages_RoomsPage.free_now')
                      : t('ui.faculty_pages_RoomsPage.occupied')}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 text-[11px] text-slate-600 font-semibold">
                  <Users className="w-3.5 h-3.5 text-slate-400" />
                  <span>
                    {room.capacity} {t('ui.faculty_pages_RoomsPage.seats')}
                  </span>
                </div>

                <div className="flex flex-wrap gap-1">
                  {room.facilities.map((fac) => (
                    <span
                      key={fac}
                      className="text-[10px] px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-medium"
                    >
                      {fac}
                    </span>
                  ))}
                </div>

                <div className="space-y-1 pt-2 border-t border-slate-100">
                  <p className="text-[10px] font-bold text-slate-400 uppercase">
                    {t('ui.faculty_pages_RoomsPage.todays_schedule')}
                  </p>
                  {room.scheduleToday.map((slot, idx) => (
                    <div
                      key={idx}
                      className="flex items-center justify-between text-[11px]"
                    >
                      <span className="font-mono text-slate-600">{slot.time}</span>
                      <span
                        className={`font-semibold ${
                          slot.free ? 'text-emerald-700' : 'text-slate-500'
                        }`}
                      >
                        {slot.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => openRoomReserve(room)}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold cursor-pointer transition-colors"
              >
                {t('ui.faculty_pages_RoomsPage.book_hall_room')}
              </button>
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
                  {t('ui.faculty_pages_OfficeHoursPage.reserve', {
                    v0: reserveRoom.name,
                  })}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {reserveRoom.building} • {reserveRoom.capacity}{' '}
                  {t('ui.faculty_pages_RoomsPage.seats')}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReserveRoom(null)}
                className="text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {t('ui.faculty_pages_RoomsPage.time_slot')}
              </label>
              <select
                value={reserveTime}
                onChange={(e) => setReserveTime(e.target.value)}
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
              >
                {reserveRoom.scheduleToday
                  .filter((s) => s.free)
                  .map((s) => (
                    <option key={s.time} value={s.time}>
                      {s.time}
                    </option>
                  ))}
              </select>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {t('ui.faculty_pages_RoomsPage.purpose')}
              </label>
              <input
                type="text"
                value={reservePurpose}
                onChange={(e) => setReservePurpose(e.target.value)}
                placeholder={t('ui.faculty_pages_RoomsPage.purpose_placeholder')}
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setReserveRoom(null)}
                className="px-3.5 py-2 text-slate-600 font-semibold cursor-pointer"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
              >
                {t('ui.faculty_pages_RoomsPage.confirm_booking')}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

