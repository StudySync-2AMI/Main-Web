import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CourseMaterial, CourseSubject, MaterialType } from '../../types/material';
import {
  FileText,
  Download,
  Bookmark,
  Search,
  Upload,
  Check,
  FolderOpen,
  MessageSquare,
  ShieldCheck,
  Users,
  X,
  Eye,
  SlidersHorizontal,
  Megaphone,
  CalendarClock,
  Ban,
  BookOpen,
} from 'lucide-react';
import {
  BROADCASTS_UPDATED_EVENT,
  CourseBroadcast,
  getCourseBroadcasts,
} from '../../../shared/courseBroadcastsStore';

interface MaterialsExplorerProps {
  courses: CourseSubject[];
  materials: CourseMaterial[];
  onUploadMaterial: (newMat: Partial<CourseMaterial>) => void;
  embeddedCourseCode?: string;
}

export const MaterialsExplorer: React.FC<MaterialsExplorerProps> = ({
  courses,
  materials,
  onUploadMaterial,
  embeddedCourseCode,
}) => {
  const navigate = useNavigate();

  const [selectedCourse, setSelectedCourse] = useState<string>(embeddedCourseCode || 'ALL');
  const [selectedType, setSelectedType] = useState<string>('ALL');
  const [sourceFilter, setSourceFilter] = useState<'all' | 'official' | 'student' | 'saved'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const [savedIds, setSavedIds] = useState<string[]>(() =>
    materials.slice(0, 2).map((m) => m.id)
  );
  const [downloadedId, setDownloadedId] = useState<string | null>(null);
  const [previewItem, setPreviewItem] = useState<CourseMaterial | null>(null);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [broadcasts, setBroadcasts] = useState<CourseBroadcast[]>(() =>
    embeddedCourseCode ? getCourseBroadcasts(embeddedCourseCode) : []
  );
  const [channelFilter, setChannelFilter] = useState<'all' | 'doctor' | 'ta'>('all');

  // Upload form state
  const [title, setTitle] = useState('');
  const [courseCode, setCourseCode] = useState(courses[0]?.code || 'CS301');
  const [type, setType] = useState<MaterialType>('summary');
  const [fileSize, setFileSize] = useState('1.8 MB');
  const [fileType, setFileType] = useState<'pdf' | 'pptx' | 'zip' | 'py'>('pdf');
  const [pickedFileName, setPickedFileName] = useState('');

  const courseCounts = useMemo(() => {
    const map: Record<string, number> = {};
    materials.forEach((m) => {
      map[m.courseCode] = (map[m.courseCode] || 0) + 1;
    });
    return map;
  }, [materials]);

  const activeCourse = embeddedCourseCode || selectedCourse;

  const filteredMaterials = useMemo(() => {
    return materials.filter((m) => {
      if (activeCourse !== 'ALL' && m.courseCode !== activeCourse) return false;
      if (selectedType !== 'ALL' && m.type !== selectedType) return false;
      if (sourceFilter === 'official' && m.uploaderRole === 'student') return false;
      if (sourceFilter === 'student' && m.uploaderRole !== 'student') return false;
      if (sourceFilter === 'saved' && !savedIds.includes(m.id)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${m.title} ${m.courseCode} ${m.courseName} ${m.uploadedBy}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [materials, activeCourse, selectedType, sourceFilter, savedIds, searchQuery]);

  // Group filtered files by Course when viewing ALL so students never get lost
  const groupedByCourse = useMemo(() => {
    const groups: Record<string, CourseMaterial[]> = {};
    filteredMaterials.forEach((m) => {
      if (!groups[m.courseCode]) groups[m.courseCode] = [];
      groups[m.courseCode].push(m);
    });
    return Object.entries(groups);
  }, [filteredMaterials]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleDownload = (id: string) => {
    setDownloadedId(id);
    setTimeout(() => setDownloadedId(null), 1800);
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPickedFileName(file.name);
    if (!title.trim()) {
      setTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
    const kb = file.size / 1024;
    setFileSize(kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`);
    const ext = file.name.split('.').pop()?.toLowerCase();
    if (ext === 'pptx' || ext === 'ppt') setFileType('pptx');
    else if (ext === 'zip' || ext === 'rar') setFileType('zip');
    else if (ext === 'py') setFileType('py');
    else setFileType('pdf');
  };

  const handleUploadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    onUploadMaterial({
      title: title.trim(),
      courseCode,
      courseName: courses.find((c) => c.code === courseCode)?.title || courseCode,
      type,
      fileSize,
      fileType,
      uploadedBy: 'Kareem Tarek',
      uploaderRole: 'student',
      uploadDate: new Date().toISOString().split('T')[0],
      downloadCount: 1,
      likes: 0,
      semester: 'Fall 2026',
    });

    setTitle('');
    setPickedFileName('');
    setShowUploadModal(false);
  };

  const typeTabs: { id: string; label: string }[] = [
    { id: 'ALL', label: 'All Types' },
    { id: 'lecture', label: 'Lectures' },
    { id: 'lab', label: 'Labs & Sections' },
    { id: 'summary', label: 'Summaries' },
    { id: 'past-exam', label: 'Past Exams' },
  ];

  const fileBadgeColor = (ext: string) => {
    if (ext === 'pptx') return 'bg-amber-50 text-amber-700 border-amber-200';
    if (ext === 'zip') return 'bg-violet-50 text-violet-700 border-violet-200';
    return 'bg-rose-50 text-rose-700 border-rose-200';
  };

  useEffect(() => {
    if (embeddedCourseCode) {
      setSelectedCourse(embeddedCourseCode);
      const syncBroadcasts = () => setBroadcasts(getCourseBroadcasts(embeddedCourseCode));
      syncBroadcasts();
      window.addEventListener(BROADCASTS_UPDATED_EVENT, syncBroadcasts);
      window.addEventListener('storage', syncBroadcasts);
      return () => {
        window.removeEventListener(BROADCASTS_UPDATED_EVENT, syncBroadcasts);
        window.removeEventListener('storage', syncBroadcasts);
      };
    }
  }, [embeddedCourseCode]);

  const visibleBroadcasts = useMemo(() => {
    if (channelFilter === 'all') return broadcasts;
    return broadcasts.filter((b) => b.channel === channelFilter);
  }, [broadcasts, channelFilter]);

  return (
    <div className={embeddedCourseCode ? 'p-4 sm:p-5 bg-[#f8fafc]' : 'flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]'}>
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <div className={`flex flex-col sm:flex-row sm:items-center gap-4 ${embeddedCourseCode ? 'justify-end' : 'justify-between'}`}>
          {!embeddedCourseCode && (
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                Course Materials & Study Drive
              </h1>
              <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
                Organized by course folder — official slides, lab sheets, summaries, and past exams.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => setShowUploadModal(true)}
            className="inline-flex items-center gap-2 h-9 px-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer self-start sm:self-auto"
          >
            <Upload className="w-4 h-4" />
            <span>Share Notes / File</span>
          </button>
        </div>

        {/* Synced Doctor & TA Broadcast Feed (mirrors Mobile StaffBroadcastChannel) */}
        {embeddedCourseCode && (
          <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-blue-600" />
                <h2 className="text-xs sm:text-sm font-bold text-slate-900">
                  Doctor & TA Course Updates ({visibleBroadcasts.length})
                </h2>
              </div>
              <div className="inline-flex items-center gap-1 p-0.5 bg-slate-100 rounded-lg text-[11px] font-semibold">
                {(['all', 'doctor', 'ta'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannelFilter(ch)}
                    className={`px-2.5 py-1 rounded-md cursor-pointer capitalize ${
                      channelFilter === ch
                        ? 'bg-white text-blue-700 shadow-2xs font-bold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {ch === 'all' ? 'All' : ch === 'doctor' ? 'Doctor' : 'TA'}
                  </button>
                ))}
              </div>
            </div>

            {visibleBroadcasts.length === 0 ? (
              <p className="text-xs text-slate-400 py-2">
                No announcements posted for this course yet.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {visibleBroadcasts.map((bc) => {
                  const badgeStyle =
                    bc.type === 'exam'
                      ? 'bg-amber-50 text-amber-800 border-amber-200'
                      : bc.type === 'cancelled'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : bc.type === 'material'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-blue-50 text-blue-700 border-blue-200';
                  const Icon =
                    bc.type === 'exam'
                      ? CalendarClock
                      : bc.type === 'cancelled'
                      ? Ban
                      : bc.type === 'material'
                      ? BookOpen
                      : Megaphone;
                  return (
                    <div
                      key={bc.id}
                      className="p-3 rounded-xl border border-slate-200/80 bg-slate-50/70 space-y-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold border ${badgeStyle}`}
                        >
                          <Icon className="w-3 h-3" />
                          {bc.channel === 'ta' ? 'TA' : 'Doctor'} · {bc.type}
                        </span>
                        <span className="text-[10px] text-slate-400">{bc.createdAt}</span>
                      </div>
                      <p className="text-xs font-bold text-slate-900">{bc.title}</p>
                      <p className="text-[11px] text-slate-600 leading-relaxed">{bc.body}</p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Course Folder Strip */}
        {!embeddedCourseCode && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5">
          <button
            type="button"
            onClick={() => setSelectedCourse('ALL')}
            className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
              selectedCourse === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <FolderOpen
                className={`w-4 h-4 ${selectedCourse === 'ALL' ? 'text-blue-300' : 'text-blue-600'}`}
              />
              <span
                className={`text-[11px] font-mono font-bold ${
                  selectedCourse === 'ALL' ? 'text-slate-300' : 'text-slate-400'
                }`}
              >
                {materials.length}
              </span>
            </div>
            <p className="text-xs font-bold mt-2">All Courses</p>
            <p
              className={`text-[11px] truncate ${
                selectedCourse === 'ALL' ? 'text-slate-300' : 'text-slate-500'
              }`}
            >
              Grouped by folder
            </p>
          </button>

          {courses.map((c) => {
            const active = selectedCourse === c.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => setSelectedCourse(c.code)}
                className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                  active
                    ? 'bg-blue-50/90 text-slate-900 border-blue-400 ring-2 ring-blue-600/10'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-extrabold text-blue-700 bg-blue-50 border border-blue-200 px-1.5 py-0.5 rounded">
                    {c.code}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    {courseCounts[c.code] || 0}
                  </span>
                </div>
                <p className="text-xs font-bold mt-2 truncate">{c.title}</p>
                <p className="text-[11px] text-slate-500 truncate">Course folder</p>
              </button>
            );
          })}
        </div>
        )}

        {/* Search & Filter Toolbar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 space-y-3 shadow-2xs">
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search slides, lab sheets, exams, or uploader..."
                className="w-full h-9 pl-9 pr-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
              />
            </div>

            <div className="flex items-center gap-1.5 flex-wrap text-xs">
              {typeTabs.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedType(tab.id)}
                  className={`px-3 py-1.5 rounded-lg font-semibold cursor-pointer ${
                    selectedType === tab.id
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-slate-100 text-[11px]">
            <span className="inline-flex items-center gap-1 font-semibold text-slate-400">
              <SlidersHorizontal className="w-3 h-3" />
              Source:
            </span>
            {(
              [
                { id: 'all', label: 'All Sources' },
                { id: 'official', label: 'Official Faculty' },
                { id: 'student', label: 'Student Notes' },
                { id: 'saved', label: `Bookmarked (${savedIds.length})` },
              ] as const
            ).map((src) => (
              <button
                key={src.id}
                type="button"
                onClick={() => setSourceFilter(src.id)}
                className={`px-2.5 py-1 rounded-md font-semibold border cursor-pointer ${
                  sourceFilter === src.id
                    ? 'bg-blue-50 text-blue-700 border-blue-200'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {src.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grouped Course Materials List */}
        {groupedByCourse.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center space-y-2">
            <p className="text-sm font-bold text-slate-800">No materials found</p>
            <p className="text-xs text-slate-500">
              Try switching the course folder, file type, or search query.
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {groupedByCourse.map(([code, items]) => {
              const courseMeta = courses.find((c) => c.code === code);
              return (
                <section
                  key={code}
                  className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-2xs"
                >
                  {/* Folder Header */}
                  <div className="px-4 sm:px-5 py-3 bg-slate-50/80 border-b border-slate-200/80 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-xs font-mono font-extrabold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                        {code}
                      </span>
                      <h3 className="text-sm font-bold text-slate-900 truncate">
                        {courseMeta?.title || items[0]?.courseName}
                      </h3>
                      <span className="text-xs text-slate-400 shrink-0">({items.length})</span>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        navigate(`/student/campus/chat?channel=ch-${code.toLowerCase()}`)
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 cursor-pointer shrink-0"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Course Chat</span>
                    </button>
                  </div>

                  {/* Clean File Rows */}
                  <div className="divide-y divide-slate-100">
                    {items.map((item) => {
                      const isSaved = savedIds.includes(item.id);
                      const isOfficial = item.uploaderRole !== 'student';
                      const isDownloaded = downloadedId === item.id;

                      return (
                        <div
                          key={item.id}
                          className="p-4 sm:px-5 hover:bg-slate-50/70 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <div
                              className={`w-10 h-10 rounded-xl border flex flex-col items-center justify-center shrink-0 text-[10px] font-mono font-extrabold uppercase ${fileBadgeColor(
                                item.fileType
                              )}`}
                            >
                              <FileText className="w-4 h-4 mb-0.5" />
                              {item.fileType}
                            </div>

                            <div className="min-w-0">
                              <div className="flex items-center gap-2 flex-wrap">
                                <h4 className="text-sm font-bold text-slate-900 truncate">
                                  {item.title}
                                </h4>
                                {isOfficial ? (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                                    <ShieldCheck className="w-3 h-3" />
                                    Official
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200">
                                    <Users className="w-3 h-3" />
                                    Student Note
                                  </span>
                                )}
                              </div>

                              <p className="text-xs text-slate-500 mt-0.5">
                                {item.uploadedBy} • {item.uploadDate} • {item.fileSize} •{' '}
                                <span className="capitalize">{item.type.replace('-', ' ')}</span>
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
                            <button
                              type="button"
                              onClick={() => toggleSave(item.id)}
                              aria-label="Bookmark file"
                              className={`h-8 w-8 rounded-lg border flex items-center justify-center cursor-pointer transition-colors ${
                                isSaved
                                  ? 'bg-amber-50 border-amber-200 text-amber-600'
                                  : 'bg-white border-slate-200 text-slate-400 hover:text-slate-700'
                              }`}
                            >
                              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-amber-500' : ''}`} />
                            </button>

                            <button
                              type="button"
                              onClick={() => setPreviewItem(item)}
                              className="h-8 px-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                            >
                              <Eye className="w-3.5 h-3.5" />
                              <span>Info</span>
                            </button>

                            <button
                              type="button"
                              onClick={() => handleDownload(item.id)}
                              className={`h-8 px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition-colors ${
                                isDownloaded
                                  ? 'bg-emerald-600 text-white'
                                  : 'bg-blue-600 hover:bg-blue-700 text-white'
                              }`}
                            >
                              {isDownloaded ? (
                                <>
                                  <Check className="w-3.5 h-3.5" />
                                  <span>Saved</span>
                                </>
                              ) : (
                                <>
                                  <Download className="w-3.5 h-3.5" />
                                  <span>Download</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        )}
      </div>

      {/* Preview / Info Modal */}
      {previewItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setPreviewItem(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
          >
            <div className="flex items-start justify-between gap-2 border-b border-slate-100 pb-3">
              <div>
                <span className="font-mono font-bold text-blue-700 bg-blue-50 border border-blue-200 px-2 py-0.5 rounded">
                  {previewItem.courseCode}
                </span>
                <h3 className="text-base font-extrabold text-slate-900 mt-1.5">
                  {previewItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setPreviewItem(null)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Uploaded By</span>
                <span className="font-bold text-slate-800">{previewItem.uploadedBy}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Format & Size</span>
                <span className="font-bold text-slate-800 uppercase">
                  {previewItem.fileType} • {previewItem.fileSize}
                </span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Date</span>
                <span className="font-bold text-slate-800">{previewItem.uploadDate}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-slate-400 block">Downloads</span>
                <span className="font-bold text-slate-800">{previewItem.downloadCount}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                handleDownload(previewItem.id);
                setPreviewItem(null);
              }}
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download File</span>
            </button>
          </div>
        </div>
      )}

      {/* Upload / Share Material Modal */}
      {showUploadModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-[2px]"
          onClick={() => setShowUploadModal(false)}
        >
          <form
            onSubmit={handleUploadSubmit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-5 shadow-xl space-y-4 text-xs"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-extrabold text-slate-900">Share Course Material</h3>
              <button
                type="button"
                onClick={() => setShowUploadModal(false)}
                className="text-slate-400 hover:text-slate-700 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <label className="block border-2 border-dashed border-slate-300 hover:border-blue-400 rounded-xl p-4 text-center cursor-pointer bg-slate-50/70">
              <input type="file" onChange={handleFilePick} className="sr-only" />
              <Upload className="w-5 h-5 text-blue-600 mx-auto mb-1.5" />
              <p className="font-bold text-slate-800">
                {pickedFileName || 'Choose file (PDF, PPTX, DOCX, ZIP...)'}
              </p>
            </label>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Course</label>
                <select
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  {courses.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">Category</label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as MaterialType)}
                  className="w-full h-9 px-2.5 bg-slate-50 border border-slate-200 rounded-xl font-semibold"
                >
                  <option value="summary">Summary / Notes</option>
                  <option value="lecture">Lecture Slides</option>
                  <option value="lab">Lab / Section</option>
                  <option value="past-exam">Past Exam</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Week 5 Summary & Formula Sheet"
                className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-blue-500"
              />
            </div>

            <button
              type="submit"
              className="w-full h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer"
            >
              Upload to Course Folder
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
