import React, { useState, useEffect, useRef } from 'react';
import { User, Channel } from '../../types/chat';
import { allUsersList, currentUser } from '../../data/mockData';
import { useTranslation } from '../../../shared/LanguageContext';
import { 
  X, 
  UserPlus, 
  Search, 
  Check, 
  Link2, 
  Copy, 
  ShieldCheck, 
  GraduationCap,
  Users
} from 'lucide-react';

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  channel: Channel;
  onAddMembers: (userIds: string[]) => void;
}

export const AddMemberModal: React.FC<AddMemberModalProps> = ({
  isOpen,
  onClose,
  channel,
  onAddMembers,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const inputRef = useRef<HTMLInputElement>(null);

  const [search, setSearch] = useState('');
  const [selectedUserIds, setSelectedUserIds] = useState<string[]>([]);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentMemberIds = channel.members || [];
  const candidateUsers = allUsersList
    .filter((u) => u.id !== currentUser.id)
    .filter((u) => !currentMemberIds.includes(u.id))
    .filter(
      (u) =>
        u.name.toLowerCase().includes(search.toLowerCase()) ||
        (u.nameAr && u.nameAr.includes(search)) ||
        u.faculty.toLowerCase().includes(search.toLowerCase())
    );

  const toggleSelect = (id: string) => {
    setSelectedUserIds((prev) =>
      prev.includes(id) ? prev.filter((uid) => uid !== id) : [...prev, id]
    );
  };

  const handleConfirm = () => {
    if (selectedUserIds.length === 0) return;
    onAddMembers(selectedUserIds);
    setSelectedUserIds([]);
    onClose();
  };

  const handleCopyInviteLink = () => {
    const inviteLink = `https://studysync.edu/join/${channel.id}?key=squad_join_auth`;
    navigator.clipboard.writeText(inviteLink);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-member-title"
      className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
              <UserPlus className="w-5 h-5" />
            </div>
            <div>
              <h3 id="add-member-title" className="font-bold text-slate-900 text-base">
                {t('ui.campus_components_chat_AddMemberModal.add_members_to_squad')}
              </h3>
              <p className="text-xs text-slate-500 font-medium">#{channel.name}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label={t('ui.campus_components_chat_AddMemberModal.close')}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Invite Link Generator */}
        <div className="mt-4 p-3 bg-slate-50 border border-slate-200 rounded-2xl flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <Link2 className="w-4 h-4 text-teal-600 shrink-0" />
            <div className="truncate">
              <span className="font-bold text-slate-800 block text-[11px]">
                {t('ui.campus_components_chat_AddMemberModal.share_squad_invite_link')}
              </span>
              <span className="text-[10px] text-slate-400 font-mono truncate">
                studysync.edu/join/{channel.id}
              </span>
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopyInviteLink}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl font-bold text-xs transition-all cursor-pointer shrink-0 ${
              copiedLink
                ? 'bg-emerald-600 text-white'
                : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
            }`}
          >
            {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copiedLink ? (t('ui.campus_components_chat_AddMemberModal.copied')) : (t('ui.campus_components_chat_AddMemberModal.copy'))}</span>
          </button>
        </div>

        {/* Search Input */}
        <div className="mt-4">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('ui.campus_components_chat_AddMemberModal.search_classmates_or_tas')}
              className="w-full pl-9 rtl:pr-9 rtl:pl-3 pr-3 py-2 text-xs bg-slate-50 text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500 font-medium"
            />
          </div>
        </div>

        {/* Candidates List */}
        <div className="mt-3 max-h-56 overflow-y-auto space-y-1 border border-slate-100 rounded-2xl p-1">
          {candidateUsers.length === 0 ? (
            <div className="p-6 text-center text-xs text-slate-400">
              {t('ui.campus_components_chat_AddMemberModal.no_available_candidates_found')}
            </div>
          ) : (
            candidateUsers.map((u) => {
              const isSelected = selectedUserIds.includes(u.id);
              const isDoctor = u.role === 'doctor';
              const isTA = u.role === 'ta';

              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => toggleSelect(u.id)}
                  className={`w-full p-2.5 rounded-xl flex items-center justify-between text-left rtl:text-right transition-colors cursor-pointer ${
                    isSelected ? 'bg-teal-50 border border-teal-300' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={u.avatar}
                      alt={u.name}
                      className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-xs text-slate-900 truncate">
                          {isAr && u.nameAr ? u.nameAr : u.name}
                        </span>
                        {isDoctor && (
                          <span className="bg-purple-100 text-purple-700 text-[9px] font-bold px-1 rounded">
                            Dr
                          </span>
                        )}
                        {isTA && (
                          <span className="bg-blue-100 text-blue-700 text-[9px] font-bold px-1 rounded">
                            TA
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-slate-400 truncate block">
                        {u.faculty}
                      </span>
                    </div>
                  </div>

                  <div
                    className={`w-5 h-5 rounded-lg border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-teal-600 border-teal-600 text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {isSelected && <Check className="w-3.5 h-3.5" />}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer */}
        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="text-xs text-slate-500 font-bold">
            {selectedUserIds.length} {t('ui.campus_components_chat_AddMemberModal.selected')}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-colors cursor-pointer"
            >
              {t('ui.campus_components_chat_AddMemberModal.cancel')}
            </button>
            <button
              type="button"
              disabled={selectedUserIds.length === 0}
              onClick={handleConfirm}
              className="px-5 py-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-xl text-xs font-bold transition-all shadow-sm cursor-pointer"
            >
              {t('ui.campus_components_chat_AddMemberModal.add_to_squad')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

