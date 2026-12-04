import React, { useState } from 'react';
import { FolderKanban, CheckCircle2, Clock, Check } from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import {
  GpTeamItem,
  INITIAL_GP_TEAMS,
} from '../components/officeHours/facultyOfficeHoursData';

export const GpSupervisionPage: React.FC = () => {
  const { t } = useTranslation('faculty');
  const [gpTeams, setGpTeams] = useState<GpTeamItem[]>(INITIAL_GP_TEAMS);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const updateGpStatus = (id: string, status: GpTeamItem['status']) => {
    setGpTeams((prev) =>
      prev.map((g) => (g.id === id ? { ...g, status } : g))
    );
    showToast(
      status === 'Approved'
        ? t('ui.faculty_pages_OfficeHoursPage.milestone_approved')
        : t('ui.faculty_pages_OfficeHoursPage.revision_requested')
    );
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 rtl:right-auto rtl:left-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('ui.faculty_pages_GpSupervisionPage.title')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t('ui.faculty_pages_GpSupervisionPage.subtitle')}
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl shadow-2xs divide-y divide-slate-100">
          {gpTeams.map((g) => (
            <div
              key={g.id}
              className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center shrink-0">
                  <FolderKanban className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="font-bold text-sm text-slate-900">{g.title}</p>
                  <p className="text-slate-500 mt-0.5">
                    {t('ui.faculty_pages_OfficeHoursPage.team')} {g.members}
                  </p>
                  <p className="text-slate-700 font-medium mt-0.5">
                    {t('ui.faculty_pages_OfficeHoursPage.milestone')} {g.milestone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {g.status === 'Approved' ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {t('ui.faculty_pages_OfficeHoursPage.approved')}
                  </span>
                ) : g.status === 'Revision Requested' ? (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-50 text-amber-800 border border-amber-200 font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    {t('ui.faculty_pages_OfficeHoursPage.revision_requested')}
                  </span>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => updateGpStatus(g.id, 'Revision Requested')}
                      className="h-8 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg font-semibold cursor-pointer"
                    >
                      {t('ui.faculty_pages_OfficeHoursPage.request_revision')}
                    </button>
                    <button
                      type="button"
                      onClick={() => updateGpStatus(g.id, 'Approved')}
                      className="h-8 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-bold cursor-pointer"
                    >
                      {t('ui.faculty_pages_OfficeHoursPage.approve_milestone')}
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

