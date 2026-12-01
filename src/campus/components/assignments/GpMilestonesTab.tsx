import { useSharedLanguage } from '../../../shared/LanguageContext';
import React from 'react';
import { Check, FileText, FolderKanban } from 'lucide-react';
import { GpMilestone } from './assignmentsData';

interface GpMilestonesTabProps {
  gpMilestones: GpMilestone[];
  gpProgressPct: number;
  gpDeliverableInput: string;
  setGpDeliverableInput: (val: string) => void;
  onSubmitDeliverable: (e: React.FormEvent, id: string) => void;
  isAr: boolean;
}

export const GpMilestonesTab: React.FC<GpMilestonesTabProps> = ({
  gpMilestones,
  gpProgressPct,
  gpDeliverableInput,
  setGpDeliverableInput,
  onSubmitDeliverable,
  isAr,
}) => {
  const { t } = useSharedLanguage();
  return (
    <div className="space-y-4">
      <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-start gap-3">
            <div className="w-11 h-11 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
              <FolderKanban className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-[11px] font-mono font-bold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                  GP400
                </span>
                <span className="text-[11px] font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full">
                  {t('ui.campus_components_assignments_GpMilestonesTab.active_track')}
                </span>
              </div>
              <h2 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                Autonomous Campus Logistics & Smart Routing Study
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('ui.campus_components_assignments_GpMilestonesTab.supervisor_prof_dr_ahmed_mansour')}
              </p>
            </div>
          </div>

          <div className="min-w-[160px] space-y-1.5">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-600">{t('ui.campus_components_assignments_GpMilestonesTab.completion')}</span>
              <span className="text-blue-700">{gpProgressPct}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-600 rounded-full transition-all"
                style={{ width: `${gpProgressPct}%` }}
              />
            </div>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {gpMilestones.map((m, idx) => (
            <div
              key={m.id}
              className={`p-4 rounded-xl border transition-colors ${
                m.status === 'in_progress'
                  ? 'bg-blue-50/40 border-blue-200'
                  : 'bg-slate-50/60 border-slate-200/80'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center shrink-0 ${
                      m.status === 'approved'
                        ? 'bg-emerald-600 text-white'
                        : m.status === 'in_progress'
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {m.status === 'approved' ? <Check className="w-3.5 h-3.5" /> : idx + 1}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900">
                    {isAr ? m.titleAr : m.title}
                  </h3>
                </div>

                <span
                  className={`self-start sm:self-center text-[11px] font-bold px-2.5 py-0.5 rounded-full border ${
                    m.status === 'approved'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : m.status === 'in_progress'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {m.status === 'approved'
                    ? t('ui.campus_components_assignments_GpMilestonesTab.approved')
                    : m.status === 'in_progress'
                      ? t('ui.campus_components_assignments_GpMilestonesTab.in_progress')
                      : t('ui.campus_components_assignments_GpMilestonesTab.upcoming')}
                </span>
              </div>

              <p className="text-xs text-slate-500 mt-1.5 pl-8 rtl:pr-8 rtl:pl-0">
                Due: <strong className="text-slate-700">{m.due}</strong> •{' '}
                {isAr ? m.noteAr : m.note}
              </p>

              {m.deliverable && (
                <div className="mt-2.5 ml-8 rtl:mr-8 rtl:ml-0 inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white border border-slate-200 text-xs font-mono text-slate-700">
                  <FileText className="w-3.5 h-3.5 text-blue-600" />
                  <span>{m.deliverable}</span>
                </div>
              )}

              {m.status === 'in_progress' && (
                <form
                  onSubmit={(e) => onSubmitDeliverable(e, m.id)}
                  className="mt-3 ml-8 rtl:mr-8 rtl:ml-0 flex flex-col sm:flex-row gap-2"
                >
                  <input
                    type="text"
                    value={gpDeliverableInput}
                    onChange={(e) => setGpDeliverableInput(e.target.value)}
                    placeholder={
                      t('ui.campus_components_assignments_GpMilestonesTab.attach_drive_docs_url_or_filenam')
                    }
                    className="flex-1 h-9 px-3 bg-white border border-slate-200 rounded-lg text-xs focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-bold cursor-pointer shrink-0"
                  >
                    {t('ui.campus_components_assignments_GpMilestonesTab.upload_deliverable')}
                  </button>
                </form>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

