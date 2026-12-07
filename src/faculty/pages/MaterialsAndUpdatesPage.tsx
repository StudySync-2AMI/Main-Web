import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  Ban,
  BookOpen,
  CalendarClock,
  FileText,
  FolderGit2,
  Megaphone,
  Paperclip,
  Send,
  Upload,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import { useRole } from '../../shared/RoleContext';
import { Toast } from '../../shared/ui/Toast';
import { mockFacultyCourses, mockFacultyProfile } from '../data/facultyData';
import { CourseMaterial, MaterialType } from '../../campus/types/material';
import {
  getAllCourseMaterials,
  MATERIALS_UPDATED_EVENT,
  publishMaterialFromChat,
} from '../../shared/courseMaterialsStore';
import {
  BROADCASTS_UPDATED_EVENT,
  BroadcastType,
  CourseBroadcast,
  getCourseBroadcasts,
  publishCourseBroadcast,
} from '../../shared/courseBroadcastsStore';

interface MaterialsAndUpdatesPageProps {
  embeddedCourseCode?: string;
}

export const MaterialsAndUpdatesPage: React.FC<MaterialsAndUpdatesPageProps> = ({
  embeddedCourseCode,
}) => {
  const { t, language } = useTranslation('faculty');
  const { role } = useRole();
  const isAr = language === 'ar';
  const isTA = role === 'ta';

  const activeCourseCode = embeddedCourseCode || mockFacultyCourses[0].code;
  const activeCourse = useMemo(
    () =>
      mockFacultyCourses.find((c) => c.code === activeCourseCode) ||
      mockFacultyCourses[0],
    [activeCourseCode]
  );

  const authorName = isTA
    ? mockFacultyProfile.teachingAssistants[0]?.name || 'Eng. Sarah Nabil'
    : mockFacultyProfile.name;

  const [composerMode, setComposerMode] = useState<'broadcast' | 'material'>('broadcast');
  const [feedTab, setFeedTab] = useState<'broadcasts' | 'materials'>('broadcasts');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Synced state
  const [broadcasts, setBroadcasts] = useState<CourseBroadcast[]>(() =>
    getCourseBroadcasts(activeCourseCode)
  );
  const [materials, setMaterials] = useState<CourseMaterial[]>(() =>
    getAllCourseMaterials().filter((m) => m.courseCode === activeCourseCode)
  );

  // Broadcast form
  const [bcType, setBcType] = useState<Exclude<BroadcastType, 'material'>>('announcement');
  const [bcTitle, setBcTitle] = useState('');
  const [bcBody, setBcBody] = useState('');

  // Material form
  const [matType, setMatType] = useState<MaterialType>('lecture');
  const [matTitle, setMatTitle] = useState('');
  const [matFileName, setMatFileName] = useState('');
  const [matFileSize, setMatFileSize] = useState('2.4 MB');
  const [notifyInFeed, setNotifyInFeed] = useState(true);

  useEffect(() => {
    const sync = () => {
      setBroadcasts(getCourseBroadcasts(activeCourseCode));
      setMaterials(
        getAllCourseMaterials().filter((m) => m.courseCode === activeCourseCode)
      );
    };
    sync();
    window.addEventListener(BROADCASTS_UPDATED_EVENT, sync);
    window.addEventListener(MATERIALS_UPDATED_EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(BROADCASTS_UPDATED_EVENT, sync);
      window.removeEventListener(MATERIALS_UPDATED_EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, [activeCourseCode]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3000);
  };

  const handleBroadcastSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bcTitle.trim() || !bcBody.trim()) return;
    publishCourseBroadcast({
      courseCode: activeCourseCode,
      channel: isTA ? 'ta' : 'doctor',
      type: bcType,
      title: bcTitle,
      body: bcBody,
      authorName,
    });
    setBcTitle('');
    setBcBody('');
    setFeedTab('broadcasts');
    showToast(t('ui.faculty_pages_MaterialsAndUpdates.broadcast_published'));
  };

  const handleFilePick = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setMatFileName(file.name);
    if (!matTitle.trim()) {
      setMatTitle(file.name.replace(/\.[^/.]+$/, ''));
    }
    const kb = file.size / 1024;
    setMatFileSize(
      kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`
    );
  };

  const handleMaterialSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!matTitle.trim()) return;
    const fileName = matFileName.trim() || `${matTitle.trim().replace(/\s+/g, '_')}.pdf`;
    publishMaterialFromChat({
      courseCode: activeCourseCode,
      courseName: isAr ? activeCourse.titleAr : activeCourse.title,
      title: matTitle.trim(),
      type: matType,
      uploadedBy: authorName,
      uploaderRole: isTA ? 'ta' : 'doctor',
      fileName,
      fileSize: matFileSize,
    });

    if (notifyInFeed) {
      publishCourseBroadcast({
        courseCode: activeCourseCode,
        channel: isTA ? 'ta' : 'doctor',
        type: 'material',
        title: matTitle.trim(),
        body: t('ui.faculty_pages_MaterialsAndUpdates.material_auto_broadcast_body'),
        authorName,
        attachmentTitle: fileName,
      });
    }

    setMatTitle('');
    setMatFileName('');
    setFeedTab('materials');
    showToast(t('ui.faculty_pages_MaterialsAndUpdates.material_published'));
  };

  const broadcastMeta = (type: BroadcastType) => {
    if (type === 'exam') {
      return {
        label: t('ui.faculty_pages_MaterialsAndUpdates.type_exam'),
        badge: 'bg-amber-50 text-amber-800 border-amber-200',
        icon: CalendarClock,
      };
    }
    if (type === 'cancelled') {
      return {
        label: t('ui.faculty_pages_MaterialsAndUpdates.type_cancelled'),
        badge: 'bg-rose-50 text-rose-700 border-rose-200',
        icon: Ban,
      };
    }
    if (type === 'material') {
      return {
        label: t('ui.faculty_pages_MaterialsAndUpdates.type_material'),
        badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        icon: BookOpen,
      };
    }
    return {
      label: t('ui.faculty_pages_MaterialsAndUpdates.type_announcement'),
      badge: 'bg-blue-50 text-blue-700 border-blue-200',
      icon: Megaphone,
    };
  };

  return (
    <div className={embeddedCourseCode ? 'p-4 sm:p-5 bg-[#f8fafc]' : 'flex-1 overflow-y-auto p-4 sm:p-6 bg-[#f8fafc]'}>
      <div className="max-w-6xl mx-auto">
        <Toast message={toastMsg} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Left: Publisher (Opposite of Student Mobile Feed & Decks) */}
          <div className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
            <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl text-xs font-semibold">
              <button
                type="button"
                onClick={() => setComposerMode('broadcast')}
                className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all cursor-pointer ${
                  composerMode === 'broadcast'
                    ? 'bg-white text-blue-700 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Megaphone className="w-3.5 h-3.5" />
                <span>{t('ui.faculty_pages_MaterialsAndUpdates.post_broadcast')}</span>
              </button>
              <button
                type="button"
                onClick={() => setComposerMode('material')}
                className={`inline-flex items-center justify-center gap-1.5 py-2 rounded-lg transition-all cursor-pointer ${
                  composerMode === 'material'
                    ? 'bg-white text-blue-700 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span>{t('ui.faculty_pages_MaterialsAndUpdates.upload_material')}</span>
              </button>
            </div>

            {composerMode === 'broadcast' ? (
              <form onSubmit={handleBroadcastSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">
                    {t('ui.faculty_pages_MaterialsAndUpdates.notice_type')}
                  </label>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(
                      [
                        { id: 'announcement', label: t('ui.faculty_pages_MaterialsAndUpdates.type_announcement') },
                        { id: 'exam', label: t('ui.faculty_pages_MaterialsAndUpdates.type_exam') },
                        { id: 'cancelled', label: t('ui.faculty_pages_MaterialsAndUpdates.type_cancelled') },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setBcType(opt.id)}
                        className={`py-2 px-2 rounded-lg border font-semibold transition-all cursor-pointer truncate ${
                          bcType === opt.id
                            ? 'bg-blue-50 text-blue-700 border-blue-300'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {t('ui.faculty_pages_MaterialsAndUpdates.title')}
                  </label>
                  <input
                    type="text"
                    required
                    value={bcTitle}
                    onChange={(e) => setBcTitle(e.target.value)}
                    placeholder={t('ui.faculty_pages_MaterialsAndUpdates.broadcast_title_placeholder')}
                    className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {t('ui.faculty_pages_MaterialsAndUpdates.message')}
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={bcBody}
                    onChange={(e) => setBcBody(e.target.value)}
                    placeholder={t('ui.faculty_pages_MaterialsAndUpdates.broadcast_body_placeholder')}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full h-9 inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{t('ui.faculty_pages_MaterialsAndUpdates.publish_to_students')}</span>
                </button>
              </form>
            ) : (
              <form onSubmit={handleMaterialSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1.5">
                    {t('ui.faculty_pages_MaterialsAndUpdates.material_category')}
                  </label>
                  <div className="grid grid-cols-2 gap-1.5">
                    {(
                      [
                        { id: 'lecture', label: t('ui.faculty_pages_MaterialsAndUpdates.cat_lecture') },
                        { id: 'lab', label: t('ui.faculty_pages_MaterialsAndUpdates.cat_lab') },
                        { id: 'summary', label: t('ui.faculty_pages_MaterialsAndUpdates.cat_summary') },
                        { id: 'past-exam', label: t('ui.faculty_pages_MaterialsAndUpdates.cat_past_exam') },
                      ] as const
                    ).map((cat) => (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setMatType(cat.id)}
                        className={`py-2 px-2 rounded-lg border font-semibold transition-all cursor-pointer truncate ${
                          matType === cat.id
                            ? 'bg-blue-50 text-blue-700 border-blue-300'
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {cat.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {t('ui.faculty_pages_MaterialsAndUpdates.material_title')}
                  </label>
                  <input
                    type="text"
                    required
                    value={matTitle}
                    onChange={(e) => setMatTitle(e.target.value)}
                    placeholder={t('ui.faculty_pages_MaterialsAndUpdates.material_title_placeholder')}
                    className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {t('ui.faculty_pages_MaterialsAndUpdates.attach_file')}
                  </label>
                  <label className="flex items-center justify-between gap-2 px-3 py-2.5 bg-slate-50 border border-dashed border-slate-300 hover:border-blue-400 rounded-xl cursor-pointer">
                    <span className="inline-flex items-center gap-2 text-slate-600 truncate">
                      <Paperclip className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                      <span className="truncate">
                        {matFileName || t('ui.faculty_pages_MaterialsAndUpdates.choose_file_hint')}
                      </span>
                    </span>
                    <span className="text-[11px] font-mono text-slate-400 shrink-0">
                      {matFileSize}
                    </span>
                    <input type="file" onChange={handleFilePick} className="hidden" />
                  </label>
                </div>

                <label className="flex items-center gap-2 text-slate-600 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={notifyInFeed}
                    onChange={(e) => setNotifyInFeed(e.target.checked)}
                    className="rounded border-slate-300 text-blue-600"
                  />
                  <span>{t('ui.faculty_pages_MaterialsAndUpdates.notify_students_in_feed')}</span>
                </label>

                <button
                  type="submit"
                  className="w-full h-9 inline-flex items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>{t('ui.faculty_pages_MaterialsAndUpdates.publish_material_btn')}</span>
                </button>
              </form>
            )}
          </div>

          {/* Right: Live Synced Course Feed & Published Materials */}
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex p-1 bg-slate-200/75 rounded-xl text-xs font-semibold border border-slate-200">
              <button
                type="button"
                onClick={() => setFeedTab('broadcasts')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  feedTab === 'broadcasts'
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Megaphone className="w-3.5 h-3.5" />
                <span>
                  {t('ui.faculty_pages_MaterialsAndUpdates.course_broadcasts')} ({broadcasts.length})
                </span>
              </button>
              <button
                type="button"
                onClick={() => setFeedTab('materials')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all cursor-pointer ${
                  feedTab === 'materials'
                    ? 'bg-white text-slate-900 shadow-xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <FolderGit2 className="w-3.5 h-3.5" />
                <span>
                  {t('ui.faculty_pages_MaterialsAndUpdates.published_materials')} ({materials.length})
                </span>
              </button>
            </div>

            {feedTab === 'broadcasts' ? (
              <div className="space-y-3">
                {broadcasts.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                    {t('ui.faculty_pages_MaterialsAndUpdates.no_broadcasts_yet')}
                  </div>
                ) : (
                  broadcasts.map((bc) => {
                    const meta = broadcastMeta(bc.type);
                    const TypeIcon = meta.icon;
                    return (
                      <div
                        key={bc.id}
                        className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs space-y-2"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold border ${meta.badge}`}
                            >
                              <TypeIcon className="w-3 h-3" />
                              {meta.label}
                            </span>
                            <span className="text-[11px] font-semibold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                              {bc.channel === 'ta' ? 'TA' : 'Doctor'} · {bc.authorName}
                            </span>
                          </div>
                          <span className="text-[11px] text-slate-400">{bc.createdAt}</span>
                        </div>

                        <h3 className="text-sm font-bold text-slate-900">{bc.title}</h3>
                        <p className="text-xs text-slate-600 leading-relaxed">{bc.body}</p>

                        {bc.attachmentTitle && (
                          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 border border-slate-200 text-[11px] font-medium text-slate-700">
                            <FileText className="w-3.5 h-3.5 text-blue-600" />
                            <span>{bc.attachmentTitle}</span>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            ) : (
              <div className="space-y-2.5">
                {materials.length === 0 ? (
                  <div className="bg-white border border-slate-200 rounded-2xl p-8 text-center text-xs text-slate-500">
                    {t('ui.faculty_pages_MaterialsAndUpdates.no_materials_yet')}
                  </div>
                ) : (
                  materials.map((mat) => (
                    <div
                      key={mat.id}
                      className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 text-blue-700 flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4" />
                        </div>
                        <div className="min-w-0">
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                            {mat.title}
                          </h4>
                          <p className="text-[11px] text-slate-500 truncate">
                            {mat.uploadedBy} · {mat.uploadDate} · {mat.fileSize}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                          {mat.fileType}
                        </span>
                        <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                          {mat.type}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

