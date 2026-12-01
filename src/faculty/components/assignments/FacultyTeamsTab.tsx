import { useSharedLanguage } from '../../../shared/LanguageContext';
import React from 'react';
import { Lock, Shuffle, Unlock, X } from 'lucide-react';

export interface TeamMemberItem {
  id: string;
  name: string;
  studentId: string;
}

export interface CourseTeamRecord {
  id: string;
  courseCode: string;
  name: string;
  inviteCode: string;
  maxSize: number;
  isLocked: boolean;
  members: TeamMemberItem[];
}

export interface UnassignedStudent {
  id: string;
  name: string;
  studentId: string;
  courseCode: string;
}

interface FacultyTeamsTabProps {
  courseFilter: string;
  setCourseFilter: (code: string) => void;
  courseCatalog: { code: string; name: string }[];
  facultyTeams: CourseTeamRecord[];
  unassigned: UnassignedStudent[];
  isAr: boolean;
  onToggleLock: (teamId: string) => void;
  onAssignStudent: (studentId: string, teamId: string) => void;
  onRemoveMember: (teamId: string, member: TeamMemberItem) => void;
  onAutoPair: () => void;
}

export const FacultyTeamsTab: React.FC<FacultyTeamsTabProps> = ({
  courseFilter,
  setCourseFilter,
  courseCatalog,
  facultyTeams,
  unassigned,
  isAr,
  onToggleLock,
  onAssignStudent,
  onRemoveMember,
  onAutoPair,
}) => {
  const { t } = useSharedLanguage();
  const visibleTeams = facultyTeams.filter(
    (t) => courseFilter === 'ALL' || t.courseCode === courseFilter
  );
  const visibleUnassigned = unassigned.filter(
    (u) => courseFilter === 'ALL' || u.courseCode === courseFilter
  );

  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex items-center gap-2 text-xs">
          <select
            value={courseFilter}
            onChange={(e) => setCourseFilter(e.target.value)}
            className="h-9 font-semibold bg-slate-50 border border-slate-200 rounded-xl px-3 text-slate-800"
          >
            <option value="ALL">{t('ui.faculty_components_assignments_FacultyTeamsTab.all_courses')}</option>
            {courseCatalog.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code}
              </option>
            ))}
          </select>
          <span className="text-slate-500 font-medium">
            {t('ui.faculty_components_assignments_FacultyTeamsTab.active_teams', { v0: visibleTeams.length })}
          </span>
        </div>

        <button
          type="button"
          onClick={onAutoPair}
          disabled={visibleUnassigned.length === 0}
          className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-40 text-white text-xs font-semibold cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          <span>{t('ui.faculty_components_assignments_FacultyTeamsTab.auto_pair_unassigned')}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {visibleTeams.map((team) => {
          const availableForCourse = unassigned.filter((u) => u.courseCode === team.courseCode);
          return (
            <div
              key={team.id}
              className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                    {team.courseCode}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">{team.name}</h3>
                  <span className="text-[11px] font-mono text-slate-400">{team.inviteCode}</span>
                </div>

                <button
                  type="button"
                  onClick={() => onToggleLock(team.id)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer ${
                    team.isLocked
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {team.isLocked ? (
                    <>
                      <Lock className="w-3 h-3" />
                      <span>{t('ui.faculty_components_assignments_FacultyTeamsTab.locked')}</span>
                    </>
                  ) : (
                    <>
                      <Unlock className="w-3 h-3" />
                      <span>{t('ui.faculty_components_assignments_FacultyTeamsTab.unlocked')}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="divide-y divide-slate-100 border border-slate-100 rounded-xl overflow-hidden">
                {team.members.map((m) => (
                  <div
                    key={m.id}
                    className="px-3 py-2 bg-slate-50/50 flex items-center justify-between text-xs"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-slate-800">{m.name}</span>
                      <span className="font-mono text-[11px] text-slate-400">#{m.studentId}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveMember(team.id, m)}
                      title={t('ui.faculty_components_assignments_FacultyTeamsTab.remove_from_team')}
                      className="text-slate-400 hover:text-rose-600 p-1 rounded cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between gap-2 pt-1 text-xs">
                <span className="text-[11px] text-slate-500 font-medium">
                  {team.members.length} / {team.maxSize} {t('ui.faculty_components_assignments_FacultyTeamsTab.members')}
                </span>

                {team.members.length < team.maxSize && availableForCourse.length > 0 && (
                  <select
                    defaultValue=""
                    onChange={(e) => {
                      if (e.target.value) {
                        onAssignStudent(e.target.value, team.id);
                        e.target.value = '';
                      }
                    }}
                    className="h-8 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-[11px] font-semibold text-slate-700 cursor-pointer"
                  >
                    <option value="">
                      {t('ui.faculty_components_assignments_FacultyTeamsTab.add_unassigned_student')}
                    </option>
                    {availableForCourse.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.name} (#{u.studentId})
                      </option>
                    ))}
                  </select>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {visibleUnassigned.length > 0 && (
        <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-2xs">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {t('ui.faculty_components_assignments_FacultyTeamsTab.unassigned_students')}
          </h3>
          <div className="flex flex-wrap gap-2">
            {visibleUnassigned.map((u) => (
              <div
                key={u.id}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-xs"
              >
                <span className="font-mono font-bold text-[10px] text-amber-800">
                  {u.courseCode}
                </span>
                <span className="font-semibold text-slate-800">{u.name}</span>
                <span className="font-mono text-[11px] text-slate-500">#{u.studentId}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

