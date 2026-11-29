import React, { useState } from 'react';
import { MapPin, Clock, Mail, Save } from 'lucide-react';
import { mockFacultyProfile } from '../data/facultyData';
import { useTranslation } from '../context/LanguageContext';

export const ProfilePage: React.FC = () => {
  const { language } = useTranslation();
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
            <p className="text-xs text-slate-500 mt-1 inline-flex items-center gap-1">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              {mockFacultyProfile.email}
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-4">
          <h2 className="text-sm font-bold text-slate-900">
            {isAr ? 'الساعات المكتبية ومقر المكتب (متزامن مع الطلاب)' : 'Office Hours & Location (Synced to Student Profiles)'}
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div>
              <label className="font-bold text-slate-700 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" />
                <span>{isAr ? 'الساعات المكتبية:' : 'Office Hours:'}</span>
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
                <span>{isAr ? 'موقع المكتب:' : 'Office Location:'}</span>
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
                {isAr ? 'تم التحديث بنجاح!' : 'Updated successfully!'}
              </span>
            ) : (
              <span />
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Save className="w-3.5 h-3.5" />
              <span>{isAr ? 'حفظ التغييرات' : 'Save Changes'}</span>
            </button>
          </div>
        </form>

        <div className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
          <h2 className="text-sm font-bold text-slate-900">
            {isAr ? 'الهيئة المعاونة (المعيدون)' : 'Assigned Teaching Assistants (TAs)'}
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

