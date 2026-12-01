import React, { useState, useEffect, useRef } from 'react';
import { Message, User, ThreadReply } from '../../types/chat';
import { currentUser } from '../../data/mockData';
import { useTranslation } from '../../../shared/LanguageContext';
import { 
  X, 
  MessageSquare, 
  Send, 
  Lock, 
  ShieldCheck, 
  GraduationCap, 
  FileText,
  Smile
} from 'lucide-react';

interface ThreadDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  parentMessage: Message | null;
  onSendReply: (parentId: string, text: string) => void;
  channelName: string;
  isReadOnly?: boolean;
}

export const ThreadDrawer: React.FC<ThreadDrawerProps> = ({
  isOpen,
  onClose,
  parentMessage,
  onSendReply,
  channelName,
  isReadOnly = false,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const [replyText, setReplyText] = useState('');

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
      scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, parentMessage?.threadReplies, onClose]);

  if (!isOpen || !parentMessage) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyText.trim() || isReadOnly || parentMessage.threadLocked) return;

    onSendReply(parentMessage.id, replyText.trim());
    setReplyText('');
  };

  const replies = parentMessage.threadReplies || [];
  const isDoctor = parentMessage.sender.role === 'doctor';
  const isTA = parentMessage.sender.role === 'ta';

  return (
    <div
      role="region"
      aria-label={t('ui.campus_components_chat_ThreadDrawer.thread_replies')}
      className="fixed inset-y-0 right-0 rtl:right-auto rtl:left-0 z-30 md:static w-80 max-w-[90vw] md:w-96 bg-white border-l rtl:border-l-0 rtl:border-r border-slate-200 flex flex-col h-full shrink-0 shadow-xl"
    >
      {/* Header */}
      <div className="h-16 px-4 border-b border-slate-200 flex items-center justify-between shrink-0 bg-slate-50">
        <div className="flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-teal-600" />
          <div>
            <h4 className="font-bold text-sm text-slate-900">
              {t('ui.campus_components_chat_ThreadDrawer.thread_discussion')}
            </h4>
            <p className="text-[11px] text-slate-500 font-medium">#{channelName}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t('ui.campus_components_chat_ThreadDrawer.close_thread')}
          className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Thread Stream */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Parent Root Message Card */}
        <div className="p-3.5 bg-slate-50 rounded-2xl border border-slate-200 text-xs text-slate-800 space-y-2">
          <div className="flex items-center gap-2">
            <img
              src={parentMessage.sender.avatar}
              alt={parentMessage.sender.name}
              className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-slate-900 truncate">
                  {isAr && parentMessage.sender.nameAr ? parentMessage.sender.nameAr : parentMessage.sender.name}
                </span>
                {isDoctor && (
                  <span className="bg-purple-100 text-purple-700 text-[9px] font-black px-1.5 py-0.2 rounded">
                    Doctor
                  </span>
                )}
                {isTA && (
                  <span className="bg-blue-100 text-blue-700 text-[9px] font-black px-1.5 py-0.2 rounded">
                    TA
                  </span>
                )}
              </div>
              <span className="text-[10px] text-slate-400">{parentMessage.timestamp}</span>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-slate-800 font-medium whitespace-pre-wrap">
            {parentMessage.content}
          </p>

          {parentMessage.attachments && parentMessage.attachments.length > 0 && (
            <div className="pt-2 border-t border-slate-200 space-y-1">
              {parentMessage.attachments.map((att) => (
                <div key={att.id} className="flex items-center gap-1.5 text-[11px] text-teal-700 font-medium">
                  <FileText className="w-3.5 h-3.5" />
                  <span className="truncate">{att.name}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Replies Divider */}
        <div className="flex items-center gap-2 text-[11px] font-bold text-slate-400 py-1">
          <span className="h-px bg-slate-200 flex-1" />
          <span>
            {replies.length} {t(replies.length === 1 ? 'ui.campus_components_chat_ThreadDrawer.reply_singular' : 'ui.campus_components_chat_ThreadDrawer.reply_plural')}
          </span>
          <span className="h-px bg-slate-200 flex-1" />
        </div>

        {/* Replies List */}
        {replies.map((reply) => {
          const isSenderDoctor = reply.sender.role === 'doctor';
          const isSenderTA = reply.sender.role === 'ta';

          return (
            <div key={reply.id} className="flex items-start gap-2.5 text-xs">
              <img
                src={reply.sender.avatar}
                alt={reply.sender.name}
                className="w-7 h-7 rounded-xl object-cover ring-1 ring-slate-200 shrink-0 mt-0.5"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-0.5">
                  <span className="font-bold text-slate-900 text-[11px]">
                    {isAr && reply.sender.nameAr ? reply.sender.nameAr : reply.sender.name}
                  </span>
                  {isSenderDoctor && (
                    <span className="bg-purple-100 text-purple-700 text-[8px] font-bold px-1 rounded">
                      Doctor
                    </span>
                  )}
                  {isSenderTA && (
                    <span className="bg-blue-100 text-blue-700 text-[8px] font-bold px-1 rounded">
                      TA
                    </span>
                  )}
                  <span className="text-[10px] text-slate-400">{reply.timestamp}</span>
                </div>

                <div className="p-2.5 bg-slate-100 text-slate-800 rounded-2xl rounded-tl-xs leading-relaxed">
                  <p className="whitespace-pre-wrap">{reply.content}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Reply Input or Locked Banner */}
      <div className="p-3 bg-white border-t border-slate-200">
        {parentMessage.threadLocked ? (
          <div className="p-2.5 bg-amber-50 text-amber-800 rounded-xl text-xs flex items-center gap-2 border border-amber-200 font-medium">
            <Lock className="w-3.5 h-3.5 text-amber-600 shrink-0" />
            <span>{t('ui.campus_components_chat_ThreadDrawer.replies_are_closed_for_this_broa')}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              ref={inputRef}
              type="text"
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={t('ui.campus_components_chat_ThreadDrawer.reply_in_thread')}
              className="flex-1 px-3 py-2 text-xs bg-slate-100 text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500"
            />
            <button
              type="submit"
              disabled={!replyText.trim()}
              aria-label={t('ui.campus_components_chat_ThreadDrawer.send_reply')}
              className="p-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-xl transition-all cursor-pointer shadow-xs"
            >
              <Send className="w-3.5 h-3.5 rtl:rotate-180" />
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

