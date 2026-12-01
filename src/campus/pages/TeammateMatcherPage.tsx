import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { mockProjectListings } from '../data/campusExtendedData';
import { currentUser, sampleCourses } from '../data/mockData';
import { ProjectListing } from '../types/campusLife';
import { User } from '../types/chat';
import { useTranslation } from '../../shared/LanguageContext';
import { UserProfileModal } from '../components/profile/UserProfileModal';
import {
  Users,
  Plus,
  MessageSquare,
  Search,
  X,
  Trash2,
} from 'lucide-react';

interface CourseFilterOption {
  code: string;
  label: string;
  labelAr: string;
  fullName: string;
  fullNameAr: string;
}

export const TeammateMatcherPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';

  const [projects, setProjects] = useState<ProjectListing[]>(mockProjectListings);
  const [selectedCourse, setSelectedCourse] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [inspectedUser, setInspectedUser] = useState<User | null>(null);

  // Create form states
  const [courseCode, setCourseCode] = useState<string>(sampleCourses[0]?.code || 'CS301');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [currentSize, setCurrentSize] = useState(1);
  const [maxSize, setMaxSize] = useState(3);
  const [skillsInput, setSkillsInput] = useState('');

  const courseOptions: CourseFilterOption[] = useMemo(
    () => [
      ...sampleCourses.map((c) => ({
        code: c.code,
        label: c.code,
        labelAr: c.code,
        fullName: c.title,
        fullNameAr: c.titleAr,
      })),
      {
        code: 'GRAD',
        label: t('ui.campus_pages_TeammateMatcherPage.course_grad_label'),
        labelAr: t('ui.campus_pages_TeammateMatcherPage.course_grad_label'),
        fullName: t('ui.campus_pages_TeammateMatcherPage.course_grad_full'),
        fullNameAr: t('ui.campus_pages_TeammateMatcherPage.course_grad_full'),
      },
      {
        code: 'OTHER',
        label: t('ui.campus_pages_TeammateMatcherPage.course_other_label'),
        labelAr: t('ui.campus_pages_TeammateMatcherPage.course_other_label'),
        fullName: t('ui.campus_pages_TeammateMatcherPage.course_other_full'),
        fullNameAr: t('ui.campus_pages_TeammateMatcherPage.course_other_full'),
      },
    ],
    [t]
  );

  const myCourseCodes = useMemo(
    () => new Set([...sampleCourses.map((c) => c.code), 'GRAD', 'OTHER']),
    []
  );

  useEffect(() => {
    const wantsNew = searchParams.get('new') === '1';
    const courseParam = searchParams.get('course')?.toUpperCase();
    if (courseParam && myCourseCodes.has(courseParam)) {
      setSelectedCourse(courseParam);
      setCourseCode(courseParam);
    }
    if (wantsNew) {
      setShowModal(true);
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev);
        next.delete('new');
        return next;
      }, { replace: true });
    }
  }, [searchParams, myCourseCodes, setSearchParams]);

  const courseCounts = useMemo(() => {
    const counts: Record<string, number> = { ALL: 0 };
    for (const p of projects) {
      if (!myCourseCodes.has(p.courseCode)) continue;
      counts.ALL += 1;
      counts[p.courseCode] = (counts[p.courseCode] || 0) + 1;
    }
    return counts;
  }, [projects, myCourseCodes]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects
      .filter((p) => {
        if (!myCourseCodes.has(p.courseCode)) return false;
        if (selectedCourse !== 'ALL' && p.courseCode !== selectedCourse) return false;
        if (!q) return true;
        return (
          p.courseCode.toLowerCase().includes(q) ||
          (p.courseName || '').toLowerCase().includes(q) ||
          p.title.toLowerCase().includes(q) ||
          p.titleAr.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.descriptionAr.toLowerCase().includes(q) ||
          p.creator.name.toLowerCase().includes(q) ||
          (p.skills || []).some((s) => s.toLowerCase().includes(q))
        );
      })
      .sort((a, b) => {
        if (a.status === b.status) return 0;
        return a.status === 'Open' ? -1 : 1;
      });
  }, [projects, myCourseCodes, selectedCourse, searchQuery]);

  const handleOpenCreateModal = () => {
    if (selectedCourse !== 'ALL') {
      setCourseCode(selectedCourse);
    }
    setShowModal(true);
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const chosen = courseOptions.find((c) => c.code === courseCode);
    const safeMax = Math.max(2, maxSize);
    const safeCurrent = Math.min(Math.max(1, currentSize), safeMax - 1);
    const parsedSkills = skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const newProj: ProjectListing = {
      id: 'proj-' + Date.now(),
      courseCode,
      courseName: chosen?.fullName,
      courseNameAr: chosen?.fullNameAr,
      title: title.trim(),
      titleAr: title.trim(),
      creator: currentUser,
      description: description.trim(),
      descriptionAr: description.trim(),
      skills: parsedSkills.length > 0 ? parsedSkills : undefined,
      currentTeamSize: safeCurrent,
      maxTeamSize: safeMax,
      status: 'Open',
      postedAt: t('ui.campus_pages_TeammateMatcherPage.just_now'),
    };

    setProjects([newProj, ...projects]);
    setShowModal(false);
    setTitle('');
    setDescription('');
    setSkillsInput('');
    setCurrentSize(1);
    setMaxSize(3);
  };

  const toggleStatus = (id: string) => {
    setProjects((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, status: p.status === 'Open' ? 'Filled' : 'Open' } : p
      )
    );
  };

  const deletePost = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
  };

  const getCourseDisplayName = (proj: ProjectListing) => {
    const matched = courseOptions.find((c) => c.code === proj.courseCode);
    if (matched) {
      if (proj.courseCode === 'GRAD' || proj.courseCode === 'OTHER') {
        return isAr ? matched.fullNameAr : matched.fullName;
      }
      return `${proj.courseCode} · ${isAr ? matched.fullNameAr : matched.fullName}`;
    }
    return proj.courseName ? `${proj.courseCode} · ${proj.courseName}` : proj.courseCode;
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-5 bg-slate-50">
      {/* Compact Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-slate-900">
            {t('ui.campus_pages_TeammateMatcherPage.teammate_finder')}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {t('ui.campus_pages_TeammateMatcherPage.matches_from_your_classes_gradua')}
          </p>
        </div>

        <button
          onClick={handleOpenCreateModal}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold shadow-xs transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t('ui.campus_pages_TeammateMatcherPage.post_request')}</span>
        </button>
      </div>

      {/* Class Filter Pills & Search */}
      <div className="bg-white border border-slate-200 rounded-2xl p-3 space-y-3 shadow-2xs">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          <button
            type="button"
            onClick={() => setSelectedCourse('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
              selectedCourse === 'ALL'
                ? 'bg-slate-900 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
            }`}
          >
            <span>{t('ui.campus_pages_TeammateMatcherPage.all')}</span>
            <span
              className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                selectedCourse === 'ALL'
                  ? 'bg-white/20 text-white'
                  : 'bg-white text-slate-500'
              }`}
            >
              {courseCounts.ALL || 0}
            </span>
          </button>

          {courseOptions.map((c) => {
            const count = courseCounts[c.code] || 0;
            const active = selectedCourse === c.code;
            return (
              <button
                key={c.code}
                type="button"
                onClick={() => setSelectedCourse(c.code)}
                title={isAr ? c.fullNameAr : c.fullName}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-teal-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <span>{isAr ? c.labelAr : c.label}</span>
                {count > 0 && (
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                      active
                        ? 'bg-white/20 text-white'
                        : 'bg-white text-slate-600'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              t('ui.campus_pages_TeammateMatcherPage.search_by_class_project_or_stude')
            }
            className="w-full pl-9 rtl:pr-9 rtl:pl-3 pr-8 py-2 text-xs bg-slate-50 text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:bg-white focus:border-teal-500"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute right-2.5 rtl:left-2.5 rtl:right-auto top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-2xl p-10 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
            <Users className="w-5 h-5" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800">
              {t('ui.campus_pages_TeammateMatcherPage.no_teammate_requests_yet')}
            </p>
            <p className="text-xs text-slate-500 mt-1">
              {selectedCourse !== 'ALL'
                ? t('ui.campus_pages_TeammateMatcherPage.be_the_first_to_post_a_request_h')
                : t('ui.campus_pages_TeammateMatcherPage.try_clearing_your_search_or_post')}
            </p>
          </div>
          <button
            type="button"
            onClick={handleOpenCreateModal}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-semibold cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{t('ui.campus_pages_TeammateMatcherPage.post_request')}</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((proj) => {
            const isOwner = proj.creator.id === currentUser.id;
            const isOpen = proj.status === 'Open';
            const spotsLeft = Math.max(0, proj.maxTeamSize - proj.currentTeamSize);

            return (
              <div
                key={proj.id}
                className={`bg-white border rounded-2xl p-5 transition-all flex flex-col justify-between gap-4 ${
                  isOpen
                    ? 'border-slate-200 hover:border-teal-300 shadow-2xs'
                    : 'border-slate-200/80 opacity-75'
                }`}
              >
                <div className="space-y-2.5">
                  {/* Top Row: Class Badge & Spots Left */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <button
                      type="button"
                      onClick={() => setSelectedCourse(proj.courseCode)}
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer truncate max-w-[70%]"
                      title={getCourseDisplayName(proj)}
                    >
                      {getCourseDisplayName(proj)}
                    </button>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <span className="text-[11px] text-slate-400 font-medium">
                        {proj.currentTeamSize}/{proj.maxTeamSize}
                      </span>
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          isOpen
                            ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                            : 'bg-slate-100 text-slate-500 border border-slate-200'
                        }`}
                      >
                        {isOpen
                          ? t('ui.campus_pages_TeammateMatcherPage.text', { v0: spotsLeft, v1: spotsLeft === 1 ? 'spot left' : 'spots left' })
                          : t('ui.campus_pages_TeammateMatcherPage.full')}
                      </span>
                    </div>
                  </div>

                  {/* Title & Note */}
                  <div>
                    <h3 className="font-bold text-slate-900 text-sm leading-snug">
                      {isAr ? proj.titleAr : proj.title}
                    </h3>
                    {(isAr ? proj.descriptionAr : proj.description) && (
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">
                        {isAr ? proj.descriptionAr : proj.description}
                      </p>
                    )}
                  </div>

                  {/* Optional Skills */}
                  {proj.skills && proj.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {proj.skills.map((skill, idx) => (
                        <span
                          key={idx}
                          className="bg-slate-100 text-slate-600 font-medium text-[11px] px-2 py-0.5 rounded-md"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Footer */}
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setInspectedUser(proj.creator)}
                    className="flex items-center gap-2 text-left rtl:text-right hover:opacity-80 transition-opacity cursor-pointer min-w-0"
                    title={
                      t('ui.campus_pages_TeammateMatcherPage.view_s_profile', { v0: proj.creator.name })
                    }
                  >
                    <img
                      src={proj.creator.avatar}
                      alt={proj.creator.name}
                      className="w-7 h-7 rounded-full object-cover ring-1 ring-slate-200 shrink-0"
                    />
                    <div className="min-w-0">
                      <span className="font-semibold text-slate-800 block text-xs leading-tight truncate hover:text-teal-700">
                        {isAr && proj.creator.nameAr ? proj.creator.nameAr : proj.creator.name}
                      </span>
                      <span className="text-[10px] text-slate-400">{proj.postedAt}</span>
                    </div>
                  </button>

                  {isOwner ? (
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => toggleStatus(proj.id)}
                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-slate-200 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                      >
                        {isOpen
                          ? t('ui.campus_pages_TeammateMatcherPage.mark_full')
                          : t('ui.campus_pages_TeammateMatcherPage.reopen')}
                      </button>
                      <button
                        type="button"
                        onClick={() => deletePost(proj.id)}
                        title={t('ui.campus_pages_TeammateMatcherPage.delete')}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      disabled={!isOpen}
                      onClick={() => {
                        const introMsg = t('ui.campus_pages_TeammateMatcherPage.hi_i_saw_your_post_on_teammate_f', { v0: proj.creator.name, v1: proj.courseCode, v2: proj.title, v3: proj.creator.nameAr || proj.creator.name, v4: proj.titleAr });
                        navigate(
                          `/student/campus/chat?dm=${proj.creator.id}&prefill=${encodeURIComponent(introMsg)}`
                        );
                      }}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold transition-colors shrink-0 ${
                        isOpen
                          ? 'bg-teal-600 hover:bg-teal-700 text-white cursor-pointer'
                          : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>{t('ui.campus_pages_TeammateMatcherPage.message')}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Post Request Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-md w-full p-5 shadow-xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm">
                {t('ui.campus_pages_TeammateMatcherPage.post_teammate_request')}
              </h3>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 p-1 rounded-lg cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {t('ui.campus_pages_TeammateMatcherPage.class_project')}
                </label>
                <select
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-800 focus:outline-none focus:border-teal-500"
                >
                  {courseOptions.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code === 'GRAD' || c.code === 'OTHER'
                        ? isAr
                          ? c.fullNameAr
                          : c.fullName
                        : `${c.code} — ${isAr ? c.fullNameAr : c.fullName}`}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {t('ui.campus_pages_TeammateMatcherPage.title')}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={
                    t('ui.campus_pages_TeammateMatcherPage.e_g_looking_for_1_partner_for_ra')
                  }
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {t('ui.campus_pages_TeammateMatcherPage.current_members')}
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={Math.max(1, maxSize - 1)}
                    value={currentSize}
                    onChange={(e) => setCurrentSize(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    {t('ui.campus_pages_TeammateMatcherPage.total_team_size')}
                  </label>
                  <input
                    type="number"
                    min={2}
                    max={10}
                    value={maxSize}
                    onChange={(e) => setMaxSize(Number(e.target.value))}
                    className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {t('ui.campus_pages_TeammateMatcherPage.note_optional')}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder={
                    t('ui.campus_pages_TeammateMatcherPage.lab_section_what_you_have_so_far')
                  }
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  {t('ui.campus_pages_TeammateMatcherPage.skills_stack_optional')}
                </label>
                <input
                  type="text"
                  value={skillsInput}
                  onChange={(e) => setSkillsInput(e.target.value)}
                  placeholder="e.g. Python, React, C++"
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-semibold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-xs cursor-pointer"
                >
                  {t('ui.campus_pages_TeammateMatcherPage.post')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* User Profile Modal */}
      <UserProfileModal
        user={inspectedUser}
        onClose={() => setInspectedUser(null)}
        onSendMessage={(u) => navigate(`/student/campus/chat?dm=${u.id}`)}
      />
    </div>
  );
};
