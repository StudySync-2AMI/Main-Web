import React from 'react';
import { User } from '../../types/chat';
import { allUsersList, currentUser } from '../../data/mockData';
import { useTranslation } from '../../context/LanguageContext';
import { 
  Users, 
  X, 
  MessageSquare, 
  ShieldCheck, 
  GraduationCap, 
  BookOpen, 
  Sparkles,
  Search
} from 'lucide-react';

interface ChannelMembersDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  channelName: string;
  onSelectUser: (user: User) => void;
  onStartDirectMessage: (user: User) => void;
}

export const ChannelMembersDrawer: React.FC<ChannelMembersDrawerProps> = ({
  isOpen,
  onClose,
  channelName,
  onSelectUser,
  onStartDirectMessage,
}) => {
  const { language } = useTranslation();
  const isAr = language === 'ar';
  const [search, setSearch] = React.useState('');

  if (!isOpen) return null;

  const filtered = allUsersList.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      (u.nameAr && u.nameAr.includes(search)) ||
      u.faculty.toLowerCase().includes(search.toLowerCase())
  );

  const doctors = filtered.filter((u) => u.role === 'doctor');
  const tas = filtered.filter((u) => u.role === 'ta');
  const students = filtered.filter((u) => u.role === 'student');

  return (
    <div
      role="region"
      aria-label={isAr ? 'قائمة أعضاء القناة' : 'Channel Members List'}
      className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 z-30 md:static w-72 max-w-[85vw] bg-white border-l rtl:border-l-0 rtl:border-r border-slate-200 flex flex-col h-full shrink-0 shadow-lg"
    >
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Users className="w-4 h-4 text-teal-600" />
          <h4 className="font-bold text-sm text-slate-900">
            {isAr ? 'أعضاء القناة' : 'Channel Members'} ({allUsersList.length})
          </h4>
        </div>
        <button
          onClick={onClose}
          aria-label={isAr ? 'إغلاق القائمة' : 'Close members panel'}
          className="p-1 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Search Members */}
      <div className="p-3 border-b border-slate-100">
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 rtl:right-2.5 rtl:left-auto top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isAr ? 'بحث عن عضو...' : 'Filter members...'}
            className="w-full pl-8 rtl:pr-8 rtl:pl-2.5 pr-2.5 py-1.5 text-xs bg-slate-50 text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500"
          />
        </div>
      </div>

      {/* Members Directory */}
      <div className="flex-1 overflow-y-auto p-3 space-y-4">
        {/* Doctors Section */}
        {doctors.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-black text-purple-700 uppercase tracking-wider flex items-center gap-1 px-1">
              <GraduationCap className="w-3 h-3" />
              <span>{isAr ? 'أساتذة المقرر (Doctors)' : 'Professors & Doctors'} — {doctors.length}</span>
            </span>
            {doctors.map((u) => renderMemberCard(u, isAr, onSelectUser, onStartDirectMessage))}
          </div>
        )}

        {/* TAs Section */}
        {tas.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-black text-blue-700 uppercase tracking-wider flex items-center gap-1 px-1">
              <ShieldCheck className="w-3 h-3" />
              <span>{isAr ? 'الهيئة المعاونة (TAs)' : 'Teaching Assistants'} — {tas.length}</span>
            </span>
            {tas.map((u) => renderMemberCard(u, isAr, onSelectUser, onStartDirectMessage))}
          </div>
        )}

        {/* Students Section */}
        {students.length > 0 && (
          <div className="space-y-1.5">
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-wider flex items-center gap-1 px-1">
              <Users className="w-3 h-3" />
              <span>{isAr ? 'الطلاب والزملاء' : 'Classmates'} — {students.length}</span>
            </span>
            {students.map((u) => renderMemberCard(u, isAr, onSelectUser, onStartDirectMessage))}
          </div>
        )}
      </div>
    </div>
  );
};

function renderMemberCard(
  u: User,
  isAr: boolean,
  onSelectUser: (user: User) => void,
  onStartDirectMessage: (user: User) => void
) {
  const isSelf = u.id === currentUser.id;

  return (
    <div
      key={u.id}
      className="group flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-200"
    >
      <button
        type="button"
        onClick={() => onSelectUser(u)}
        className="flex items-center gap-2.5 min-w-0 text-left rtl:text-right cursor-pointer flex-1"
        title={isAr ? `عرض الملف الشخصي لـ ${u.name}` : `View ${u.name}'s profile`}
      >
        <div className="relative shrink-0">
          <img
            src={u.avatar}
            alt={u.name}
            className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200"
          />
          <span
            className={`absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full ring-2 ring-white ${
              u.status === 'online'
                ? 'bg-emerald-500'
                : u.status === 'busy'
                ? 'bg-rose-500'
                : 'bg-slate-400'
            }`}
          />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1">
            <p className="font-bold text-xs text-slate-800 truncate group-hover:text-teal-700 transition-colors">
              {u.name}
            </p>
            {isSelf && (
              <span className="text-[9px] bg-slate-200 text-slate-600 font-bold px-1 rounded">
                {isAr ? 'أنت' : 'You'}
              </span>
            )}
          </div>
          <p className="text-[10px] text-slate-400 truncate">
            {u.statusMessage || u.department || u.faculty}
          </p>
        </div>
      </button>

      {!isSelf && (
        <button
          type="button"
          onClick={() => onStartDirectMessage(u)}
          aria-label={isAr ? `محادثة خاصة مع ${u.name}` : `Direct message ${u.name}`}
          className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-teal-50 text-slate-400 hover:text-teal-600 rounded-lg transition-all cursor-pointer"
          title={isAr ? 'بدء محادثة خاصة' : 'Direct Message'}
        >
          <MessageSquare className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

