import React from 'react';
import { BookOpen, CalendarClock, Clock, MapPin, MessageSquare, User, X } from 'lucide-react';
import { TimetableBlock } from '../../types/campusLife';

interface ClassBlockModalProps {
  block: TimetableBlock;
  dayLabel: string;
  channelLabel: string;
  materialsLabel: string;
  officeHrsLabel: string;
  onClose: () => void;
  onNavigate: (to: string) => void;
}

export const ClassBlockModal: React.FC<ClassBlockModalProps> = ({
  block,
  dayLabel,
  channelLabel,
  materialsLabel,
  officeHrsLabel,
  onClose,
  onNavigate,
}) => {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
      >
        <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                {block.courseCode}
              </span>
              <span className="uppercase font-bold text-slate-500">{block.type}</span>
            </div>
            <h3 className="text-base font-extrabold text-slate-900 mt-1.5">
              {block.courseName}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-2.5 text-slate-700">
          <div className="flex items-center gap-2.5">
            <Clock className="w-4 h-4 text-slate-400 shrink-0" />
            <span>
              <strong>{dayLabel}</strong> • {block.startTime} – {block.endTime}
            </span>
          </div>
          <div className="flex items-center gap-2.5">
            <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{block.hall}</span>
          </div>
          <div className="flex items-center gap-2.5">
            <User className="w-4 h-4 text-slate-400 shrink-0" />
            <span>{block.instructor}</span>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={() => onNavigate(`/student/campus/chat?channel=ch-${block.courseCode.toLowerCase()}`)}
            className="h-9 px-2.5 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{channelLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/student/campus/materials')}
            className="h-9 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>{materialsLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => onNavigate('/student/campus/office-hours')}
            className="h-9 px-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <CalendarClock className="w-3.5 h-3.5" />
            <span>{officeHrsLabel}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

