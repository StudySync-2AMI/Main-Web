import { useSharedLanguage } from '../../../shared/LanguageContext';
import React from 'react';
import { X } from 'lucide-react';
import { AssignmentType, SubmissionMode } from '../../../shared/types/core';
import { COURSE_CATALOG } from './facultyAssignmentsData';

interface CreateAssignmentFormProps {
  isAr: boolean;
  newCourse: string;
  setNewCourse: (val: string) => void;
  newType: AssignmentType;
  setNewType: (val: AssignmentType) => void;
  newPoints: number;
  setNewPoints: (val: number) => void;
  newTitle: string;
  setNewTitle: (val: string) => void;
  newDue: string;
  setNewDue: (val: string) => void;
  newModes: SubmissionMode[];
  toggleMode: (mode: SubmissionMode) => void;
  newIsTeam: boolean;
  setNewIsTeam: (val: boolean) => void;
  newTeamRequired: boolean;
  setNewTeamRequired: (val: boolean) => void;
  newMinTeam: number;
  setNewMinTeam: (val: number) => void;
  newMaxTeam: number;
  setNewMaxTeam: (val: number) => void;
  newDesc: string;
  setNewDesc: (val: string) => void;
  newLatePolicy: string;
  setNewLatePolicy: (val: string) => void;
  onClose: () => void;
  onSubmit: (e: React.FormEvent) => void;
}

