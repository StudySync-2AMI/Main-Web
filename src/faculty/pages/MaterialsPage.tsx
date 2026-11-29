import React, { useState } from 'react';
import { FileText, Plus, CheckCircle2, Trash2 } from 'lucide-react';
import { mockFacultyCourses, mockFacultyMaterials } from '../data/facultyData';
import { FacultyMaterial } from '../types/faculty';
import { useTranslation } from '../context/LanguageContext';

export const MaterialsPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [materials, setMaterials] = useState<FacultyMaterial[]>(mockFacultyMaterials);
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [showUpload, setShowUpload] = useState(false);

  const [title, setTitle] = useState('');
  const [courseCode, setCourseCode] = useState(mockFacultyCourses[0].code);
  const [type, setType] = useState<'lecture' | 'lab' | 'summary' | 'past-exam'>('lecture');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newMat: FacultyMaterial = {
      id: 'mat-' + Date.now(),
      courseCode,
      title: title.trim(),
      type,
      fileSize: '2.4 MB',
      fileType: type === 'lab' ? 'zip' : 'pdf',
      uploadDate: new Date().toISOString().slice(0, 10),
      downloads: 0,
      publishedToCampusHub: true,
    };
    setMaterials([newMat, ...materials]);
    setTitle('');
    setShowUpload(false);
  };

  const filtered = materials.filter((m) => courseFilter === 'ALL' || m.courseCode === courseFilter);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-6xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-extrabold text-slate-900">
              {isAr ? 'إدارة المقررات والمحاضرات' : 'Course Materials & Past Exams'}
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {isAr
                ? 'الملفات المنشورة هنا تظهر مباشرة للطلاب في Campus Hub'
                : 'Files published here sync directly to students in Campus Hub Materials Drive'}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <select
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
              className="text-xs font-semibold bg-white border border-slate-200 rounded-lg px-3 py-2 text-slate-800"
            >
              <option value="ALL">{isAr ? 'كل المقررات' : 'All Courses'}</option>
              {mockFacultyCourses.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowUpload((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{isAr ? 'رفع ملف جديد' : 'Publish Material'}</span>
            </button>
          </div>
        </div>

        {showUpload && (
          <form onSubmit={handlePublish} className="bg-white border border-blue-200 rounded-xl p-4 space-y-3 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isAr ? 'عنوان المحاضرة أو الشيت...' : 'e.g. Lec 08: Greedy Algorithms & Huffman Coding'}
                className="sm:col-span-2 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <div className="flex gap-2">
                <select
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  className="flex-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  {mockFacultyCourses.map((c) => (
                    <option key={c.code} value={c.code}>{c.code}</option>
                  ))}
                </select>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="flex-1 px-2.5 py-2 bg-slate-50 border border-slate-200 rounded-lg font-semibold"
                >
                  <option value="lecture">Lecture</option>
                  <option value="lab">Lab</option>
                  <option value="past-exam">Past Exam</option>
                  <option value="summary">Summary</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg font-semibold cursor-pointer"
              >
                {isAr ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                type="submit"
                className="px-4 py-1.5 bg-blue-600 text-white rounded-lg font-semibold cursor-pointer"
              >
                {isAr ? 'نشر للطلاب' : 'Publish'}
              </button>
            </div>
          </form>
        )}

        <div className="bg-white border border-slate-200 rounded-xl shadow-2xs divide-y divide-slate-100">
          {filtered.map((mat) => (
            <div key={mat.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3 min-w-0">
                <div className="p-2 bg-slate-100 text-slate-600 rounded-lg shrink-0">
                  <FileText className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 px-1.5 py-0.5 rounded">
                      {mat.courseCode}
                    </span>
                    <span className="text-[10px] uppercase font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">
                      {mat.type}
                    </span>
                    <span className="text-sm font-semibold text-slate-900 truncate">{mat.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {mat.uploadDate} • {mat.fileSize} ({mat.fileType.toUpperCase()}) • {mat.downloads} downloads
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{isAr ? 'منشور للطلاب' : 'Live in Campus Hub'}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setMaterials((prev) => prev.filter((m) => m.id !== mat.id))}
                  className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg cursor-pointer"
                  aria-label="Remove material"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

