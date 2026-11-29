import React, { useState } from 'react';
import { CalendarClock, CheckCircle2, FolderKanban } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

export const OfficeHoursPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [tab, setTab] = useState<'slots' | 'gp'>('slots');
  const [bookings, setBookings] = useState([
    { id: 'ob-1', student: 'Kareem Tarek El-Masry', studentId: '202401842', slot: 'Sunday 12:15 PM', topic: 'CS301 DP Recurrence & GP Milestone', status: 'Confirmed' },
    { id: 'ob-2', student: 'Omar Sherif Hassan', studentId: '202401915', slot: 'Tuesday 12:00 PM', topic: 'Midterm Question 3b Clarification', status: 'Pending' },
  ]);

  const [gpTeams, setGpTeams] = useState([
    { id: 'gpt-1', title: 'Autonomous Drone Navigation using Edge AI & SLAM', members: 'Kareem Tarek, Omar Sherif + 1', milestone: 'System Architecture & Dataset Pipeline', status: 'Pending Review' },
    { id: 'gpt-2', title: 'Distributed High-Throughput Key-Value Store (Raft)', members: 'Nour El-Din + 2', milestone: 'Raft Leader Election Prototype', status: 'Approved' },
  ]);

  const confirmBooking = (id: string) => {
    setBookings((prev) => prev.map((b) => (b.id === id ? { ...b, status: 'Confirmed' } : b)));
  };

  const approveGp = (id: string) => {
    setGpTeams((prev) => prev.map((g) => (g.id === id ? { ...g, status: 'Approved' } : g)));
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {isAr ? 'الساعات المكتبية والإشراف على مشاريع التخرج' : 'Office Hours & GP Supervision'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAr
                ? 'إدارة مواعيد الطلاب المحجوزة ومتابعة مراحل فرق مشاريع التخرج'
                : 'Manage student 15-min office hour bookings and approve Graduation Project milestones'}
            </p>
          </div>

          <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-xl text-xs font-semibold self-start">
            <button
              type="button"
              onClick={() => setTab('slots')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${tab === 'slots' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'}`}
            >
              {isAr ? 'مواعيد الساعات المكتبية' : 'Office Hour Bookings'}
            </button>
            <button
              type="button"
              onClick={() => setTab('gp')}
              className={`px-3 py-1.5 rounded-lg cursor-pointer ${tab === 'gp' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'}`}
            >
              {isAr ? 'فرق مشاريع التخرج' : 'GP Teams'}
            </button>
          </div>
        </div>

        {tab === 'slots' ? (
          <div className="bg-white border border-slate-200 rounded-xl shadow-2xs divide-y divide-slate-100">
            {bookings.map((b) => (
              <div key={b.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-slate-900">{b.student}</span>
                    <span className="font-mono text-slate-400">#{b.studentId}</span>
                  </div>
                  <p className="text-slate-600 mt-0.5">{b.topic}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 inline-flex items-center gap-1">
                    <CalendarClock className="w-3.5 h-3.5 text-slate-400" />
                    {b.slot}
                  </p>
                </div>

                {b.status === 'Confirmed' ? (
                  <span className="self-start sm:self-center inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Confirmed
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => confirmBooking(b.id)}
                    className="self-start sm:self-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold cursor-pointer"
                  >
                    {isAr ? 'تأكيد الموعد' : 'Confirm Slot'}
                  </button>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-xl shadow-2xs divide-y divide-slate-100">
            {gpTeams.map((g) => (
              <div key={g.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-start gap-2.5">
                  <FolderKanban className="w-4 h-4 text-blue-600 mt-0.5 shrink-0" />
                  <div>
                    <p className="font-bold text-sm text-slate-900">{g.title}</p>
                    <p className="text-slate-500 mt-0.5">Team: {g.members}</p>
                    <p className="text-slate-700 font-medium mt-0.5">Current Milestone: {g.milestone}</p>
                  </div>
                </div>

                {g.status === 'Approved' ? (
                  <span className="self-start sm:self-center inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold shrink-0">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Approved
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={() => approveGp(g.id)}
                    className="self-start sm:self-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold cursor-pointer shrink-0"
                  >
                    {isAr ? 'اعتماد المرحلة' : 'Approve Milestone'}
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

