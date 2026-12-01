import React, { useRef, useEffect, useLayoutEffect, useState } from 'react';
import { User } from '../../types/chat';
import { DirectMessage } from '../../types/campusLife';
import { currentUser } from '../../data/mockData';
import { MessageInput, ReplyingTo } from './MessageInput';
import { UserProfileModal } from '../profile/UserProfileModal';
import { CustomMessageCard, CustomMessageAction } from './CustomMessageCard';
import { useTranslation } from '../../../shared/LanguageContext';
import { 
  User as UserIcon, 
  ExternalLink, 
  Clock, 
  ShieldCheck, 
  GraduationCap, 
  FileText, 
  Download,
  CheckCheck
} from 'lucide-react';

interface DirectMessageChatAreaProps {
  recipient: User;
  messages: DirectMessage[];
  onSendMessage: (text: string, attachmentName?: string, replyingTo?: ReplyingTo) => void;
  onCustomAction?: (messageId: string, action: CustomMessageAction) => void;
  prefillText?: string;
}

export const DirectMessageChatArea: React.FC<DirectMessageChatAreaProps> = ({
  recipient,
  messages,
  onSendMessage,
  onCustomAction,
  prefillText,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';

  const scrollRef = useRef<HTMLDivElement>(null);
  const prevRecipientIdRef = useRef<string>(recipient.id);
  const [inspectedUser, setInspectedUser] = useState<User | null>(null);
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);

  useLayoutEffect(() => {
    if (!scrollRef.current) return;
    if (prevRecipientIdRef.current !== recipient.id) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      prevRecipientIdRef.current = recipient.id;
    } else {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [recipient.id, messages.length]);

  const isDoctor = recipient.role === 'doctor';
  const isTA = recipient.role === 'ta';

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden relative">
      {/* Contact Header */}
      <div className="h-16 px-6 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setInspectedUser(recipient)}
            className="relative cursor-pointer shrink-0"
            title={t('ui.campus_components_chat_DirectMessageChatArea.view_profile')}
          >
            <img
              src={recipient.avatar}
              alt={recipient.name}
              className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-200 hover:ring-teal-500 transition-all shadow-xs"
            />
            <span
              className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                recipient.status === 'online'
                  ? 'bg-emerald-500'
                  : recipient.status === 'busy'
                  ? 'bg-rose-500'
                  : 'bg-slate-400'
              }`}
            />
          </button>

          <div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setInspectedUser(recipient)}
                className="font-bold text-slate-900 text-sm md:text-base hover:text-teal-700 transition-colors text-left rtl:text-right cursor-pointer"
              >
                {isAr && recipient.nameAr ? recipient.nameAr : recipient.name}
              </button>

              {isDoctor && (
                <span className="bg-purple-100 text-purple-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-purple-200">
                  {t('ui.campus_components_chat_DirectMessageChatArea.professor')}
                </span>
              )}
              {isTA && (
                <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-2 py-0.5 rounded-full border border-blue-200">
                  {t('ui.campus_components_chat_DirectMessageChatArea.teaching_assistant')}
                </span>
              )}
            </div>
            <p className="text-[11px] text-slate-400 truncate max-w-xs md:max-w-md">
              {recipient.statusMessage || recipient.department || recipient.faculty}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setInspectedUser(recipient)}
          className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all cursor-pointer"
        >
          <UserIcon className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{t('ui.campus_components_chat_DirectMessageChatArea.view_profile_2')}</span>
        </button>
      </div>

      {/* Messages Stream */}
      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label={t('ui.campus_components_chat_DirectMessageChatArea.direct_message_stream')}
        className="flex-1 overflow-y-auto p-4 md:p-6 space-y-3.5"
      >
        {messages.length === 0 ? (
          <div className="text-center py-20 text-slate-400 space-y-2">
            <img
              src={recipient.avatar}
              alt={recipient.name}
              className="w-16 h-16 rounded-3xl mx-auto object-cover ring-4 ring-slate-100 shadow-sm"
            />
            <p className="font-bold text-slate-800 text-sm">
              {t('ui.campus_components_chat_DirectMessageChatArea.direct_message_with', { v0: recipient.name, v1: recipient.nameAr || recipient.name })}
            </p>
            <p className="text-xs text-slate-400 max-w-sm mx-auto">
              {t('ui.campus_components_chat_DirectMessageChatArea.send_a_message_to_discuss_study_')}
            </p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;
            const isVoice = msg.text.includes('🎙️ [Audio Voice Note');

            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2.5 ${isMe ? 'flex-row-reverse' : ''}`}
              >
                {!isMe && (
                  <img
                    src={recipient.avatar}
                    alt={recipient.name}
                    className="w-7 h-7 rounded-xl object-cover shrink-0 mb-1"
                  />
                )}

                <div
                  className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                    isMe
                      ? 'bg-teal-600 text-white rounded-br-xs'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-xs'
                  }`}
                >
                  {isVoice ? (
                    <div
                      className={`flex items-center gap-3 p-2 rounded-xl border ${
                        isMe
                          ? 'bg-teal-700/60 border-teal-500 text-white'
                          : 'bg-slate-50 border-slate-200 text-slate-800'
                      }`}
                    >
                      <button
                        type="button"
                        className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shadow-xs cursor-pointer ${
                          isMe ? 'bg-white text-teal-800' : 'bg-teal-600 text-white'
                        }`}
                      >
                        ▶
                      </button>
                      <div className="flex-1">
                        <div
                          className={`h-1.5 rounded-full overflow-hidden ${
                            isMe ? 'bg-teal-800' : 'bg-slate-200'
                          }`}
                        >
                          <div className={`h-full w-1/3 ${isMe ? 'bg-white' : 'bg-teal-600'}`} />
                        </div>
                        <div
                          className={`flex justify-between text-[9px] font-mono mt-1 ${
                            isMe ? 'text-teal-200' : 'text-slate-500'
                          }`}
                        >
                          <span>0:05</span>
                          <span>0:18</span>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="whitespace-pre-wrap">{msg.text}</p>
                  )}

                  {msg.custom && (
                    <CustomMessageCard
                      payload={msg.custom}
                      isOwnMessage={isMe}
                      onAction={(act) => onCustomAction?.(msg.id, act)}
                    />
                  )}

                  <div
                    className={`flex items-center justify-end gap-1 text-[10px] mt-1 ${
                      isMe ? 'text-teal-200' : 'text-slate-400'
                    }`}
                  >
                    <span>{msg.timestamp}</span>
                    {isMe && <CheckCheck className="w-3 h-3 text-teal-200" />}
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input Bar */}
      <MessageInput
        onSendMessage={onSendMessage}
        placeholder={
          t('ui.campus_components_chat_DirectMessageChatArea.send_a_direct_message_to', { v0: recipient.name, v1: recipient.nameAr || recipient.name })
        }
        replyingTo={replyingTo}
        onCancelReply={() => setReplyingTo(null)}
        prefillText={prefillText}
      />

      {/* User Profile Modal */}
      <UserProfileModal
        user={inspectedUser}
        onClose={() => setInspectedUser(null)}
      />
    </div>
  );
};

