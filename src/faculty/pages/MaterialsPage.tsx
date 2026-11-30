import React, { useMemo, useState } from 'react';
import {
  FileText,
  Plus,
  CheckCircle2,
  Trash2,
  Upload,
  FolderOpen,
  Search,
  X,
} from 'lucide-react';
import { mockFacultyCourses, mockFacultyMaterials } from '../data/facultyData';
import { FacultyMaterial } from '../types/faculty';
import { useTranslation } from '../context/LanguageContext';

export const MaterialsPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [materials, setMaterials] = useState<FacultyMaterial[]>(mockFacultyMaterials);
  const [courseFilter, setCourseFilter] = useState('ALL');
  const [typeFilter, setTypeFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showUpload, setShowUpload] = useState(false);

  const [title, setTitle] = useState('');
  const [courseCode, setCourseCode] = useState(mockFacultyCourses[0].code);
  const [type, setType] = useState<'lecture' | 'lab' | 'summary' | 'past-exam'>('lecture');
  const [pickedFile, setPickedFile] = useState<{ name: string; size: string; ext: string } | null>(
    null
  );

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const kb = file.size / 1024;
    const size = kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`;
    const ext = file.name.split('.').pop()?.toLowerCase() || 'pdf';
    setPickedFile({ name: file.name, size, ext });
    if (!title.trim()) setTitle(file.name.replace(/\.[^/.]+$/, ''));
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    const newMat: FacultyMaterial = {
      id: 'mat-' + Date.now(),
      courseCode,
      title: title.trim(),
      type,
      fileSize: pickedFile?.size || '2.4 MB',
      fileType: pickedFile?.ext || (type === 'lab' ? 'zip' : 'pdf'),
      uploadDate: new Date().toISOString().slice(0, 10),
      downloads: 0,
      publishedToCampusHub: true,
    };
    setMaterials([newMat, ...materials]);
    setTitle('');
    setPickedFile(null);
    setShowUpload(false);
  };

  const handleDelete = (id: string) => {
    setMaterials((prev) => prev.filter((m) => m.id !== id));
  };

  const filtered = useMemo(() => {
    return materials.filter((m) => {
      if (courseFilter !== 'ALL' && m.courseCode !== courseFilter) return false;
      if (typeFilter !== 'ALL' && m.type !== typeFilter) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        if (!`${m.title} ${m.courseCode}`.toLowerCase().includes(q)) return false;
      }
      return true;
    });
  }, [materials, courseFilter, typeFilter, searchQuery]);

  const grouped = useMemo(() => {
    const map: Record<string, FacultyMaterial[]> = {};
    filtered.forEach((m) => {
      if (!map[m.courseCode]) map[m.courseCode] = [];
      map[m.courseCode].push(m);
    });
    return Object.entries(map);
  }, [filtered]);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {isAr ? 'مجلدات المقررات والمحاضرات' : 'Course Materials & Folders'}
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              {isAr
                ? 'ارفع المحاضرات، الملخصات، والامتحانات السابقة مرتبة داخل مجلد كل مقرر.'
                : 'Organize official slides, practical sheets, summaries, and past exams by course folder.'}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowUpload((v) => !v)}
            className="inline-flex items-center gap-1.5 h-10 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'رفع ملف جديد' : 'Publish Material'}</span>
          </button>
        </div>

        {/* Course Folder Pills */}
        <div className="flex items-center gap-2 flex-wrap text-xs">
          <button
            type="button"
            onClick={() => setCourseFilter('ALL')}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold border cursor-pointer ${
              courseFilter === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            <FolderOpen className="w-3.5 h-3.5" />
            <span>{isAr ? 'كل المقررات' : 'All Folders'}</span>
          </button>
          {mockFacultyCourses.map((c) => (
            <button
              key={c.code}
              type="button"
              onClick={() => setCourseFilter(c.code)}
              className={`px-3 py-1.5 rounded-xl font-mono font-bold border cursor-pointer ${
                courseFilter === c.code
                  ? 'bg-blue-50 text-blue-700 border-blue-300'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              {c.code}
            </button>
          ))}
        </div>

        {showUpload && (
          <form
            onSubmit={handlePublish}
            className="bg-white border border-blue-200 rounded-2xl p-5 shadow-sm space-y-3 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
              <span className="font-extrabold text-slate-900">
                {isAr ? 'نشر ملف رسمي في مجلد المقرر' : 'Publish Official Course Material'}
              </span>
              <button
                type="button"
                onClick={() => setShowUpload(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="block border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-4 text-center cursor-pointer bg-slate-50/70">
              <input type="file" onChange={handleFilePick} className="sr-only" />
              <Upload className="w-5 h-5 text-blue-600 mx-auto mb-1" />
              <span className="font-bold text-slate-800 block">
                {pickedFile ? `${pickedFile.name} (${pickedFile.size})` : 'Select file (PDF, PPTX, DOCX, ZIP...)'}
              </span>
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={isAr ? 'عنوان الملف...' : 'e.g. Week 6 Lecture Slides & Study Guide'}
                className="sm:col-span-2 h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
              <div className="flex gap-2">
                <select
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  className="flex-1 h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  {mockFacultyCourses.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code}
                    </option>
                  ))}
                </select>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as any)}
                  className="flex-1 h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="lecture">Lecture</option>
                  <option value="lab">Lab</option>
                  <option value="summary">Summary</option>
                  <option value="past-exam">Past Exam</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="submit"
                className="h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
              >
                {isAr ? 'نشر للطلاب' : 'Publish to Course Folder'}
              </button>
            </div>
          </form>
        )}

        {/* Search + Category Filter */}
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col md:flex-row gap-3 md:items-center justify-between shadow-2xs">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isAr ? 'ابحث في الملفات...' : 'Search course files...'}
              className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="flex items-center gap-1.5 flex-wrap text-xs">
            {[
              { id: 'ALL', label: 'All Types' },
              { id: 'lecture', label: 'Lectures' },
              { id: 'lab', label: 'Labs' },
              { id: 'summary', label: 'Summaries' },
              { id: 'past-exam', label: 'Past Exams' },
            ].map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTypeFilter(t.id)}
                className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                  typeFilter === t.id
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grouped Course Folders */}
        <div className="space-y-4">
          {grouped.map(([code, items]) => (
            <section
              key={code}
              className="bg-white border border-slate-200 rounded-2xl shadow-2xs overflow-hidden"
            >
              <div className="px-4 sm:px-5 py-3 bg-slate-50/80 border-b border-slate-200/80 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-extrabold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                    {code}
                  </span>
                  <span className="text-xs font-bold text-slate-700">
                    {items.length} {isAr ? 'ملفات' : 'files'}
                  </span>
                </div>
              </div>

              <div className="divide-y divide-slate-100">
                {items.map((mat) => (
                  <div
                    key={mat.id}
                    className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div className="p-2 bg-slate-100 text-slate-600 rounded-xl shrink-0">
                        <FileText className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-sm font-bold text-slate-900 truncate">{mat.title}</h3>
                        <p className="text-xs text-slate-500 mt-0.5">
                          <span className="uppercase font-semibold">{mat.fileType}</span> •{' '}
                          {mat.fileSize} • {mat.uploadDate} • {mat.downloads} downloads
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>{isAr ? 'منشور للطلاب' : 'Published'}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDelete(mat.id)}
                        aria-label="Delete material"
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
};
