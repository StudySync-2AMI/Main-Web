import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockProjectListings } from '../data/campusExtendedData';
import { ProjectListing } from '../types/campusLife';
import { currentUser } from '../data/mockData';
import { User } from '../types/chat';
import { useTranslation } from '../context/LanguageContext';
import { UserProfileModal } from '../components/profile/UserProfileModal';
import { 
  Users, 
  Plus, 
  Sparkles, 
  Rocket, 
  CheckCircle2, 
  UserPlus, 
  MessageSquare,
  Search,
  X
} from 'lucide-react';

export const TeammateMatcherPage: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const isAr = language === 'ar';
  const [projects, setProjects] = useState<ProjectListing[]>(mockProjectListings);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [inspectedUser, setInspectedUser] = useState<User | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'graduation' | 'course_project' | 'hackathon'>('graduation');
  const [description, setDescription] = useState('');
  const [neededRoles, setNeededRoles] = useState('Flutter Dev, Backend Dev, UI Designer');

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newProj: ProjectListing = {
      id: 'proj-' + Date.now(),
      title,
      titleAr: title,
      category,
      creator: currentUser,
      description,
      descriptionAr: description,
      neededRoles: neededRoles.split(',').map((r) => r.trim()).filter(Boolean),
      currentTeamSize: 1,
      maxTeamSize: 4,
      tags: ['New', category],
      status: 'Open',
      postedAt: 'Just now',
    };

    setProjects([newProj, ...projects]);
    setShowModal(false);
    setTitle('');
    setDescription('');
  };

  const filtered = projects.filter((p) => {
    const matchCat = selectedCategory === 'ALL' || p.category === selectedCategory;
    const matchSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.neededRoles.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
            {isAr ? 'منصة تكوين فرق المشاريع الجامعية' : 'Teammate & Project Partner Matcher'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'شركاء مشاريع التخرج والهاكاثونات' : 'Find Your Dream Project Team'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'ابحث عن زملاء لمشاريع التخرج، مشاريع المقررات البرمجية، أو الهاكاثونات التقنية بناءً على المهارات المطلوبة.'
              : 'Connect with peers for graduation projects, course assignments, and hackathon teams based on skills.'}
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'إعلان عن فكرة مشروع / طلب فريق' : 'Post Team Call / Idea'}</span>
        </button>
      </div>

      {/* Filter Bar */}
      <div className="flex flex-wrap items-center gap-3">
        <select
          value={selectedCategory}
          onChange={(e) => setSelectedCategory(e.target.value)}
          className="text-xs font-bold bg-white border border-slate-300 rounded-xl px-3 py-2 text-slate-700 focus:outline-none focus:border-teal-500 shadow-2xs"
        >
          <option value="ALL">{isAr ? 'كافة أنواع المشاريع' : 'All Project Types'}</option>
          <option value="graduation">{isAr ? 'مشاريع التخرج (Senior Project)' : 'Graduation Projects'}</option>
          <option value="course_project">{isAr ? 'مشاريع المقررات الدراسية' : 'Course Projects'}</option>
          <option value="hackathon">{isAr ? 'هاكاثونات ومسابقات برمجية' : 'Hackathons'}</option>
        </select>

        <div className="relative flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={isAr ? 'بحث بالمهارة، فكرة المشروع، أو التقنية...' : 'Search by skill, idea, or role...'}
            className="w-full pl-9 rtl:pr-9 rtl:pl-3 pr-3 py-2 text-xs bg-white text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 shadow-2xs"
          />
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {filtered.map((proj) => {
          const isGraduation = proj.category === 'graduation';

          return (
            <div
              key={proj.id}
              className="bg-white border border-slate-200 hover:border-teal-400 rounded-3xl p-6 shadow-xs hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span
                    className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${
                      isGraduation
                        ? 'bg-purple-50 text-purple-800 border-purple-200'
                        : proj.category === 'hackathon'
                        ? 'bg-amber-50 text-amber-800 border-amber-200'
                        : 'bg-blue-50 text-blue-800 border-blue-200'
                    }`}
                  >
                    {isGraduation
                      ? (isAr ? 'مشروع تخرج رسمي' : 'Graduation Project')
                      : proj.category === 'hackathon'
                      ? (isAr ? 'هاكاثون تقني' : 'Hackathon')
                      : (isAr ? 'مشروع مقرر دراسي' : 'Course Project')}
                  </span>

                  <span className="text-xs font-semibold text-slate-500">
                    {proj.currentTeamSize} / {proj.maxTeamSize} {isAr ? 'أعضاء' : 'Members'}
                  </span>
                </div>

                <h3 className="font-extrabold text-slate-900 text-sm mb-1.5 leading-snug">
                  {isAr ? proj.titleAr : proj.title}
                </h3>

                <p className="text-xs text-slate-600 leading-relaxed mb-3">
                  {isAr ? proj.descriptionAr : proj.description}
                </p>

                {/* Needed Roles */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                    {isAr ? 'الأدوار والمهارات المطلوبة للفريق:' : 'Needed Roles / Skills:'}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.neededRoles.map((role, idx) => (
                      <span
                        key={idx}
                        className="bg-teal-50 text-teal-800 font-bold text-[11px] px-2.5 py-0.5 rounded-lg border border-teal-200"
                      >
                        + {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => setInspectedUser(proj.creator)}
                  className="flex items-center gap-2 text-left rtl:text-right hover:opacity-80 transition-opacity cursor-pointer"
                  title={isAr ? `عرض الملف الشخصي لـ ${proj.creator.name}` : `View ${proj.creator.name}'s profile`}
                >
                  <img
                    src={proj.creator.avatar}
                    alt={proj.creator.name}
                    className="w-7 h-7 rounded-xl object-cover ring-1 ring-slate-200"
                  />
                  <div>
                    <span className="font-bold text-slate-800 block text-[11px] leading-tight hover:text-teal-700">
                      {isAr && proj.creator.nameAr ? proj.creator.nameAr : proj.creator.name}
                    </span>
                    <span className="text-[10px] text-slate-400">{proj.postedAt}</span>
                  </div>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      const introMsg = isAr
                        ? `مرحباً ${proj.creator.nameAr || proj.creator.name}، شاهدت مشروعك "${proj.title}" في منصة البحث عن فرق وأود الانضمام للفريق!`
                        : `Hi ${proj.creator.name}, I saw your project "${proj.title}" on the Teammate Matcher and would love to join your team!`;
                      navigate(`/student/campus/chat?dm=${proj.creator.id}&prefill=${encodeURIComponent(introMsg)}`);
                    }}
                    className="flex items-center gap-1 px-3.5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{isAr ? 'تواصل مع قائد الفريق' : 'Message Leader'}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* New Project Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">
                {isAr ? 'إعلان عن مشروع جديد / طلب أعضاء' : 'Post Team Recruitment'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'عنوان المشروع أو الفكرة:' : 'Project Title:'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Distributed Video Streaming Architecture"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'نوع المشروع:' : 'Category:'}
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold focus:outline-none focus:border-teal-500"
                >
                  <option value="graduation">{isAr ? 'مشروع تخرج رسمي' : 'Graduation Project'}</option>
                  <option value="course_project">{isAr ? 'مشروع مقرر دراسي' : 'Course Project'}</option>
                  <option value="hackathon">{isAr ? 'هاكاثون ومسابقة' : 'Hackathon'}</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'الأدوار والمهارات المطلوبة (مفصولة بفواصل):' : 'Roles Needed (comma-separated):'}
                </label>
                <input
                  type="text"
                  value={neededRoles}
                  onChange={(e) => setNeededRoles(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'شرح مختصر عن المشروع والمتطلبات:' : 'Brief Description:'}
                </label>
                <textarea
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="pt-3 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 font-medium text-slate-600 hover:bg-slate-100 rounded-xl cursor-pointer"
                >
                  {t('common.cancel')}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-sm cursor-pointer"
                >
                  {isAr ? 'نشر الإعلان' : 'Publish Call'}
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

