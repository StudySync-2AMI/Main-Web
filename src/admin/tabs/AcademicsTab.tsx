import React, { useState } from 'react';
import { TimetableBlock } from '../../campus/types/campusLife';
import { AdminCourseRow, AdminRoomRow, NotifyFn } from '../types';
import { BookOpen, Building2, Calendar, Check, Edit3, Plus, Trash2 } from 'lucide-react';

interface AcademicsTabProps {
  courses: AdminCourseRow[];
  setCourses: React.Dispatch<React.SetStateAction<AdminCourseRow[]>>;
  rooms: AdminRoomRow[];
  setRooms: React.Dispatch<React.SetStateAction<AdminRoomRow[]>>;
  timetable: TimetableBlock[];
  setTimetable: React.Dispatch<React.SetStateAction<TimetableBlock[]>>;
  notify: NotifyFn;
}

export const AcademicsTab: React.FC<AcademicsTabProps> = ({
  courses,
  setCourses,
  rooms,
  setRooms,
  timetable,
  setTimetable,
  notify,
}) => {
  const [editingCourseCode, setEditingCourseCode] = useState<string | null>(null);
  const [showAddCourse, setShowAddCourse] = useState(false);
  const [newCourseCode, setNewCourseCode] = useState('');
  const [newCourseTitle, setNewCourseTitle] = useState('');
  const [newCourseDoctor, setNewCourseDoctor] = useState('Prof. Dr. Ahmed Mansour');

  const [newRoomName, setNewRoomName] = useState('');
  const [newRoomBuilding, setNewRoomBuilding] = useState('Building A');
  const [newRoomCap, setNewRoomCap] = useState(40);

  const handleAddCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCourseCode.trim() || !newCourseTitle.trim()) return;
    const code = newCourseCode.trim().toUpperCase();
    const created: AdminCourseRow = {
      code,
      title: newCourseTitle.trim(),
      department: 'Computer Science',
      doctor: newCourseDoctor.trim(),
      ta: 'Eng. Sarah Nabil',
      semester: 'Fall 2026',
      capacity: 120,
    };
    setCourses((prev) => [created, ...prev]);
    setNewCourseCode('');
    setNewCourseTitle('');
    setShowAddCourse(false);
    notify(`Added course ${code}`, `Created course ${code} — ${created.title}`);
  };

  const handleAddRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomName.trim()) return;
    const created: AdminRoomRow = {
      id: 'rm-' + Date.now(),
      name: newRoomName.trim(),
      building: newRoomBuilding,
      capacity: Math.max(5, newRoomCap),
      type: 'Lab',
      status: 'available',
    };
    setRooms((prev) => [created, ...prev]);
    setNewRoomName('');
    notify(`Added room ${created.name}`, `Added room ${created.name} (${created.building})`);
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-blue-600" />
              <span>Courses Registry</span>
            </h2>
            <button
              type="button"
              onClick={() => setShowAddCourse((v) => !v)}
              className="h-8 px-3 rounded-lg bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Course</span>
            </button>
          </div>

          {showAddCourse && (
            <form onSubmit={handleAddCourse} className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={newCourseCode}
                  onChange={(e) => setNewCourseCode(e.target.value)}
                  placeholder="CS405"
                  className="h-8 px-2.5 bg-white border border-slate-200 rounded-lg font-mono"
                />
                <input
                  type="text"
                  required
                  value={newCourseTitle}
                  onChange={(e) => setNewCourseTitle(e.target.value)}
                  placeholder="Course title"
                  className="col-span-2 h-8 px-2.5 bg-white border border-slate-200 rounded-lg"
                />
              </div>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={newCourseDoctor}
                  onChange={(e) => setNewCourseDoctor(e.target.value)}
                  placeholder="Instructor"
                  className="flex-1 h-8 px-2.5 bg-white border border-slate-200 rounded-lg"
                />
                <button type="submit" className="h-8 px-3 bg-emerald-600 text-white rounded-lg font-bold cursor-pointer">
                  Save
                </button>
              </div>
            </form>
          )}

          <div className="divide-y divide-slate-100">
            {courses.map((c) => {
              const isEditing = editingCourseCode === c.code;
              return (
                <div key={c.code} className="py-3 flex items-start justify-between gap-2">
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                        {c.code}
                      </span>
                      {isEditing ? (
                        <input
                          type="text"
                          value={c.title}
                          onChange={(e) =>
                            setCourses((prev) =>
                              prev.map((r) => (r.code === c.code ? { ...r, title: e.target.value } : r))
                            )
                          }
                          className="flex-1 h-7 px-2 border border-slate-300 rounded text-xs font-bold"
                        />
                      ) : (
                        <span className="text-xs font-bold text-slate-900 truncate">{c.title}</span>
                      )}
                    </div>
                    {isEditing ? (
                      <div className="grid grid-cols-2 gap-2 mt-2 text-xs">
                        <input
                          type="text"
                          value={c.doctor}
                          onChange={(e) =>
                            setCourses((prev) =>
                              prev.map((r) => (r.code === c.code ? { ...r, doctor: e.target.value } : r))
                            )
                          }
                          className="h-7 px-2 border border-slate-300 rounded"
                        />
                        <input
                          type="text"
                          value={c.ta}
                          onChange={(e) =>
                            setCourses((prev) =>
                              prev.map((r) => (r.code === c.code ? { ...r, ta: e.target.value } : r))
                            )
                          }
                          className="h-7 px-2 border border-slate-300 rounded"
                        />
                      </div>
                    ) : (
                      <p className="text-[11px] text-slate-500 mt-1">
                        {c.doctor} • {c.ta} • Cap {c.capacity}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        if (isEditing) {
                          setEditingCourseCode(null);
                          notify(`Saved ${c.code}`, `Edited course ${c.code}`);
                        } else {
                          setEditingCourseCode(c.code);
                        }
                      }}
                      className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                    >
                      {isEditing ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Edit3 className="w-3.5 h-3.5" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setCourses((prev) => prev.filter((r) => r.code !== c.code));
                        notify(`Removed ${c.code}`, `Deleted course ${c.code}`);
                      }}
                      className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-4 shadow-2xs">
          <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Building2 className="w-4 h-4 text-teal-600" />
            <span>Rooms & Labs</span>
          </h2>
          <form onSubmit={handleAddRoom} className="flex flex-wrap gap-2 text-xs">
            <input
              type="text"
              required
              value={newRoomName}
              onChange={(e) => setNewRoomName(e.target.value)}
              placeholder="Room / Lab name"
              className="flex-1 min-w-[140px] h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
            />
            <input
              type="text"
              value={newRoomBuilding}
              onChange={(e) => setNewRoomBuilding(e.target.value)}
              placeholder="Building"
              className="w-28 h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl"
            />
            <input
              type="number"
              min={5}
              value={newRoomCap}
              onChange={(e) => setNewRoomCap(Number(e.target.value))}
              className="w-16 h-9 px-2 bg-slate-50 border border-slate-200 rounded-xl text-center"
            />
            <button type="submit" className="h-9 px-3.5 bg-slate-900 text-white rounded-xl font-bold cursor-pointer">
              Add
            </button>
          </form>
          <div className="divide-y divide-slate-100">
            {rooms.map((rm) => (
              <div key={rm.id} className="py-3 flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-bold text-slate-900">{rm.name}</p>
                  <p className="text-[11px] text-slate-500">
                    {rm.building} • {rm.type} • {rm.capacity} seats
                  </p>
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const next = rm.status === 'available' ? 'maintenance' : 'available';
                      setRooms((prev) => prev.map((r) => (r.id === rm.id ? { ...r, status: next } : r)));
                      notify(`${rm.name}: ${next}`, `Set ${rm.name} to ${next}`);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                      rm.status === 'available'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-amber-50 text-amber-800 border-amber-200'
                    }`}
                  >
                    {rm.status === 'available' ? 'Available' : 'Maintenance'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setRooms((prev) => prev.filter((r) => r.id !== rm.id));
                      notify(`Removed ${rm.name}`, `Removed room ${rm.name}`);
                    }}
                    className="p-1.5 rounded-lg text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-violet-600" />
          <span>Master Timetable Blocks</span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {timetable.map((tb) => (
            <div key={tb.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 flex items-start justify-between gap-2 text-xs">
              <div className="min-w-0">
                <span className="font-mono font-bold text-[10px] bg-white border border-slate-200 px-1.5 py-0.5 rounded">
                  {tb.courseCode}
                </span>
                <p className="font-bold text-slate-900 mt-1 truncate">{tb.courseName}</p>
                <p className="text-[11px] text-slate-500">
                  {tb.day} • {tb.startTime}–{tb.endTime} • {tb.hall}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setTimetable((prev) => prev.filter((x) => x.id !== tb.id));
                  notify(`Removed ${tb.courseCode} slot`, `Removed timetable slot ${tb.courseCode} (${tb.day} ${tb.startTime})`);
                }}
                className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

