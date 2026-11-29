import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { mockForumQuestions } from '../data/campusExtendedData';
import { ForumQuestion } from '../types/campusLife';
import { currentUser } from '../data/mockData';
import { User } from '../types/chat';
import { useTranslation } from '../context/LanguageContext';
import { UserProfileModal } from '../components/profile/UserProfileModal';
import { 
  HelpCircle, 
  MessageSquare, 
  ThumbsUp, 
  CheckCircle2, 
  Plus, 
  Search,
  Tag,
  ShieldCheck,
  Hash
} from 'lucide-react';

export const ForumPage: React.FC = () => {
  const navigate = useNavigate();
  const { t, language } = useTranslation();
  const isAr = language === 'ar';
  const [questions, setQuestions] = useState<ForumQuestion[]>(mockForumQuestions);
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [inspectedUser, setInspectedUser] = useState<User | null>(null);

  // Form states
  const [title, setTitle] = useState('');
  const [courseCode, setCourseCode] = useState('CS301');
  const [content, setContent] = useState('');
  const [tagsStr, setTagsStr] = useState('algorithms, dynamic-programming');

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newQ: ForumQuestion = {
      id: 'q-' + Date.now(),
      title,
      content,
      author: currentUser,
      courseCode,
      tags: tagsStr.split(',').map((t) => t.trim()).filter(Boolean),
      upvotes: 1,
      answersCount: 0,
      isResolved: false,
      createdAt: 'Just now',
    };

    setQuestions([newQ, ...questions]);
    setShowModal(false);
    setTitle('');
    setContent('');
  };

  const handleUpvote = (id: string) => {
    setQuestions(
      questions.map((q) => (q.id === id ? { ...q, upvotes: q.upvotes + 1 } : q))
    );
  };

  const filtered = questions.filter(
    (q) =>
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
            {isAr ? 'منصة الأسئلة والنقاشات البرمجية' : 'Faculty Q&A Knowledge Forum'}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {isAr ? 'مجتمع الأسئلة البرمجية وحلول اللابات' : 'Peer Q&A & Code Forum'}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {isAr
              ? 'اطرح استفساراتك البرمجية، وشارك حلول الأخطاء المعقدة، واحصل على إجابات معتمدة من المعيدين والزملاء المتفوقين.'
              : 'Ask coding questions, resolve lab compilation bugs, and get TA-verified solutions.'}
          </p>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-1.5 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{isAr ? 'طرح سؤال جديد' : 'Ask Question'}</span>
        </button>
      </div>

      {/* Search Input */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={isAr ? 'ابحث في الأسئلة والحلول السابقة...' : 'Search questions, topics, errors...'}
          className="w-full pl-9 rtl:pr-9 rtl:pl-3 pr-3 py-2.5 text-xs bg-white text-slate-800 rounded-2xl border border-slate-200 focus:outline-none focus:border-teal-500 shadow-2xs"
        />
      </div>

      {/* Questions Stream */}
      <div className="space-y-4">
        {filtered.map((q) => (
          <div
            key={q.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4 hover:border-teal-300 transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate(`/student/campus/chat?channel=ch-${q.courseCode.toLowerCase()}`)}
                    className="flex items-center gap-1 text-xs font-bold text-teal-800 bg-teal-50 hover:bg-teal-100 px-2.5 py-0.5 rounded-lg border border-teal-200 font-mono transition-colors cursor-pointer"
                    title={isAr ? `الانتقال لقناة مقرر ${q.courseCode}` : `Open #${q.courseCode} channel`}
                  >
                    <Hash className="w-3 h-3 text-teal-600" />
                    <span>{q.courseCode}</span>
                  </button>
                  {q.isResolved && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200 flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" />
                      <span>{isAr ? 'محلول' : 'Resolved'}</span>
                    </span>
                  )}
                </div>

                <h3 className="font-extrabold text-sm text-slate-900 mt-1">{q.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{q.content}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {q.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-lg border border-slate-200 font-mono"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Upvote Box */}
              <button
                onClick={() => handleUpvote(q.id)}
                className="flex flex-col items-center p-2.5 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-2xl transition-all cursor-pointer shrink-0"
              >
                <ThumbsUp className="w-4 h-4 text-teal-600" />
                <span className="font-black text-xs text-slate-800 mt-1">{q.upvotes}</span>
              </button>
            </div>

            {/* TA Verified Best Answer */}
            {q.bestAnswer && (
              <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-2xl text-xs space-y-2 text-slate-800">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setInspectedUser(q.bestAnswer!.author)}
                    className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer"
                    title={isAr ? `عرض الملف الشخصي لـ ${q.bestAnswer.author.name}` : `View ${q.bestAnswer.author.name}'s profile`}
                  >
                    <img
                      src={q.bestAnswer.author.avatar}
                      alt={q.bestAnswer.author.name}
                      className="w-6 h-6 rounded-lg object-cover ring-1 ring-emerald-300"
                    />
                    <span className="font-bold text-slate-900 text-[11px] hover:text-teal-700">
                      {isAr && q.bestAnswer.author.nameAr ? q.bestAnswer.author.nameAr : q.bestAnswer.author.name}
                    </span>
                  </button>

                  <div className="flex items-center gap-2">
                    {q.bestAnswer.isVerifiedByTA && (
                      <span className="flex items-center gap-1 text-[10px] font-black text-emerald-800 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-700" />
                        <span>{isAr ? 'إجابة معتمدة رسمياً' : 'TA Verified'}</span>
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        const prefill = isAr
                          ? `مرحباً أستاذ/معيد ${q.bestAnswer!.author.nameAr || q.bestAnswer!.author.name}، لدي استفسار بخصوص إجابتك على سؤال "${q.title}" في المنتدى.`
                          : `Hi ${q.bestAnswer!.author.name}, I had a quick follow-up question regarding your answer on "${q.title}" in the Forum.`;
                        navigate(`/student/campus/chat?dm=${q.bestAnswer!.author.id}&prefill=${encodeURIComponent(prefill)}`);
                      }}
                      className="flex items-center gap-1 text-[10px] font-bold text-teal-800 bg-teal-100/70 hover:bg-teal-200 px-2 py-0.5 rounded-full transition-colors cursor-pointer"
                    >
                      <MessageSquare className="w-3 h-3 text-teal-700" />
                      <span>{isAr ? 'محادثة خاصة' : 'Ask in DM'}</span>
                    </button>
                  </div>
                </div>

                <p className="leading-relaxed bg-white/70 p-3 rounded-xl border border-emerald-100">
                  {q.bestAnswer.content}
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Ask Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-base">
                {isAr ? 'طرح سؤال برمجى / أكاديمي' : 'Ask Question'}
              </h3>
              <button
                onClick={() => setShowModal(false)}
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handlePost} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'المقرر ذو الصلة:' : 'Course:'}
                </label>
                <select
                  value={courseCode}
                  onChange={(e) => setCourseCode(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold focus:outline-none focus:border-teal-500"
                >
                  <option value="CS301">CS301 - Advanced Algorithms</option>
                  <option value="CS302">CS302 - Operating Systems</option>
                  <option value="AI304">AI304 - Deep Learning</option>
                  <option value="IS305">IS305 - Cloud Databases</option>
                  <option value="SE303">SE303 - Software Architecture</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'عنوان المشكلة أو السؤال:' : 'Question Title:'}
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Segmentation fault when allocating 2D array in C"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'تفاصيل السؤال والكود:' : 'Details & Code:'}
                </label>
                <textarea
                  rows={3}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 font-mono text-[11px]"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  {isAr ? 'الوسوم (tags):' : 'Tags (comma separated):'}
                </label>
                <input
                  type="text"
                  value={tagsStr}
                  onChange={(e) => setTagsStr(e.target.value)}
                  placeholder="c++, algorithms, pointer"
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
                  {isAr ? 'نشر السؤال' : 'Post'}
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

