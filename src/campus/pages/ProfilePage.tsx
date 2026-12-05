import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { currentUser as defaultUser, allUsersList, sampleCourses } from '../data/mockData';
import { mockStudentProfile } from '../../sis/data/sisData';
import { User } from '../types/chat';
import { UserProfileModal } from '../components/profile/UserProfileModal';
import { useTranslation } from '../../shared/LanguageContext';
import {
  Edit3,
  Globe,
  Mail,
  BookOpen,
  Users,
  Check,
  Search,
  MessageSquare,
  Shield,
  X,
  ExternalLink,
  Camera,
  ChevronRight,
  GraduationCap,
  Share2,
} from 'lucide-react';

interface SocialLinksState {
  linkedin: string;
  portfolio: string;
  github: string;
  scholar: string;
  behance: string;
  twitter: string;
  instagram: string;
}

const BANNER_PRESETS = [
  'bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900',
  'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600',
  'bg-gradient-to-r from-emerald-700 via-teal-700 to-slate-900',
  'bg-gradient-to-r from-slate-800 via-slate-700 to-zinc-800',
];

export const ProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation('campus');
  const { t: tSis } = useTranslation('sis');
  const isAr = language === 'ar';

  const [user, setUser] = useState<User>(defaultUser);
  const [bannerStyleIdx, setBannerStyleIdx] = useState(0);
  const [customBannerUrl, setCustomBannerUrl] = useState<string | undefined>(defaultUser.coverImage);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedUserForModal, setSelectedUserForModal] = useState<User | null>(null);
  const [searchDirectory, setSearchDirectory] = useState('');
  const [directoryFilter, setDirectoryFilter] = useState<'all' | 'students' | 'staff'>('all');
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Editable form fields
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio || '');
  const [socials, setSocials] = useState<SocialLinksState>({
    linkedin: user.linkedin || 'https://linkedin.com/in/kareem-tarek',
    portfolio: 'https://kareemtarek.me',
    github: user.github || 'https://github.com/kareemtarek',
    scholar: '',
    behance: '',
    twitter: 'https://x.com/kareemtarek',
    instagram: '',
  });

  // Privacy toggles
  const [showCourses, setShowCourses] = useState(true);
  const [allowDms, setAllowDms] = useState(true);
  const [showEmailPublicly, setShowEmailPublicly] = useState(false);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2500);
  };

  const handleBannerUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCustomBannerUrl(URL.createObjectURL(file));
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: name.trim() || prev.name,
      bio: bio.trim(),
      linkedin: socials.linkedin.trim() || undefined,
      github: socials.github.trim() || undefined,
    }));
    setIsEditing(false);
    showToast(t('ui.campus_pages_ProfilePage.profile_updated'));
  };

  const filteredDirectory = useMemo(() => {
    return allUsersList.filter((u) => {
      if (directoryFilter === 'students' && u.role !== 'student') return false;
      if (directoryFilter === 'staff' && u.role === 'student') return false;
      if (searchDirectory.trim()) {
        const q = searchDirectory.toLowerCase();
        const hay = `${u.name} ${u.nameAr || ''} ${u.department} ${u.faculty}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [directoryFilter, searchDirectory]);

  const socialItems = [
    { key: 'linkedin' as const, label: 'LinkedIn', url: socials.linkedin },
    { key: 'portfolio' as const, label: 'Website / Portfolio', url: socials.portfolio },
    { key: 'github' as const, label: 'GitHub', url: socials.github },
    { key: 'scholar' as const, label: 'Google Scholar', url: socials.scholar },
    { key: 'behance' as const, label: 'Behance', url: socials.behance },
    { key: 'twitter' as const, label: 'X (Twitter)', url: socials.twitter },
    { key: 'instagram' as const, label: 'Instagram', url: socials.instagram },
  ];

  const activeSocials = socialItems.filter((s) => s.url.trim().length > 0);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-6xl mx-auto space-y-6">
        {toastMsg && (
          <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white px-4 py-2.5 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </div>
        )}

        {/* HERO PROFILE CARD WITH BANNER */}
        <section className="bg-white border border-slate-200/90 rounded-2xl overflow-hidden shadow-xs">
          {/* Cover Banner */}
          <div className={`h-32 sm:h-44 w-full relative ${BANNER_PRESETS[bannerStyleIdx]}`}>
            {customBannerUrl && (
              <img
                src={customBannerUrl}
                alt="Profile banner"
                className="w-full h-full object-cover opacity-80"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

            {/* Top-right Actions */}
            <div className="absolute top-3.5 right-3.5 flex items-center gap-2">
              {isEditing && (
                <label className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-white/90 hover:bg-white text-slate-800 text-xs font-bold shadow-xs cursor-pointer backdrop-blur-xs">
                  <input type="file" accept="image/*" onChange={handleBannerUpload} className="sr-only" />
                  <Camera className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{t('ui.campus_pages_ProfilePage.change_banner')}</span>
                </label>
              )}
              <button
                type="button"
                onClick={() => setIsEditing((v) => !v)}
                className={`inline-flex items-center gap-1.5 h-8 px-3.5 rounded-xl text-xs font-bold shadow-xs cursor-pointer backdrop-blur-xs transition-colors ${
                  isEditing
                    ? 'bg-white text-slate-800 hover:bg-slate-100'
                    : 'bg-slate-900/80 hover:bg-slate-900 text-white border border-white/15'
                }`}
              >
                {isEditing ? <X className="w-3.5 h-3.5" /> : <Edit3 className="w-3.5 h-3.5" />}
                <span>{isEditing ? (t('ui.campus_pages_ProfilePage.cancel')) : t('ui.campus_pages_ProfilePage.edit_profile')}</span>
              </button>
            </div>
          </div>

          {/* Identity + Body */}
          <div className="px-5 sm:px-7 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 -mt-12 sm:-mt-14 mb-5 relative z-10">
              <div className="flex items-end gap-4">
                <div className="relative shrink-0">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover ring-4 ring-white shadow-md bg-slate-100"
                  />
                </div>

                <div className="pb-1 min-w-0">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight truncate">
                    {isAr && user.nameAr ? user.nameAr : user.name}
                  </h1>
                  <p className="text-xs sm:text-sm font-semibold text-blue-700 mt-0.5">
                    {user.department} • Level {user.level}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 text-slate-600 font-medium">
                  <GraduationCap className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate max-w-[260px]">{user.faculty}</span>
                </span>
              </div>
            </div>

            {!isEditing ? (
              <div className="space-y-5">
                {/* Bio */}
                {user.bio && (
                  <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">{user.bio}</p>
                )}

                {/* Social & Academic Links */}
                <div className="flex flex-wrap items-center gap-2">
                  {showEmailPublicly && (
                    <a
                      href={`mailto:${user.email}`}
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors"
                    >
                      <Mail className="w-3.5 h-3.5 text-slate-500" />
                      <span>{user.email}</span>
                    </a>
                  )}
                  {activeSocials.map((s) => (
                    <a
                      key={s.key}
                      href={s.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 h-8 px-3 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-200 text-xs font-semibold text-slate-700 hover:text-blue-700 transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 text-slate-400" />
                      <span>{s.label}</span>
                      <ExternalLink className="w-3 h-3 text-slate-400" />
                    </a>
                  ))}
                </div>

                {/* Official Academic Record Summary (Combined from SIS Profile) */}
                <div className="pt-4 border-t border-[var(--border-soft)] space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-xs font-bold uppercase tracking-wider text-[var(--ink-secondary)] flex items-center gap-1.5">
                      <Shield className="w-3.5 h-3.5 text-[var(--accent-oxford)]" />
                      <span>{tSis('profile.officialRecord')}</span>
                    </h2>
                    <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                      {mockStudentProfile.enrollmentStatus}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
                    <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-soft)]">
                      <span className="block text-[10px] font-bold text-[var(--ink-muted)] uppercase">
                        {tSis('common.academicId')}
                      </span>
                      <span className="font-mono font-bold text-[var(--ink-primary)] mt-0.5 block">
                        {mockStudentProfile.academicId}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-soft)]">
                      <span className="block text-[10px] font-bold text-[var(--ink-muted)] uppercase">
                        {tSis('common.nationalId')}
                      </span>
                      <span className="font-mono font-bold text-[var(--ink-primary)] mt-0.5 block">
                        {mockStudentProfile.nationalId}
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-soft)]">
                      <span className="block text-[10px] font-bold text-[var(--ink-muted)] uppercase">
                        {tSis('common.gpa')}
                      </span>
                      <span className="font-mono font-bold text-[var(--accent-oxford)] mt-0.5 block">
                        {mockStudentProfile.cumulativeGpa.toFixed(2)} / 4.00
                      </span>
                    </div>
                    <div className="p-2.5 rounded-xl bg-[var(--surface-subtle)] border border-[var(--border-soft)]">
                      <span className="block text-[10px] font-bold text-[var(--ink-muted)] uppercase">
                        {tSis('common.credits')}
                      </span>
                      <span className="font-bold text-[var(--accent-sage)] mt-0.5 block">
                        {mockStudentProfile.totalEarnedHours} / {mockStudentProfile.totalRequiredHours} hrs
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* Edit Form */
              <form onSubmit={handleSaveProfile} className="space-y-5 pt-2 text-xs">
                {/* Banner Theme Picker */}
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-bold text-slate-600 mr-1">
                    {t('ui.campus_pages_ProfilePage.banner_theme')}
                  </span>
                  {BANNER_PRESETS.map((cls, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setCustomBannerUrl(undefined);
                        setBannerStyleIdx(idx);
                      }}
                      className={`w-7 h-7 rounded-lg ${cls} cursor-pointer ring-offset-2 ${
                        !customBannerUrl && bannerStyleIdx === idx ? 'ring-2 ring-blue-600' : ''
                      }`}
                    />
                  ))}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {t('ui.campus_pages_ProfilePage.display_name')}
                  </label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full h-10 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    {t('ui.campus_pages_ProfilePage.bio')}
                  </label>
                  <textarea
                    rows={3}
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500 resize-none"
                  />
                </div>

                {/* Social & Academic Links Inputs */}
                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5 text-blue-600" />
                    {t('ui.campus_pages_ProfilePage.social_academic_links')}
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {socialItems.map((item) => (
                      <div key={item.key}>
                        <label className="block text-[11px] font-semibold text-slate-500 mb-1">
                          {item.label}
                        </label>
                        <input
                          type="url"
                          value={socials[item.key]}
                          onChange={(e) =>
                            setSocials((prev) => ({ ...prev, [item.key]: e.target.value }))
                          }
                          placeholder={`https://...`}
                          className="w-full h-9 px-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:bg-white focus:border-blue-500"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="submit"
                    className="h-10 px-6 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold cursor-pointer shadow-xs"
                  >
                    {t('ui.campus_pages_ProfilePage.save_changes')}
                  </button>
                </div>
              </form>
            )}
          </div>
        </section>

        {/* TWO-COLUMN CONTENT: Enrolled Courses + Privacy Controls */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
          {/* Enrolled Courses (7 cols) */}
          <section className="lg:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-blue-600" />
                <h2 className="text-sm font-bold text-slate-900">
                  {t('ui.campus_pages_ProfilePage.current_semester_courses')}
                </h2>
              </div>
              {!showCourses && (
                <span className="text-[11px] font-semibold text-slate-400">
                  {t('ui.campus_pages_ProfilePage.hidden_from_public_profile')}
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {sampleCourses.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => navigate(`/student/campus/chat?channel=ch-${c.code.toLowerCase()}`)}
                  className="p-3 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-blue-50/40 text-left rtl:text-right flex items-center justify-between gap-2 transition-colors cursor-pointer group"
                >
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono font-extrabold text-blue-700">
                      {c.code}
                    </span>
                    <p className="text-xs font-bold text-slate-900 truncate">{c.title}</p>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-blue-600 shrink-0 rtl:rotate-180" />
                </button>
              ))}
            </div>
          </section>

          {/* Privacy & Visibility Controls (5 cols) */}
          <aside className="lg:col-span-5 bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
              <Shield className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {t('ui.campus_pages_ProfilePage.privacy_visibility')}
              </h2>
            </div>

            <div className="divide-y divide-slate-100 text-xs">
              {[
                {
                  label: t('ui.campus_pages_ProfilePage.show_enrolled_courses'),
                  desc: t('ui.campus_pages_ProfilePage.visible_to_classmates_in_your_fa'),
                  value: showCourses,
                  toggle: () => setShowCourses((v) => !v),
                },
                {
                  label: t('ui.campus_pages_ProfilePage.allow_direct_messages'),
                  desc: t('ui.campus_pages_ProfilePage.peers_can_message_you_directly'),
                  value: allowDms,
                  toggle: () => setAllowDms((v) => !v),
                },
                {
                  label: t('ui.campus_pages_ProfilePage.show_university_email'),
                  desc: t('ui.campus_pages_ProfilePage.when_off_visible_to_faculty_tas_'),
                  value: showEmailPublicly,
                  toggle: () => setShowEmailPublicly((v) => !v),
                },
              ].map((item, idx) => (
                <div key={idx} className="py-3 flex items-center justify-between gap-3">
                  <div>
                    <p className="font-bold text-slate-900">{item.label}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={item.value}
                    onClick={item.toggle}
                    className={`w-10 h-5.5 rounded-full p-0.5 transition-colors cursor-pointer shrink-0 ${
                      item.value ? 'bg-blue-600' : 'bg-slate-200'
                    }`}
                  >
                    <span
                      className={`block w-4.5 h-4.5 rounded-full bg-white shadow-xs transition-transform ${
                        item.value ? 'translate-x-4.5 rtl:-translate-x-4.5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>
          </aside>
        </div>

        {/* Peer & Staff Directory */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-blue-600" />
              <h2 className="text-sm font-bold text-slate-900">
                {t('ui.campus_pages_ProfilePage.campus_peer_staff_directory')}
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={searchDirectory}
                  onChange={(e) => setSearchDirectory(e.target.value)}
                  placeholder={t('ui.campus_pages_ProfilePage.search_by_name_or_department')}
                  className="h-9 pl-8 pr-3 rtl:pr-8 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
                />
              </div>

              <div className="inline-flex bg-slate-100 p-1 rounded-xl text-xs font-semibold">
                {(
                  [
                    { id: 'all', label: t('ui.campus_pages_ProfilePage.all') },
                    { id: 'students', label: t('ui.campus_pages_ProfilePage.students') },
                    { id: 'staff', label: t('ui.campus_pages_ProfilePage.faculty_tas') },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDirectoryFilter(tab.id)}
                    className={`px-3 py-1 rounded-lg cursor-pointer ${
                      directoryFilter === tab.id
                        ? 'bg-white text-slate-900 shadow-2xs font-bold'
                        : 'text-slate-600'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {filteredDirectory.map((peer) => (
              <div
                key={peer.id}
                onClick={() => setSelectedUserForModal(peer)}
                className="p-3.5 rounded-xl border border-slate-200 hover:border-blue-300 hover:bg-slate-50/70 transition-colors cursor-pointer flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={peer.avatar}
                    alt={peer.name}
                    className="w-10 h-10 rounded-xl object-cover shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-slate-900 truncate">
                      {isAr && peer.nameAr ? peer.nameAr : peer.name}
                    </p>
                    <p className="text-[11px] text-slate-500 truncate">{peer.department}</p>
                    <span className="text-[10px] font-semibold text-blue-700 capitalize">
                      {peer.role}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/student/campus/chat?dm=${peer.id}`);
                  }}
                  aria-label="Message peer"
                  className="p-2 rounded-lg bg-slate-100 hover:bg-blue-50 text-slate-600 hover:text-blue-700 cursor-pointer shrink-0"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>

      {selectedUserForModal && (
        <UserProfileModal
          user={selectedUserForModal}
          onClose={() => setSelectedUserForModal(null)}
        />
      )}
    </div>
  );
};
