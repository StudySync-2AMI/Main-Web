import React, { useMemo, useState } from 'react';
import { BookPlus, CheckCircle2, Search, X } from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';
import { useAppDispatch } from '../../../store/hooks';
import {
  DISCOVERABLE_CATALOG,
  submitJoinRequest,
} from '../../../store/slices/enrollmentSlice';
import { currentUser } from '../../data/mockData';

interface JoinCourseModalProps {
  enrolledCodes: string[];
  pendingCodes: string[];
  onClose: () => void;
  onSubmitted: (code: string) => void;
}

export const JoinCourseModal: React.FC<JoinCourseModalProps> = ({
  enrolledCodes,
  pendingCodes,
  onClose,
  onSubmitted,
}) => {
  const { t, language } = useTranslation('campus');
  const dispatch = useAppDispatch();
  const isAr = language === 'ar';

  const [codeInput, setCodeInput] = useState('');
  const [note, setNote] = useState('');
  const [error, setError] = useState<string | null>(null);

  const normalized = codeInput.trim().toUpperCase().replace(/\s+/g, '');

  const catalogMatch = useMemo(
    () =>
      normalized
        ? DISCOVERABLE_CATALOG.find((c) => c.code.toUpperCase() === normalized) || null
        : null,
    [normalized]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!normalized) {
      setError(t('ui.campus_components_JoinCourse.error_empty'));
      return;
    }
    if (enrolledCodes.includes(normalized)) {
      setError(t('ui.campus_components_JoinCourse.error_enrolled'));
      return;
    }
    if (pendingCodes.includes(normalized)) {
      setError(t('ui.campus_components_JoinCourse.error_pending'));
      return;
    }

    dispatch(
      submitJoinRequest({
        courseCode: normalized,
        studentName: currentUser.name,
        studentId: '20240042',
        note,
      })
    );
    onSubmitted(normalized);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-md w-full p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <BookPlus className="w-4 h-4 text-blue-600" />
            <h3 className="text-sm font-bold text-slate-900">
              {t('ui.campus_components_JoinCourse.modal_title')}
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
          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              {t('ui.campus_components_JoinCourse.code_label')}
            </label>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={codeInput}
                onChange={(e) => {
                  setCodeInput(e.target.value);
                  setError(null);
                }}
                placeholder="AI301, SEC204, CLOUD310..."
                className="w-full h-9 pl-8 pr-3 rtl:pr-8 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl font-mono uppercase text-xs focus:outline-none focus:bg-white focus:border-blue-500"
              />
            </div>
            <div className="flex flex-wrap gap-1.5 mt-2">
              {DISCOVERABLE_CATALOG.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => {
                    setCodeInput(c.code);
                    setError(null);
                  }}
                  className="px-2 py-0.5 rounded bg-slate-100 hover:bg-blue-50 text-slate-700 hover:text-blue-700 font-mono text-[11px] font-semibold cursor-pointer"
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          {catalogMatch && (
            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono font-bold text-blue-700">{catalogMatch.code}</span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700">
                  <CheckCircle2 className="w-3 h-3" />
                  {catalogMatch.creditHours} CH
                </span>
              </div>
              <p className="font-bold text-slate-900">
                {isAr ? catalogMatch.titleAr : catalogMatch.title}
              </p>
              <p className="text-[11px] text-slate-600">
                {catalogMatch.doctor} · {catalogMatch.department}
              </p>
            </div>
          )}

          <div>
            <label className="block font-semibold text-slate-700 mb-1">
              {t('ui.campus_components_JoinCourse.note_label')}
            </label>
            <textarea
              rows={2}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder={t('ui.campus_components_JoinCourse.note_placeholder')}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          {error && <p className="text-rose-600 font-semibold">{error}</p>}

          <div className="flex justify-end gap-2 pt-2">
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
              {t('ui.campus_components_JoinCourse.submit_btn')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

