import React from 'react';
import { Course } from '../../types/course';
import { 
  Clock, 
  MapPin, 
  User, 
  Users, 
  Check, 
  Plus, 
  Trash2, 
  Lock, 
  AlertTriangle,
  BookOpen
} from 'lucide-react';

interface CourseCardProps {
  course: Course;
  isSelected: boolean;
  hasTimeConflict?: boolean;
  onToggleSelect: (course: Course) => void;
}

export const CourseCard: React.FC<CourseCardProps> = ({
  course,
  isSelected,
  hasTimeConflict,
  onToggleSelect,
}) => {
  const isFull = course.enrolledCount >= course.totalSeats;
  const isLocked = !course.prerequisiteMet;

  return (
    <div
      className={`bg-white rounded-xl border p-4 shadow-xs transition-all flex flex-col justify-between ${
        isSelected
          ? 'border-blue-500 ring-2 ring-blue-500/20 bg-blue-50/20'
          : hasTimeConflict
          ? 'border-amber-400 bg-amber-50/10'
          : 'border-slate-200 hover:border-slate-300'
      }`}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-blue-800 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
              {course.code}
            </span>
            <span className="text-xs font-semibold text-slate-600 bg-slate-100 px-2 py-0.5 rounded">
              {course.credits} Cr. Hours
            </span>
          </div>

          <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-full">
            {course.category}
          </span>
        </div>

        {/* Course Title */}
        <h4 className="text-sm font-bold text-slate-900 mb-1 leading-snug">{course.title}</h4>
        <p className="text-xs font-medium text-slate-500 mb-3">{course.titleAr}</p>

        {/* Doctor & Instructor */}
        <div className="flex items-center gap-1.5 text-xs text-slate-600 mb-3">
          <User className="w-3.5 h-3.5 text-slate-400" />
          <span>{course.doctor}</span>
        </div>

        {/* Schedule Slots */}
        <div className="space-y-1 mb-3 bg-slate-50 p-2.5 rounded-lg border border-slate-200/60 text-xs">
          {course.schedule.map((slot, idx) => (
            <div key={idx} className="flex items-center justify-between text-slate-600">
              <div className="flex items-center gap-1.5 font-medium">
                <Clock className="w-3 h-3 text-blue-600" />
                <span>
                  {slot.day} {slot.startTime} - {slot.endTime}
                </span>
                <span className="text-[10px] text-slate-400">({slot.type})</span>
              </div>
              <span className="text-[11px] text-slate-500 font-semibold">{slot.hall}</span>
            </div>
          ))}
        </div>

        {/* Prerequisite & Seat Indicators */}
        <div className="space-y-2 mb-4">
          {isLocked && (
            <div className="flex items-center gap-1.5 text-xs text-rose-700 bg-rose-50 border border-rose-200 px-2.5 py-1.5 rounded-lg">
              <Lock className="w-3.5 h-3.5 shrink-0 text-rose-600" />
              <span>
                Prerequisite Not Met: Requires{' '}
                <strong className="underline">{course.prerequisites.join(', ')}</strong>
              </span>
            </div>
          )}

          {hasTimeConflict && !isSelected && (
            <div className="flex items-center gap-1.5 text-xs text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-lg">
              <AlertTriangle className="w-3.5 h-3.5 shrink-0 text-amber-600" />
              <span>Time conflict with already selected course!</span>
            </div>
          )}

          {/* Seat Capacity Bar */}
          <div>
            <div className="flex items-center justify-between text-[11px] text-slate-500 mb-1">
              <span>Class Capacity:</span>
              <span className="font-semibold text-slate-700">
                {course.enrolledCount} / {course.totalSeats} seats filled
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  isFull ? 'bg-rose-500' : 'bg-blue-600'
                }`}
                style={{ width: `${(course.enrolledCount / course.totalSeats) * 100}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Action Button */}
      <div className="pt-3 border-t border-slate-100">
        {isLocked ? (
          <button
            disabled
            className="w-full py-2 bg-slate-100 text-slate-400 text-xs font-bold rounded-lg cursor-not-allowed flex items-center justify-center gap-1.5"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Registration Locked</span>
          </button>
        ) : isSelected ? (
          <button
            onClick={() => onToggleSelect(course)}
            className="w-full py-2 bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 text-xs font-bold rounded-lg transition-colors flex items-center justify-center gap-1.5"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Drop / Remove from Cart</span>
          </button>
        ) : (
          <button
            onClick={() => onToggleSelect(course)}
            disabled={isFull}
            className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg transition-colors shadow-xs flex items-center justify-center gap-1.5 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Select for Spring 2027</span>
          </button>
        )}
      </div>
    </div>
  );
};

