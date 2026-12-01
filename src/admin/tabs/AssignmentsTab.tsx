import React from 'react';
import { AdminAssignmentRow, AdminTeamRow, NotifyFn } from '../types';
import { Trash2 } from 'lucide-react';

interface AssignmentsTabProps {
  assignments: AdminAssignmentRow[];
  setAssignments: React.Dispatch<React.SetStateAction<AdminAssignmentRow[]>>;
  teams: AdminTeamRow[];
  setTeams: React.Dispatch<React.SetStateAction<AdminTeamRow[]>>;
  notify: NotifyFn;
}

export const AssignmentsTab: React.FC<AssignmentsTabProps> = ({
  assignments,
  setAssignments,
  teams,
  setTeams,
  notify,
}) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900">Assignments Control</h2>
        <div className="divide-y divide-slate-100 text-xs">
          {assignments.map((a) => (
            <div key={a.id} className="py-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <span className="font-mono font-bold text-[10px] bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">
                  {a.courseCode}
                </span>
                <p className="font-bold text-slate-900 mt-1 truncate">{a.title}</p>
                <p className="text-[11px] text-slate-500">
                  Due: {a.dueDate} • {a.maxPoints} pts
                </p>
              </div>
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    const next = !a.teamRequired;
                    setAssignments((prev) =>
                      prev.map((r) => (r.id === a.id ? { ...r, teamRequired: next } : r))
                    );
                    notify(
                      `${a.courseCode}: Team ${next ? 'Required' : 'Optional'}`,
                      `Set ${a.title} teamRequired=${next}`
                    );
                  }}
                  className={`px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                    a.teamRequired
                      ? 'bg-violet-50 text-violet-700 border-violet-200'
                      : 'bg-slate-50 text-slate-600 border-slate-200'
                  }`}
                >
                  {a.teamRequired ? 'Team Required' : 'Individual'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAssignments((prev) => prev.filter((r) => r.id !== a.id));
                    notify('Assignment deleted', `Deleted assignment "${a.title}"`);
                  }}
                  className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
        <h2 className="text-sm font-extrabold text-slate-900">Official Course Teams</h2>
        <div className="divide-y divide-slate-100 text-xs">
          {teams.map((t) => (
            <div key={t.id} className="py-3 flex items-center justify-between gap-2">
              <div>
                <span className="font-mono font-bold text-[10px] bg-slate-100 px-1.5 py-0.5 rounded">
                  {t.courseCode}
                </span>
                <p className="font-bold text-slate-900 mt-1">{t.name}</p>
                <p className="text-[11px] text-slate-500">{t.members.join(', ')}</p>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    const next = !t.isLocked;
                    setTeams((prev) =>
                      prev.map((r) => (r.id === t.id ? { ...r, isLocked: next } : r))
                    );
                    notify(`${t.name}: ${next ? 'Locked' : 'Unlocked'}`, `${next ? 'Locked' : 'Unlocked'} ${t.name}`);
                  }}
                  className="px-2.5 py-1 rounded-lg border border-slate-200 text-[11px] font-semibold hover:bg-slate-100 cursor-pointer"
                >
                  {t.isLocked ? 'Unlock' : 'Lock'}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setTeams((prev) => prev.filter((r) => r.id !== t.id));
                    notify(`Deleted ${t.name}`, `Deleted team ${t.name}`);
                  }}
                  className="p-1.5 text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

