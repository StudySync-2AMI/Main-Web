import React, { useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Video,
  Building2,
  Plus,
  XCircle,
  Check,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import {
  Modality,
  OfficeHourBlock,
  BookingRequest,
  INITIAL_BLOCKS,
  INITIAL_BOOKINGS,
} from '../components/officeHours/facultyOfficeHoursData';

export const OfficeHoursPage: React.FC = () => {
  const { t } = useTranslation('faculty');

  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const [myBlocks, setMyBlocks] = useState<OfficeHourBlock[]>(INITIAL_BLOCKS);
  const [showAddBlock, setShowAddBlock] = useState(false);
  const [newDay, setNewDay] = useState('Monday');
  const [newTime, setNewTime] = useState('11:00 AM – 12:00 PM');
  const [newModality, setNewModality] = useState<Modality>('in_person');
  const [newBookingType, setNewBookingType] = useState<'appointments' | 'drop_in'>('appointments');
  const [newLocation, setNewLocation] = useState('Bldg B • Rm 304');

  const [bookings, setBookings] = useState<BookingRequest[]>(INITIAL_BOOKINGS);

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
    setMyBlocks((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const updateBookingStatus = (id: string, status: BookingRequest['status']) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
    showToast(
      status === 'Confirmed'
        ? t('ui.faculty_pages_OfficeHoursPage.appointment_confirmed')
        : t('ui.faculty_pages_OfficeHoursPage.appointment_declined')
    );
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

        {/* Header */}
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('ui.faculty_pages_OfficeHoursPage.office_hours')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t('ui.faculty_pages_OfficeHoursPage.office_hours_subtitle')}
          </p>
        </div>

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
                    <input
                      type="text"
                      value={newTime}
                      onChange={(e) => setNewTime(e.target.value)}
                      className="h-9 px-2.5 bg-white border border-slate-200 rounded-lg"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newModality}
                      onChange={(e) => setNewModality(e.target.value as Modality)}
                      className="h-9 px-2.5 bg-white border border-slate-200 rounded-lg font-semibold"
                    >
                      <option value="in_person">
                        {t('ui.faculty_pages_OfficeHoursPage.in_person')}
                      </option>
                      <option value="online">
                        {t('ui.faculty_pages_OfficeHoursPage.online')}
                      </option>
                    </select>
                    <select
                      value={newBookingType}
                      onChange={(e) =>
                        setNewBookingType(e.target.value as 'appointments' | 'drop_in')
                      }
                      className="h-9 px-2.5 bg-white border border-slate-200 rounded-lg font-semibold"
                    >
                      <option value="appointments">
                        {t('ui.faculty_pages_OfficeHoursPage.15_min_slots')}
                      </option>
                      <option value="drop_in">
                        {t('ui.faculty_pages_OfficeHoursPage.drop_in')}
                      </option>
                    </select>
                  </div>
                  <input
                    type="text"
                    value={newLocation}
                    onChange={(e) => setNewLocation(e.target.value)}
                    className="w-full h-9 px-2.5 bg-white border border-slate-200 rounded-lg"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddBlock(false)}
                      className="px-3 py-1.5 text-slate-600 font-semibold cursor-pointer"
                    >
                      {t('common.cancel')}
                    </button>
                    <button
                      type="submit"
                      className="px-3.5 py-1.5 bg-blue-600 text-white rounded-lg font-bold cursor-pointer"
                    >
                      {t('common.save')}
                    </button>
                  </div>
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
                      {block.active
                        ? t('ui.faculty_pages_OfficeHoursPage.active')
                        : t('ui.faculty_pages_OfficeHoursPage.paused')}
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
                        <span>
                          {b.modality === 'online'
                            ? t('ui.faculty_pages_OfficeHoursPage.online')
                            : t('ui.faculty_pages_OfficeHoursPage.in_person')}
                        </span>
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
      </div>
    </div>
  );
};
