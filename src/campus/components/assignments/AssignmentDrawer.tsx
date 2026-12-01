import { useSharedLanguage } from '../../../shared/LanguageContext';
import React from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Paperclip,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { CourseTeam, SubmissionMode } from '../../../shared/types/core';
import { AssignmentItem } from './assignmentsData';
import { TeamGateBox } from './TeamGateBox';

interface AssignmentDrawerProps {
  selectedAssignment: AssignmentItem | null;
  onClose: () => void;
  isAr: boolean;
  activeTeam?: CourseTeam;
  onCreateTeam: (courseCode: string) => void;
  onJoinTeam: (courseCode: string, rawCode: string) => void;
  onCopyInvite: (inviteCode: string) => void;
  onNotify: (msg: string) => void;
  submissionMode: SubmissionMode;
  setSubmissionMode: (m: SubmissionMode) => void;
  modeMeta: Record<
    SubmissionMode,
    { label: string; icon: React.ComponentType<{ className?: string }> }
  >;
  linkInput: string;
  setLinkInput: (v: string) => void;
  selectedFileName: string;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  writtenText: string;
  setWrittenText: (v: string) => void;
  studentNote: string;
  setStudentNote: (v: string) => void;
  isEditingSubmission: boolean;
  setIsEditingSubmission: (v: boolean) => void;
  canSubmitCurrentMode: () => boolean;
  onConfirmSubmit: (e: React.FormEvent) => void;
}