export const CreateAssignmentForm: React.FC<CreateAssignmentFormProps> = ({
  isAr,
  newCourse,
  setNewCourse,
  newType,
  setNewType,
  newPoints,
  setNewPoints,
  newTitle,
  setNewTitle,
  newDue,
  setNewDue,
  newModes,
  toggleMode,
  newIsTeam,
  setNewIsTeam,
  newTeamRequired,
  setNewTeamRequired,
  newMinTeam,
  setNewMinTeam,
  newMaxTeam,
  setNewMaxTeam,
  newDesc,
  setNewDesc,
  newLatePolicy,
  setNewLatePolicy,
  onClose,
  onSubmit,
}) => {
  const { t } = useSharedLanguage();
  return (
    <form
      onSubmit={onSubmit}
      className="bg-white border border-blue-200 rounded-2xl p-5 shadow-sm space-y-4"
    >
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <h2 className="text-sm font-extrabold text-slate-900">
          {t('ui.faculty_components_assignments_CreateAssignmentForm.create_publish_assignment')}
        </h2>
        <button
          type="button"
          onClick={onClose}
          className="text-slate-400 hover:text-slate-700 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <label className="block font-bold text-slate-700 mb-1">
            {t('ui.faculty_components_assignments_CreateAssignmentForm.course')}
          </label>
          <select
            value={newCourse}
            onChange={(e) => setNewCourse(e.target.value)}
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
          >
            {COURSE_CATALOG.map((c) => (
              <option key={c.code} value={c.code}>
                {c.code} — {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">
            {t('ui.faculty_components_assignments_CreateAssignmentForm.type')}
          </label>
          <select
            value={newType}
            onChange={(e) => setNewType(e.target.value as AssignmentType)}
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
          >
            <option value="assignment">Assignment</option>
            <option value="essay">Essay / Case Study</option>
            <option value="lab">Lab / Practical</option>
            <option value="project">Project / Studio</option>
            <option value="presentation">Presentation / Oral</option>
          </select>
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">
            {t('ui.faculty_components_assignments_CreateAssignmentForm.max_points')}
          </label>
          <input
            type="number"
            min={1}
            max={100}
            value={newPoints}
            onChange={(e) => setNewPoints(Number(e.target.value))}
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="sm:col-span-2">
          <label className="block font-bold text-slate-700 mb-1">
            {t('ui.faculty_components_assignments_CreateAssignmentForm.assignment_title')}
          </label>
          <input
            type="text"
            required
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder={
              t('ui.faculty_components_assignments_CreateAssignmentForm.e_g_case_study_3_lab_report_or_p')
            }
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">
            {t('ui.faculty_components_assignments_CreateAssignmentForm.deadline')}
          </label>
          <input
            type="text"
            value={newDue}
            onChange={(e) => setNewDue(e.target.value)}
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
          />
        </div>
      </div>

      <div className="space-y-1.5 text-xs">
        <span className="block font-bold text-slate-700">
          {t('ui.faculty_components_assignments_CreateAssignmentForm.allowed_submission_formats')}
        </span>
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: 'file', label: t('ui.faculty_components_assignments_CreateAssignmentForm.file_upload') },
              { id: 'link', label: t('ui.faculty_components_assignments_CreateAssignmentForm.external_link') },
              { id: 'text', label: t('ui.faculty_components_assignments_CreateAssignmentForm.written_text') },
              { id: 'in_person', label: t('ui.faculty_components_assignments_CreateAssignmentForm.in_person_check_off') },
            ] as const
          ).map((m) => {
            const active = newModes.includes(m.id);
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => toggleMode(m.id)}
                className={`px-3 py-1.5 rounded-lg border font-semibold cursor-pointer ${
                  active
                    ? 'bg-blue-50 text-blue-700 border-blue-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {m.label}
              </button>
            );
          })}
          <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 bg-slate-50 font-semibold text-slate-700 cursor-pointer ml-auto">
            <input
              type="checkbox"
              checked={newIsTeam}
              onChange={(e) => setNewIsTeam(e.target.checked)}
              className="rounded border-slate-300 text-blue-600"
            />
            <span>{t('ui.faculty_components_assignments_CreateAssignmentForm.team_group_work')}</span>
          </label>
        </div>

        {newIsTeam && (
          <div className="mt-2.5 p-3 rounded-xl bg-violet-50/70 border border-violet-200 flex flex-wrap items-center gap-3">
            <label className="inline-flex items-center gap-1.5 font-semibold text-violet-900 cursor-pointer">
              <input
                type="checkbox"
                checked={newTeamRequired}
                onChange={(e) => setNewTeamRequired(e.target.checked)}
                className="rounded border-violet-300 text-violet-600"
              />
              <span>
                {t('ui.faculty_components_assignments_CreateAssignmentForm.team_required_obligated')}
              </span>
            </label>
            <div className="flex items-center gap-1.5 ml-auto text-violet-900 font-semibold">
              <span>{t('ui.faculty_components_assignments_CreateAssignmentForm.team_size')}</span>
              <input
                type="number"
                min={2}
                max={newMaxTeam}
                value={newMinTeam}
                onChange={(e) => setNewMinTeam(Number(e.target.value))}
                className="w-12 h-7 px-2 bg-white border border-violet-200 rounded-lg text-center"
              />
              <span>–</span>
              <input
                type="number"
                min={newMinTeam}
                max={10}
                value={newMaxTeam}
                onChange={(e) => setNewMaxTeam(Number(e.target.value))}
                className="w-12 h-7 px-2 bg-white border border-violet-200 rounded-lg text-center"
              />
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="sm:col-span-2">
          <textarea
            rows={2}
            value={newDesc}
            onChange={(e) => setNewDesc(e.target.value)}
            placeholder={
              t('ui.faculty_components_assignments_CreateAssignmentForm.instructions_and_expectations_fo')
            }
            className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl resize-none focus:outline-none focus:bg-white focus:border-blue-500"
          />
        </div>
        <div className="flex flex-col justify-between gap-2">
          <input
            type="text"
            value={newLatePolicy}
            onChange={(e) => setNewLatePolicy(e.target.value)}
            placeholder="Late policy"
            className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl"
          />
          <button
            type="submit"
            className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
          >
            {t('ui.faculty_components_assignments_CreateAssignmentForm.publish_assignment')}
          </button>
        </div>
      </div>
    </form>
  );
};

