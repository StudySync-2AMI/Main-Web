import { useSharedLanguage } from '../../../shared/LanguageContext';
import React from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { SubmissionEntry } from './facultyAssignmentsData';

interface GradingDrawerProps {
  activeSubmission: SubmissionEntry | null;
  onClose: () => void;
  rubricScores: number[];
  setRubricScores: React.Dispatch<React.SetStateAction<number[]>>;
  feedbackDraft: string;
  setFeedbackDraft: (val: string) => void;
  totalDraftScore: number;
  graderName: string;
  onPublishGrade: (e: React.FormEvent) => void;
  isAr: boolean;
}

export const GradingDrawer: React.FC<GradingDrawerProps> = ({
  activeSubmission,
  onClose,
  rubricScores,
  setRubricScores,
  feedbackDraft,
  setFeedbackDraft,
  totalDraftScore,
  graderName,
  onPublishGrade,
  isAr,
}) => {
  const { t } = useSharedLanguage();
  if (!activeSubmission) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl bg-white h-full shadow-2xl border-l border-slate-200 flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 border-b border-slate-200 flex items-start justify-between gap-3 bg-slate-50/70">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                {activeSubmission.courseCode}
              </span>
              <span className="text-xs font-mono text-slate-500">
                #{activeSubmission.studentId}
              </span>
            </div>
            <h2 className="text-lg font-extrabold text-slate-900 mt-1">
              {activeSubmission.studentName}
            </h2>
            <p className="text-xs text-slate-500">
              {isAr ? activeSubmission.assignmentTitleAr : activeSubmission.assignmentTitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={onPublishGrade} className="flex-1 overflow-y-auto p-5 space-y-5">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">
                {t('ui.faculty_components_assignments_GradingDrawer.submitted_work')}
              </span>
              <span className="text-slate-500">{activeSubmission.submittedAt}</span>
            </div>
            <p className="text-xs font-mono font-semibold text-blue-700 break-all">
              {activeSubmission.artifact}
            </p>
            {activeSubmission.writtenText && (
              <div className="p-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-800 whitespace-pre-wrap leading-relaxed">
                {activeSubmission.writtenText}
              </div>
            )}
            {activeSubmission.studentNote && (
              <p className="text-xs text-slate-600 italic">
                Student note: “{activeSubmission.studentNote}”
              </p>
            )}
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                {t('ui.faculty_components_assignments_GradingDrawer.rubric_grading')}
              </h3>
              <span className="text-sm font-extrabold text-blue-700">
                {totalDraftScore} / {activeSubmission.maxScore} pts
              </span>
            </div>
            <div className="border border-slate-200 rounded-xl divide-y divide-slate-100">
              {activeSubmission.rubric.map((r, idx) => (
                <div key={idx} className="p-3 flex items-center justify-between gap-3 text-xs">
                  <span className="font-semibold text-slate-800">
                    {isAr ? r.criterionAr : r.criterion}
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      type="number"
                      step="0.5"
                      min={0}
                      max={r.max}
                      value={rubricScores[idx] ?? 0}
                      onChange={(e) => {
                        const val = Number(e.target.value);
                        setRubricScores((prev) => {
                          const next = [...prev];
                          next[idx] = val;
                          return next;
                        });
                      }}
                      className="w-16 h-8 px-2 text-center font-mono font-bold bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                    <span className="font-mono text-slate-500">/ {r.max}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('ui.faculty_components_assignments_GradingDrawer.feedback_to_student')}
            </label>
            <textarea
              rows={4}
              value={feedbackDraft}
              onChange={(e) => setFeedbackDraft(e.target.value)}
              placeholder={
                t('ui.faculty_components_assignments_GradingDrawer.write_constructive_feedback_on_s')
              }
              className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs leading-relaxed focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full h-11 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>
              {t('ui.faculty_components_assignments_GradingDrawer.publish_grade_as', { v0: totalDraftScore, v1: activeSubmission.maxScore, v2: graderName })}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
};