export const AssignmentDrawer: React.FC<AssignmentDrawerProps> = ({
  selectedAssignment,
  onClose,
  isAr,
  activeTeam,
  onCreateTeam,
  onJoinTeam,
  onCopyInvite,
  onNotify,
  submissionMode,
  setSubmissionMode,
  modeMeta,
  linkInput,
  setLinkInput,
  selectedFileName,
  onFileChange,
  writtenText,
  setWrittenText,
  studentNote,
  setStudentNote,
  isEditingSubmission,
  setIsEditingSubmission,
  canSubmitCurrentMode,
  onConfirmSubmit,
}) => {
  const { t } = useSharedLanguage();
  if (!selectedAssignment) return null;

  const isLockedByTeam =
    Boolean(selectedAssignment.isTeam && selectedAssignment.teamRequired && !activeTeam);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-3 shrink-0 bg-slate-50/70">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                {selectedAssignment.courseCode}
              </span>
              <span className="text-xs font-medium text-slate-500">
                {selectedAssignment.courseName}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 mt-1.5 leading-snug">
              {isAr ? selectedAssignment.titleAr : selectedAssignment.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close drawer"
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="text-slate-500 block">{t('ui.campus_components_assignments_AssignmentDrawer.deadline')}</span>
              <span className="font-bold text-slate-900 mt-0.5 block">
                {selectedAssignment.dueDate}
              </span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200/80">
              <span className="text-slate-500 block">{t('ui.campus_components_assignments_AssignmentDrawer.late_policy')}</span>
              <span className="font-bold text-slate-900 mt-0.5 block">
                {isAr ? selectedAssignment.latePolicyAr : selectedAssignment.latePolicy}
              </span>
            </div>
          </div>

          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('ui.campus_components_assignments_AssignmentDrawer.instructions')}
            </h3>
            <p className="text-sm text-slate-700 leading-relaxed">
              {isAr ? selectedAssignment.descriptionAr : selectedAssignment.description}
            </p>
          </div>

          {selectedAssignment.attachments.length > 0 && (
            <div className="space-y-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('ui.campus_components_assignments_AssignmentDrawer.materials_templates')}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {selectedAssignment.attachments.map((att) => (
                  <button
                    key={att.name}
                    type="button"
                    onClick={() =>
                      onNotify(t('ui.campus_components_assignments_AssignmentDrawer.downloading', { v0: att.name }))
                    }
                    className="p-2.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 flex items-center justify-between gap-2 text-left rtl:text-right cursor-pointer transition-colors"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                      <div className="min-w-0">
                        <span className="text-xs font-semibold text-slate-800 block truncate">
                          {att.name}
                        </span>
                        <span className="text-[10px] text-slate-400">{att.size}</span>
                      </div>
                    </div>
                    <Download className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('ui.campus_components_assignments_AssignmentDrawer.grading_rubric')}
              </h3>
              <span className="text-xs font-bold text-slate-700">
                {selectedAssignment.score !== undefined
                  ? `${selectedAssignment.score} / ${selectedAssignment.maxPoints} pts`
                  : `${selectedAssignment.maxPoints} pts total`}
              </span>
            </div>
            <div className="border border-slate-200 rounded-xl divide-y divide-slate-100 overflow-hidden">
              {selectedAssignment.rubric.map((r, i) => (
                <div
                  key={i}
                  className="px-3.5 py-2.5 flex items-center justify-between text-xs bg-white"
                >
                  <span className="font-medium text-slate-700">
                    {isAr ? r.criterionAr : r.criterion}
                  </span>
                  <span className="font-mono font-bold text-slate-900">
                    {r.earned !== undefined ? `${r.earned} / ${r.max}` : `${r.max} pts`}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {selectedAssignment.feedback && (
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-800">
                <Sparkles className="w-3.5 h-3.5" />
                <span>
                  {t('ui.campus_components_assignments_AssignmentDrawer.feedback_from', { v0: selectedAssignment.gradedBy || selectedAssignment.taName })}
                </span>
              </div>
              <p className="text-xs text-emerald-900 leading-relaxed">
                {selectedAssignment.feedback}
              </p>
            </div>
          )}

          {selectedAssignment.isTeam && (
            <TeamGateBox
              courseCode={selectedAssignment.courseCode}
              minTeamSize={selectedAssignment.minTeamSize}
              maxTeamSize={selectedAssignment.maxTeamSize}
              activeTeam={activeTeam}
              isAr={isAr}
              onCreateTeam={onCreateTeam}
              onJoinTeam={onJoinTeam}
              onCopyInvite={onCopyInvite}
              onNotify={onNotify}
            />
          )}

          <div className="pt-2 border-t border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('ui.campus_components_assignments_AssignmentDrawer.your_submission')}
              </h3>
              {selectedAssignment.status === 'submitted' && !isEditingSubmission && (
                <button
                  type="button"
                  onClick={() => setIsEditingSubmission(true)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:text-blue-700 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>{t('ui.campus_components_assignments_AssignmentDrawer.resubmit')}</span>
                </button>
              )}
            </div>

            {isLockedByTeam ? (
              <p className="text-xs text-slate-500 py-2">
                {t('ui.campus_components_assignments_AssignmentDrawer.create_or_join_a_team_above_to_u')}
              </p>
            ) : selectedAssignment.submissionRef && !isEditingSubmission ? (
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 min-w-0">
                    <Paperclip className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="text-xs font-mono font-semibold text-slate-900 truncate">
                      {selectedAssignment.submissionRef}
                    </span>
                  </div>
                  {selectedAssignment.submittedAt && (
                    <span className="text-[11px] text-slate-500 shrink-0">
                      {selectedAssignment.submittedAt}
                    </span>
                  )}
                </div>
                {selectedAssignment.writtenText && (
                  <p className="text-xs text-slate-700 bg-white p-3 rounded-lg border border-slate-200 whitespace-pre-wrap">
                    {selectedAssignment.writtenText}
                  </p>
                )}
                {selectedAssignment.studentNote && (
                  <p className="text-xs text-slate-600 italic">
                    “{selectedAssignment.studentNote}”
                  </p>
                )}
              </div>
            ) : selectedAssignment.status !== 'graded' ? (
              <form onSubmit={onConfirmSubmit} className="space-y-3">
                {selectedAssignment.allowedModes.length > 1 && (
                  <div
                    className="grid gap-1 p-1 bg-slate-100 rounded-xl text-xs font-semibold"
                    style={{
                      gridTemplateColumns: `repeat(${selectedAssignment.allowedModes.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {selectedAssignment.allowedModes.map((mode) => {
                      const meta = modeMeta[mode];
                      const Icon = meta.icon;
                      return (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setSubmissionMode(mode)}
                          className={`py-2 px-2 rounded-lg flex items-center justify-center gap-1.5 cursor-pointer ${
                            submissionMode === mode
                              ? 'bg-white text-slate-900 shadow-2xs font-bold'
                              : 'text-slate-600'
                          }`}
                        >
                          <Icon className="w-3.5 h-3.5 shrink-0" />
                          <span className="truncate">{meta.label}</span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {submissionMode === 'file' && (
                  <label className="block border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-5 text-center cursor-pointer bg-slate-50/70 hover:bg-blue-50/30 transition-colors">
                    <input type="file" onChange={onFileChange} className="sr-only" />
                    <Upload className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                    <p className="text-xs font-bold text-slate-800">
                      {selectedFileName
                        ? selectedFileName
                        : t('ui.campus_components_assignments_AssignmentDrawer.click_to_attach_any_file_pdf_doc')}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {t('ui.campus_components_assignments_AssignmentDrawer.max_file_size_50_mb')}
                    </p>
                  </label>
                )}

                {submissionMode === 'link' && (
                  <input
                    type="url"
                    required
                    value={linkInput}
                    onChange={(e) => setLinkInput(e.target.value)}
                    placeholder={
                      t('ui.campus_components_assignments_AssignmentDrawer.https_drive_google_com_drive_fig')
                    }
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                )}

                {submissionMode === 'text' && (
                  <textarea
                    rows={5}
                    required
                    value={writtenText}
                    onChange={(e) => setWrittenText(e.target.value)}
                    placeholder={
                      t('ui.campus_components_assignments_AssignmentDrawer.write_your_essay_case_brief_or_s')
                    }
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                )}

                {submissionMode === 'in_person' && (
                  <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 space-y-1">
                    <p className="font-bold">
                      {t('ui.campus_components_assignments_AssignmentDrawer.in_person_practical_check_off')}
                    </p>
                    <p className="text-blue-800">
                      {t('ui.campus_components_assignments_AssignmentDrawer.confirm_readiness_to_notify_your')}
                    </p>
                  </div>
                )}

                <textarea
                  rows={2}
                  value={studentNote}
                  onChange={(e) => setStudentNote(e.target.value)}
                  placeholder={
                    t('ui.campus_components_assignments_AssignmentDrawer.optional_note_for_your_ta_profes')
                  }
                  className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500 resize-none"
                />

                <div className="flex items-center gap-2">
                  {isEditingSubmission && selectedAssignment.status === 'submitted' && (
                    <button
                      type="button"
                      onClick={() => setIsEditingSubmission(false)}
                      className="h-10 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold cursor-pointer"
                    >
                      {t('ui.campus_components_assignments_AssignmentDrawer.cancel')}
                    </button>
                  )}
                  <button
                    type="submit"
                    disabled={!canSubmitCurrentMode()}
                    className="flex-1 h-10 px-4 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>
                      {selectedAssignment.status === 'submitted'
                        ? t('ui.campus_components_assignments_AssignmentDrawer.update_submission')
                        : t('ui.campus_components_assignments_AssignmentDrawer.submit_work')}
                    </span>
                  </button>
                </div>
              </form>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

