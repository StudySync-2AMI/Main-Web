import React, { useState } from 'react';
import { MapPin, Clock, Mail, Save } from 'lucide-react';
import { mockFacultyProfile } from '../data/facultyData';
import { useTranslation } from '../../shared/LanguageContext';

export const ProfilePage: React.FC = () => {
  const { t, language } = useTranslation('faculty');
  const isAr = language === 'ar';

  const [officeHours, setOfficeHours] = useState(mockFacultyProfile.officeHours);
  const [officeLocation, setOfficeLocation] = useState(mockFacultyProfile.officeLocation);
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-4xl mx-auto space-y-5">
        <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-2xs flex flex-col sm:flex-row sm:items-center gap-4">
          <img
            src={mockFacultyProfile.avatar}
            alt={mockFacultyProfile.name}
            className="w-16 h-16 rounded-xl object-cover ring-2 ring-blue-100 shrink-0"
          />
          <div className="min-w-0">
            <h1 className="text-lg sm:text-xl font-extrabold text-slate-900">
              {isAr ? mockFacultyProfile.nameAr : mockFacultyProfile.name}
            </h1>
            <p className="text-xs font-semibold text-blue-700 mt-0.5">
              {isAr ? mockFacultyProfile.titleAr : mockFacultyProfile.title}
            </p>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAr ? mockFacultyProfile.departmentAr : mockFacultyProfile.department} • {mockFacultyProfile.faculty}
            </p>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <p className="text-xs text-slate-500 inline-flex items-center gap-1">
                <Mail className="w-3.5 h-3.5 text-slate-400" />
                {mockFacultyProfile.email}
              </p>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md border border-[var(--border-paper)] bg-[var(--accent-yellow)] text-[var(--ink-primary)] text-[11px] font-bold">
                <Clock className="w-3 h-3 shrink-0" />
                <span>
                  {officeHours} • {officeLocation}
                </span>
              </span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">
            {t('ui.faculty_pages_ProfilePage.office_hours_location_synced_to_')}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{t('ui.faculty_pages_ProfilePage.office_hours')}</span>
              </label>
              <input
                type="text"
                value={officeHours}
                onChange={(e) => setOfficeHours(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>

            <div>
              <label className="font-bold text-slate-700 mb-1 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400" />
                <span>{t('ui.faculty_pages_ProfilePage.office_location')}</span>
              </label>
              <input
                type="text"
                value={officeLocation}
                onChange={(e) => setOfficeLocation(e.target.value)}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            {saved ? (
              <span className="text-xs font-semibold text-emerald-700">
                {t('ui.faculty_pages_ProfilePage.updated_successfully')}
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{t('ui.faculty_pages_ProfilePage.save_changes')}</span>
            </button>
          </div>
        </form>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
          <h2 className="text-sm font-bold text-slate-900">
            {t('ui.faculty_pages_ProfilePage.assigned_teaching_assistants_tas')}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {mockFacultyProfile.teachingAssistants.map((ta) => (
              <div key={ta.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-3">
                <img src={ta.avatar} alt={ta.name} className="w-10 h-10 rounded-lg object-cover" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    {isAr ? ta.nameAr : ta.name}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">{ta.email}</p>
                  <p className="text-[10px] font-mono text-blue-700 mt-0.5">{ta.courses.join(', ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

