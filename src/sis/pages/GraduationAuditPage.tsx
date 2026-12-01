import React from 'react';
import { mockStudentProfile } from '../data/sisData';
import { useTranslation } from '../../shared/LanguageContext';
import { Compass, CheckCircle2, Circle, Clock, Award, ShieldCheck, Printer } from 'lucide-react';

export const GraduationAuditPage: React.FC = () => {
  const { t } = useTranslation('sis');
  const auditCategories = [
    {
      title: t('ui.sis_pages_GraduationAuditPage.cat_university_req'),
      required: 12,
      earned: 10,
      courses: [
        { code: 'HUM101', name: 'Human Rights & Egyptology', credits: 3, done: true },
        { code: 'ENG101', name: 'English for Academic Purposes', credits: 2, done: true },
        { code: 'ENG102', name: 'Technical Report Writing', credits: 3, done: true },
        { code: 'HUM202', name: 'Environmental Sciences', credits: 2, done: true },
        { code: 'HUM201', name: 'Professional Ethics & Law', credits: 2, done: false },
      ],
    },
    {
      title: t('ui.sis_pages_GraduationAuditPage.cat_faculty_core'),
      required: 42,
      earned: 42,
      courses: [
        { code: 'MATH101', name: 'Calculus & Analytical Geometry', credits: 3, done: true },
        { code: 'MATH102', name: 'Linear Algebra & Matrices', credits: 3, done: true },
        { code: 'PHYS101', name: 'General Physics & Electromagnetism', credits: 3, done: true },
        { code: 'PHYS102', name: 'Electronics & Digital Circuits', credits: 3, done: true },
        { code: 'CS103', name: 'Discrete Mathematics', credits: 3, done: true },
        { code: 'STAT101', name: 'Probability & Statistics', credits: 3, done: true },
        { code: 'MATH201', name: 'Differential Equations', credits: 3, done: true },
        { code: 'STAT201', name: 'Numerical Analysis & Methods', credits: 3, done: true },
        { code: 'CS101', name: 'Intro to Computer Science', credits: 3, done: true },
        { code: 'CS102', name: 'Structured Programming (C++)', credits: 3, done: true },
        { code: 'IS101', name: 'Fundamentals of IS', credits: 3, done: true },
        { code: 'IS201', name: 'Database Fundamentals', credits: 3, done: true },
      ],
    },
    {
      title: t('ui.sis_pages_GraduationAuditPage.cat_major_mandatory'),
      required: 60,
      earned: 24,
      courses: [
        { code: 'CS201', name: 'Data Structures & Algorithms', credits: 3, done: true },
        { code: 'CS202', name: 'Computer Architecture & Org', credits: 3, done: true },
        { code: 'CS203', name: 'Object Oriented Programming', credits: 3, done: true },
        { code: 'CS204', name: 'Theory of Computation', credits: 3, done: true },
        { code: 'CS301', name: 'Advanced Algorithms', credits: 3, done: false },
        { code: 'CS302', name: 'Operating Systems', credits: 3, done: false },
        { code: 'CS311', name: 'Compiler Construction', credits: 3, done: false },
        { code: 'CS312', name: 'Computer Networks', credits: 3, done: false },
        { code: 'CS491', name: 'Senior Project Phase 1', credits: 3, done: false },
        { code: 'CS492', name: 'Senior Project Phase 2', credits: 3, done: false },
      ],
    },
    {
      title: t('ui.sis_pages_GraduationAuditPage.cat_major_electives'),
      required: 22,
      earned: 8,
      courses: [
        { code: 'AI201', name: 'Principles of AI', credits: 3, done: true },
        { code: 'AI202', name: 'Machine Learning Essentials', credits: 3, done: true },
        { code: 'AI304', name: 'Deep Learning & Neural Networks', credits: 3, done: false },
        { code: 'AI314', name: 'Natural Language Processing', credits: 3, done: false },
        { code: 'SE315', name: 'Cloud DevOps', credits: 3, done: false },
      ],
    },
  ];

  const totalEarned = mockStudentProfile.totalEarnedHours;
  const totalRequired = mockStudentProfile.totalRequiredHours;
  const progressPercent = Math.round((totalEarned / totalRequired) * 100);

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
            Degree Fulfillment
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            Graduation Progress & Degree Audit
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Track your graduation requirements towards the Bachelor of Science in Computer Science (136 Credit Hours).
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center px-4 py-2 bg-blue-50 border border-blue-200 rounded-2xl">
            <span className="block text-2xl font-black text-blue-700">{progressPercent}%</span>
            <span className="text-[10px] text-blue-800 font-bold uppercase tracking-wider">
              Degree Completed
            </span>
          </div>
          <button
            onClick={() => window.print()}
            className="p-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl transition-colors"
          >
            <Printer className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-2">
        <div className="flex justify-between text-xs font-bold text-slate-700">
          <span>{totalEarned} Hours Completed</span>
          <span>{totalRequired - totalEarned} Hours Remaining</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-3 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-blue-600 to-indigo-600 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Categories Breakdown */}
      <div className="space-y-4">
        {auditCategories.map((cat, idx) => (
          <div
            key={idx}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs space-y-3"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-sm text-slate-900">{cat.title}</h3>
              <span className="text-xs font-extrabold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-lg border border-blue-200">
                {cat.earned} / {cat.required} Hours
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {cat.courses.map((c, cIdx) => (
                <div
                  key={cIdx}
                  className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-colors ${
                    c.done
                      ? 'bg-emerald-50/40 border-emerald-200 text-emerald-900'
                      : 'bg-slate-50 border-slate-200 text-slate-600'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate pr-2">
                    {c.done ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                    )}
                    <span className="font-semibold truncate">{c.name}</span>
                  </div>
                  <span className="font-bold text-[11px] text-slate-500 shrink-0">
                    {c.credits} hrs
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

