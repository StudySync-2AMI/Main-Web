import React, { useState, useEffect, useRef } from 'react';
import { Channel, ChannelCategory } from '../../types/chat';
import { useTranslation } from '../../../shared/LanguageContext';
import { X, Hash, Lock, BookOpen, Users, Volume2 } from 'lucide-react';

interface CreateChannelModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreateChannel: (channel: Omit<Channel, 'id' | 'memberCount'>) => void;
}

export const CreateChannelModal: React.FC<CreateChannelModalProps> = ({
  isOpen,
  onClose,
  onCreateChannel,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const modalRef = useRef<HTMLDivElement>(null);
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState('');
  const [nameAr, setNameAr] = useState('');
  const [category, setCategory] = useState<ChannelCategory>('study-squads');
  const [courseCode, setCourseCode] = useState('');
  const [description, setDescription] = useState('');
  const [isPrivate, setIsPrivate] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstInputRef.current?.focus(), 50);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;

    onCreateChannel({
      name: name.trim(),
      nameAr: nameAr.trim() || undefined,
      category,
      courseCode: category === 'courses' ? courseCode.trim().toUpperCase() : undefined,
      description: description.trim() || (t('ui.campus_components_chat_CreateChannelModal.student_collaboration_group')),
      isPrivate,
    });

    setName('');
    setNameAr('');
    setDescription('');
    setCourseCode('');
    setIsPrivate(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-channel-title"
      className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
              <Hash className="w-5 h-5" />
            </div>
            <div>
              <h3 id="create-channel-title" className="font-bold text-slate-900 text-base">
                {t('ui.campus_components_chat_CreateChannelModal.create_new_channel_squad')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('ui.campus_components_chat_CreateChannelModal.set_up_a_discussion_room_or_priv')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('ui.campus_components_chat_CreateChannelModal.close_modal')}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              {t('ui.campus_components_chat_CreateChannelModal.channel_name')} <span className="text-rose-500">*</span>
            </label>
            <input
              ref={firstInputRef}
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. AI-Project-Team-Alpha"
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              {t('ui.campus_components_chat_CreateChannelModal.arabic_name_optional')}
            </label>
            <input
              type="text"
              value={nameAr}
              onChange={(e) => setNameAr(e.target.value)}
              placeholder={t('ui.campus_components_chat_CreateChannelModal.arabic_name_placeholder')}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 font-medium"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              {t('ui.campus_components_chat_CreateChannelModal.category')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setCategory('study-squads')}
                className={`p-2.5 rounded-xl border text-left rtl:text-right flex items-center gap-2 transition-all cursor-pointer ${
                  category === 'study-squads'
                    ? 'border-teal-500 bg-teal-50/70 text-teal-900 font-bold'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <Lock className="w-4 h-4 text-amber-500 shrink-0" />
                <div>
                  <div className="text-xs">{t('ui.campus_components_chat_CreateChannelModal.study_squad')}</div>
                  <div className="text-[10px] text-slate-400">{t('ui.campus_components_chat_CreateChannelModal.private_squad')}</div>
                </div>
              </button>

              <button
                type="button"
                onClick={() => setCategory('courses')}
                className={`p-2.5 rounded-xl border text-left rtl:text-right flex items-center gap-2 transition-all cursor-pointer ${
                  category === 'courses'
                    ? 'border-teal-500 bg-teal-50/70 text-teal-900 font-bold'
                    : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                <BookOpen className="w-4 h-4 text-teal-600 shrink-0" />
                <div>
                  <div className="text-xs">{t('ui.campus_components_chat_CreateChannelModal.course_subject')}</div>
                  <div className="text-[10px] text-slate-400">{t('ui.campus_components_chat_CreateChannelModal.classmates_tas')}</div>
                </div>
              </button>
            </div>
          </div>

          {category === 'courses' && (
            <div>
              <label className="block font-bold text-slate-700 mb-1">
                {t('ui.campus_components_chat_CreateChannelModal.course_code')}
              </label>
              <input
                type="text"
                value={courseCode}
                onChange={(e) => setCourseCode(e.target.value)}
                placeholder="e.g. CS305 or AI308"
                className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 uppercase font-mono font-bold"
              />
            </div>
          )}

          <div>
            <label className="block font-bold text-slate-700 mb-1">
              {t('ui.campus_components_chat_CreateChannelModal.description')}
            </label>
            <textarea
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder={t('ui.campus_components_chat_CreateChannelModal.what_will_you_discuss_here')}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500"
            />
          </div>

          <div className="flex items-center gap-2 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
            <input
              type="checkbox"
              id="private-check"
              checked={isPrivate}
              onChange={(e) => setIsPrivate(e.target.checked)}
              className="w-4 h-4 text-teal-600 rounded-sm focus:ring-teal-500 cursor-pointer"
            />
            <label htmlFor="private-check" className="text-xs font-semibold text-slate-700 cursor-pointer">
              {t('ui.campus_components_chat_CreateChannelModal.make_this_channel_private_invite')}
            </label>
          </div>

          <div className="flex items-center justify-end gap-2 pt-3 border-t border-slate-100">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer transition-colors"
            >
              {t('ui.campus_components_chat_CreateChannelModal.cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold cursor-pointer shadow-sm transition-all"
            >
              {t('ui.campus_components_chat_CreateChannelModal.create_channel')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

