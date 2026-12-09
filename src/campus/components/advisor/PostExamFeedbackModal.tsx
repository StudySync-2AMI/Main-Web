import React, { useState } from 'react';
import { Star, X } from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';
import { useAppDispatch, useAppSelector } from '../../../store/hooks';
import {
  addPostExamFeedback,
  ExamFeedbackPhase,
} from '../../../store/slices/feedbackSlice';
import { CustomSelect } from '../../../shared/ui/CustomSelect';

interface PostExamFeedbackModalProps {
  initialCourseCode?: string;
  initialDoctor?: string;
  onClose: () => void;
  onSubmitted: () => void;
}

export const PostExamFeedbackModal: React.FC<PostExamFeedbackModalProps> = ({
  initialCourseCode = 'CS301',
  initialDoctor = 'Prof. Dr. Ahmed Mansour',
  onClose,
  onSubmitted,
}) => {
  const { t } = useTranslation('campus');
  const dispatch = useAppDispatch();
  const existingFeedback = useAppSelector((s) => s.feedback.items);

  const [courseCode, setCourseCode] = useState(initialCourseCode);
  const [doctorName, setDoctorName] = useState(initialDoctor);
  const [phase, setPhase] = useState<ExamFeedbackPhase>('midterm');
  const [difficulty, setDifficulty] = useState(3);
  const [doctorStrictness, setDoctorStrictness] = useState(3);
  const [gpaEase, setGpaEase] = useState(4);
  const [advice, setAdvice] = useState('');
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const normalizedCode = courseCode.trim().toUpperCase();
    const isDup = existingFeedback.some(
      (f) => f.courseCode === normalizedCode && f.phase === phase
    );
    if (isDup) {
      setError(t('ui.campus_components_Advisor.duplicate_feedback_error'));
      return;
    }
    dispatch(
      addPostExamFeedback({
        courseCode: normalizedCode,
        phase,
        doctorName: doctorName.trim() || 'Course Instructor',
        difficulty,
        doctorStrictness,
        gpaEase,
        advice: advice.trim(),
      })
    );
    onSubmitted();
    onClose();
  };

  const RatingRow = ({
    label,
    value,
    onChange,
  }: {
    label: string;
    value: number;
    onChange: (n: number) => void;
  }) => (
    <div className="flex items-center justify-between gap-3">
      <span className="font-semibold text-slate-700">{label}</span>
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            onClick={() => onChange(n)}
            className={`w-7 h-7 rounded-lg font-mono font-bold text-xs border cursor-pointer ${
              n <= value
                ? 'bg-amber-100 text-amber-900 border-amber-300'
                : 'bg-slate-50 text-slate-400 border-slate-200'
            }`}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-amber-500" />
            <h3 className="text-sm font-bold text-slate-900">
              {t('ui.campus_components_Advisor.post_exam_title')}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {t('ui.campus_components_JoinCourse.code_label')}
              </label>
              <input
                type="text"
                required
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase text-xs"
              />
            </div>

            <div>
              <label className="block font-semibold text-slate-700 mb-1">
                {t('ui.campus_components_Advisor.exam_phase')}
              </label>
              <CustomSelect
                value={phase}
                onChange={(val) => {
                  setPhase(val as ExamFeedbackPhase);
                  setError(null);
                }}
                buttonClassName="bg-slate-50"
                options={[
                  { value: 'quiz', label: 'Quiz' },
                  { value: 'midterm', label: 'Midterm' },
                  { value: 'practical', label: 'Practical' },
                  { value: 'oral', label: 'Oral' },
                  { value: 'final_exam', label: 'Final Exam' },
                ]}
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              {t('ui.campus_components_Advisor.doctor_name')}
            </label>
            <input
              type="text"
              value={doctorName}
              onChange={(e) => setDoctorName(e.target.value)}
              className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <RatingRow
              label={t('ui.faculty_pages_AnalyticsPage.difficulty')}
              value={difficulty}
              onChange={setDifficulty}
            />
            <RatingRow
              label={t('ui.faculty_pages_AnalyticsPage.strictness')}
              value={doctorStrictness}
              onChange={setDoctorStrictness}
            />
            <RatingRow
              label={t('ui.faculty_pages_AnalyticsPage.gpa_ease')}
              value={gpaEase}
              onChange={setGpaEase}
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              {t('ui.campus_components_Advisor.advice_label')}
            </label>
            <textarea
              rows={2}
              value={advice}
              onChange={(e) => setAdvice(e.target.value)}
              placeholder={t('ui.campus_components_Advisor.advice_placeholder')}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs"
            />
          </div>

          {error && <p className="text-rose-600 font-semibold">{error}</p>}

          <div className="flex justify-end gap-2 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-slate-600 font-semibold cursor-pointer"
            >
              {t('ui.campus_components_Vault.cancel')}
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold cursor-pointer"
            >
              {t('ui.campus_components_Advisor.submit_feedback')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

