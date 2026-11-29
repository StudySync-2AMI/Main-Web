import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockWeeklyTimetable } from '../data/campusExtendedData';
import { TimetableBlock } from '../types/campusLife';
import { useTranslation } from '../context/LanguageContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  Download, 
  Printer, 
  Filter,
  Layers,
  MessageSquare
} from 'lucide-react';

export const TimetablePage: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const isAr = language === 'ar';
  const [filterType, setFilterType] = useState<string>('ALL');

  const days: ('Sunday' | 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday')[] = [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
  ];

  const dayNamesAr: Record<string, string> = {
    Sunday: 'الأحد',
    Monday: 'الإثنين',
    Tuesday: 'الثلاثاء',
    Wednesday: 'الأربعاء',
    Thursday: 'الخميس',
  };

  const filteredSlots = mockWeeklyTimetable.filter((s) => {
    if (filterType === 'ALL') return true;
    return s.type === filterType;
  });

  const handleExportIcs = () => {
    // Generate a simple RFC 5545 iCalendar string
    let icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//StudySync//Campus Timetable//EN\n`;
    mockWeeklyTimetable.forEach((block) => {
      icsContent += `BEGIN:VEVENT\nSUMMARY:${block.courseCode} - ${block.courseName} (${block.type})\nLOCATION:${block.hall}\nDESCRIPTION:Instructor: ${block.instructor}\nEND:VEVENT\n`;
    });
    icsContent += `END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'StudySync_Timetable_Fall2026.ics');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
            {isAr ? 'الجدول الأسبوعي الدراسي المعتمد' : 'Weekly Academic Schedule'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'الجدول الدراسي الأسبوعي التفاعلي' : 'Interactive Weekly Timetable Grid'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'مخطط زمني أسبوعي ملون بالمحاضرات والسكاشن والمعامل، متوافق مع تصدير تقويم جوجل وآبل كالاندر.'
              : 'Color-coded weekly visual schedule with instant export to Google Calendar and Apple iCal.'}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportIcs}
            className="flex items-center gap-1.5 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>{isAr ? 'تصدير للتقويم (.ics)' : 'Export to iCal / Google'}</span>
          </button>

          <button
            onClick={() => window.print()}
            className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors cursor-pointer"
          >
            <Printer className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Type Filter Pills */}
      <div className="flex items-center gap-2">
        {[
          { id: 'ALL', label: isAr ? 'كافة المواعيد' : 'All Sessions' },
          { id: 'lecture', label: isAr ? 'المحاضرات النظرية' : 'Lectures' },
          { id: 'lab', label: isAr ? 'المعامل واللابات' : 'Labs' },
          { id: 'section', label: isAr ? 'السكاشن والتطبيقات' : 'Sections' },
        ].map((pill) => (
          <button
            key={pill.id}
            onClick={() => setFilterType(pill.id)}
            className={`text-xs px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
              filterType === pill.id
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            {pill.label}
          </button>
        ))}
      </div>

      {/* 5-Day Visual Schedule Columns */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {days.map((day) => {
          const daySlots = filteredSlots.filter((s) => s.day === day);

          return (
            <div key={day} className="bg-white border border-slate-200 rounded-3xl p-4 shadow-xs space-y-3">
              <div className="pb-2 border-b border-slate-100 flex items-center justify-between">
                <h3 className="font-extrabold text-sm text-slate-900">
                  {isAr ? dayNamesAr[day] : day}
                </h3>
                <span className="text-[10px] font-bold text-slate-400">
                  {daySlots.length} {isAr ? 'حصص' : 'slots'}
                </span>
              </div>

              {daySlots.length === 0 ? (
                <div className="py-12 text-center text-slate-300 text-xs">
                  {isAr ? 'يوم إجازة / بدون محاضرات' : 'Free Day / No classes'}
                </div>
              ) : (
                <div className="space-y-2.5">
                  {daySlots.map((slot) => (
                    <div
                      key={slot.id}
                      className={`p-3 rounded-2xl shadow-xs border ${slot.color} space-y-1`}
                    >
                      <div className="flex items-center justify-between text-[10px] opacity-90 font-bold">
                        <span>{slot.startTime} - {slot.endTime}</span>
                        <span className="uppercase text-[9px] bg-black/20 px-1.5 py-0.2 rounded">
                          {slot.type}
                        </span>
                      </div>

                      <h4 className="font-extrabold text-xs leading-snug">{slot.courseCode}</h4>
                      <p className="text-[11px] opacity-90 truncate">{slot.courseName}</p>

                      <div className="pt-1.5 border-t border-white/20 text-[10px] flex items-center justify-between opacity-95">
                        <span className="truncate">{slot.hall}</span>
                        <button
                          type="button"
                          onClick={() => navigate(`/student/campus/chat?channel=ch-${slot.courseCode.toLowerCase()}`)}
                          className="flex items-center gap-1 bg-black/20 hover:bg-black/30 px-2 py-0.5 rounded-lg transition-colors cursor-pointer shrink-0 font-bold"
                          title={isAr ? `محادثة مقرر ${slot.courseCode}` : `Open #${slot.courseCode} channel`}
                        >
                          <MessageSquare className="w-3 h-3" />
                          <span>{isAr ? 'شات المقرر' : 'Chat'}</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

