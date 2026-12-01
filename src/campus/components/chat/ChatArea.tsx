import React, { useRef, useEffect, useLayoutEffect, useState } from 'react';
import { Channel, Message, User, Poll } from '../../types/chat';
import { MessageInput, ReplyingTo } from './MessageInput';
import { UserProfileModal } from '../profile/UserProfileModal';
import { ChannelMembersDrawer } from './ChannelMembersDrawer';
import { ThreadDrawer } from './ThreadDrawer';
import { AddMemberModal } from './AddMemberModal';
import { CreatePollModal } from './CreatePollModal';
import { CustomMessageCard, CustomMessageAction } from './CustomMessageCard';
import { currentUser } from '../../data/mockData';
import { useTranslation } from '../../../shared/LanguageContext';
import { 
  Pin, 
  Users, 
  FileText, 
  Download, 
  Hash, 
  Lock, 
  Search, 
  Reply, 
  Copy, 
  Check, 
  MessageSquare,
  Sparkles,
  Smile,
  Volume2,
  X,
  UserPlus,
  BarChart2,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';

interface ChatAreaProps {
  channel: Channel;
  messages: Message[];
  onSendMessage: (text: string, attachmentName?: string, replyingTo?: ReplyingTo) => void;
  onAddReaction: (messageId: string, emoji: string) => void;
  onSendThreadReply: (parentId: string, text: string) => void;
  onVotePoll: (messageId: string, optionId: string) => void;
  onCreatePoll: (poll: Omit<Poll, 'id'>) => void;
  onAddMembers: (userIds: string[]) => void;
  onStartDirectMessage?: (user: User) => void;
  onCustomAction?: (messageId: string, action: CustomMessageAction) => void;
  prefillText?: string;
}

export const ChatArea: React.FC<ChatAreaProps> = ({
  channel,
  messages,
  onSendMessage,
  onAddReaction,
  onSendThreadReply,
  onVotePoll,
  onCreatePoll,
  onAddMembers,
  onStartDirectMessage,
  onCustomAction,
  prefillText,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';

  const scrollRef = useRef<HTMLDivElement>(null);
  const prevChannelIdRef = useRef<string>(channel.id);
  const [inspectedUser, setInspectedUser] = useState<User | null>(null);
  const [isMembersOpen, setIsMembersOpen] = useState(false);
  const [activeThreadMessage, setActiveThreadMessage] = useState<Message | null>(null);
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  const [isPollModalOpen, setIsPollModalOpen] = useState(false);

  const [searchInChat, setSearchInChat] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<ReplyingTo | null>(null);

  useLayoutEffect(() => {
    if (!scrollRef.current) return;
    if (prevChannelIdRef.current !== channel.id) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
      prevChannelIdRef.current = channel.id;
    } else {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [channel.id, messages.length]);

  // Keep active thread message in sync when replies are added
  useEffect(() => {
    if (activeThreadMessage) {
      const updated = messages.find((m) => m.id === activeThreadMessage.id);
      if (updated) setActiveThreadMessage(updated);
    }
  }, [messages]);

  const pinnedMessage = messages.find((m) => m.pinned);
  const isReadOnly = channel.isReadOnlyForStudents && currentUser.role === 'student';
  const isSquad =
    channel.type === 'squad' ||
    channel.category === 'study-squads' ||
    channel.type === 'team' ||
    channel.category === 'teams';
  const isCourse = channel.type === 'course' || channel.category === 'courses';

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredMessages = messages.filter((m) => {
    if (!searchInChat.trim()) return true;
    return (
      m.content.toLowerCase().includes(searchInChat.toLowerCase()) ||
      m.sender.name.toLowerCase().includes(searchInChat.toLowerCase())
    );
  });

  return (
    <div className="flex-1 flex h-full bg-slate-50 overflow-hidden relative">
      {/* Center Chat View */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Channel Header */}
        <div className="h-16 px-4 md:px-6 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 bg-slate-100 rounded-xl text-slate-700 shrink-0">
              {channel.isPrivate ? (
                <Lock className="w-5 h-5 text-amber-500" />
              ) : channel.type === 'broadcast' ? (
                <Volume2 className="w-5 h-5 text-amber-500" />
              ) : (
                <Hash className="w-5 h-5 text-teal-600" />
              )}
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-sm md:text-base truncate">
                  {isAr && channel.nameAr ? channel.nameAr : channel.name}
                </h3>
                {channel.courseCode && (
                  <span className="text-[10px] bg-teal-50 text-teal-700 font-bold px-2 py-0.5 rounded-full border border-teal-200 font-mono shrink-0">
                    {channel.courseCode}
                  </span>
                )}
                {channel.type === 'broadcast' && (
                  <span className="text-[10px] bg-amber-50 text-amber-800 font-bold px-2 py-0.5 rounded-full border border-amber-200 shrink-0">
                    {t('ui.campus_components_chat_ChatArea.official_notice_board')}
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-500 truncate max-w-xs md:max-w-md">
                {channel.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs shrink-0">
            {/* Create Poll button (if not read only) */}
            {!isReadOnly && (
              <button
                type="button"
                onClick={() => setIsPollModalOpen(true)}
                className="hidden sm:flex items-center gap-1 px-2.5 py-1.5 bg-slate-100 hover:bg-teal-50 hover:text-teal-700 text-slate-700 rounded-xl font-bold transition-all cursor-pointer"
                title={t('ui.campus_components_chat_ChatArea.create_poll')}
              >
                <BarChart2 className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_chat_ChatArea.poll')}</span>
              </button>
            )}

            {/* Add Member button (for Squads or Courses) */}
            {isSquad && (
              <button
                type="button"
                onClick={() => setIsAddMemberOpen(true)}
                className="flex items-center gap-1 px-3 py-1.5 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl font-bold transition-all cursor-pointer border border-teal-200"
                title={t('ui.campus_components_chat_ChatArea.add_members')}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{t('ui.campus_components_chat_ChatArea.add_member')}</span>
              </button>
            )}

            {/* Search Toggle */}
            {isSearchOpen ? (
              <div className="relative flex items-center">
                <input
                  type="text"
                  autoFocus
                  value={searchInChat}
                  onChange={(e) => setSearchInChat(e.target.value)}
                  placeholder={t('ui.campus_components_chat_ChatArea.search')}
                  className="w-36 md:w-48 pl-7 rtl:pr-7 rtl:pl-2 pr-2 py-1 bg-slate-100 text-slate-800 rounded-xl text-xs border border-slate-300 focus:outline-none focus:border-teal-500"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2 rtl:right-2 rtl:left-auto" />
                <button
                  onClick={() => {
                    setIsSearchOpen(false);
                    setSearchInChat('');
                  }}
                  className="ml-1 p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setIsSearchOpen(true)}
                aria-label={t('ui.campus_components_chat_ChatArea.search_chat')}
                className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
                title={t('ui.campus_components_chat_ChatArea.search_2')}
              >
                <Search className="w-4 h-4" />
              </button>
            )}

            {/* Toggle Channel Members */}
            <button
              type="button"
              onClick={() => setIsMembersOpen(!isMembersOpen)}
              aria-label={t('ui.campus_components_chat_ChatArea.view_channel_members')}
              aria-expanded={isMembersOpen}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-bold transition-all cursor-pointer ${
                isMembersOpen
                  ? 'bg-teal-600 text-white shadow-xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
              title={t('ui.campus_components_chat_ChatArea.toggle_member_list')}
            >
              <Users className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">
                {channel.memberCount || 24} {t('ui.campus_components_chat_ChatArea.members')}
              </span>
            </button>
          </div>
        </div>

        {/* Pinned Announcement Banner if available */}
        {pinnedMessage && (
          <div className="bg-amber-50/90 border-b border-amber-200 px-6 py-2 flex items-center justify-between text-xs text-amber-900 shrink-0">
            <div className="flex items-center gap-2 truncate">
              <Pin className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="font-bold">{t('ui.campus_components_chat_ChatArea.pinned_notice')}</span>
              <span className="truncate">{pinnedMessage.content}</span>
            </div>
            <div className="flex items-center gap-2 shrink-0 ml-4 rtl:ml-0 rtl:mr-4">
              <button
                onClick={() => setActiveThreadMessage(pinnedMessage)}
                className="text-[11px] text-teal-800 hover:underline font-bold cursor-pointer"
              >
                {t('ui.campus_components_chat_ChatArea.open_thread')}
              </button>
              <button
                onClick={() => setInspectedUser(pinnedMessage.sender)}
                className="text-[11px] text-amber-800 hover:underline font-medium cursor-pointer"
              >
                by {pinnedMessage.sender.name}
              </button>
            </div>
          </div>
        )}

        {/* Messages Stream */}
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          aria-label={t('ui.campus_components_chat_ChatArea.chat_log')}
          className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4"
        >
          {filteredMessages.length === 0 ? (
            <div className="text-center py-16 text-slate-400 space-y-2">
              <Hash className="w-12 h-12 mx-auto text-slate-300" />
              <p className="text-sm font-bold text-slate-700">
                {t('ui.campus_components_chat_ChatArea.welcome_to', { v0: channel.name, v1: channel.nameAr || channel.name })}
              </p>
              <p className="text-xs text-slate-400 max-w-sm mx-auto">
                {t('ui.campus_components_chat_ChatArea.ask_questions_share_summaries_or')}
              </p>
            </div>
          ) : (
            filteredMessages.map((msg) => {
              if (msg.custom?.type === 'system_event') {
                return (
                  <CustomMessageCard
                    key={msg.id}
                    payload={msg.custom}
                    onAction={(act) => onCustomAction?.(msg.id, act)}
                  />
                );
              }
              const isDoctor = msg.sender.role === 'doctor';
              const isTA = msg.sender.role === 'ta';
              const isVoice = msg.content.includes('🎙️ [Audio Voice Note');
              const threadCount = msg.threadReplies?.length || msg.threadCount || 0;

              return (
                <div
                  key={msg.id}
                  className="flex items-start gap-3.5 group relative hover:bg-slate-100/60 -mx-2 px-2 py-2 rounded-2xl transition-colors"
                >
                  {/* Sender Avatar */}
                  <button
                    type="button"
                    onClick={() => setInspectedUser(msg.sender)}
                    className="relative shrink-0 focus:outline-none cursor-pointer"
                    title={t('ui.campus_components_chat_ChatArea.view_s_profile', { v0: msg.sender.name })}
                  >
                    <img
                      src={msg.sender.avatar}
                      alt={msg.sender.name}
                      className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-200 group-hover:ring-teal-500 transition-all shadow-xs"
                    />
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                        msg.sender.status === 'online'
                          ? 'bg-emerald-500'
                          : msg.sender.status === 'busy'
                          ? 'bg-rose-500'
                          : 'bg-slate-400'
                      }`}
                    />
                  </button>

                  {/* Message Bubble & Meta */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <button
                        type="button"
                        onClick={() => setInspectedUser(msg.sender)}
                        className="font-bold text-xs text-slate-900 hover:text-teal-600 transition-colors cursor-pointer text-left rtl:text-right focus:outline-none"
                      >
                        {isAr && msg.sender.nameAr ? msg.sender.nameAr : msg.sender.name}
                      </button>

                      {isDoctor && (
                        <span className="bg-purple-100 text-purple-700 text-[10px] font-black px-1.5 py-0.2 rounded-full border border-purple-200">
                          {t('ui.campus_components_chat_ChatArea.professor')}
                        </span>
                      )}
                      {isTA && (
                        <span className="bg-blue-100 text-blue-700 text-[10px] font-black px-1.5 py-0.2 rounded-full border border-blue-200">
                          {t('ui.campus_components_chat_ChatArea.ta')}
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400">{msg.timestamp}</span>
                    </div>

                    <div className="text-xs md:text-sm text-slate-800 leading-relaxed bg-white border border-slate-200 p-3.5 rounded-2xl rounded-tl-xs shadow-xs max-w-3xl space-y-2">
                      {isVoice ? (
                        <div className="flex items-center gap-3 bg-teal-50/80 p-2.5 rounded-xl border border-teal-200">
                          <button
                            type="button"
                            className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center hover:bg-teal-700 transition-all cursor-pointer shadow-xs"
                          >
                            ▶
                          </button>
                          <div className="flex-1">
                            <div className="h-2 bg-teal-200 rounded-full w-full overflow-hidden">
                              <div className="h-full bg-teal-600 w-1/3" />
                            </div>
                            <div className="flex justify-between text-[10px] text-teal-800 font-mono mt-1 font-semibold">
                              <span>0:08</span>
                              <span>0:24</span>
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="whitespace-pre-wrap">{msg.content}</p>
                      )}

                      {/* Attachments */}
                      {msg.attachments && msg.attachments.length > 0 && (
                        <div className="mt-2 space-y-1.5 border-t border-slate-100 pt-2">
                          {msg.attachments.map((att) => (
                            <div
                              key={att.id}
                              className="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 border border-slate-200 hover:border-teal-400 transition-colors"
                            >
                              <div className="flex items-center gap-2.5 truncate">
                                <FileText className="w-5 h-5 text-teal-600 shrink-0" />
                                <div className="truncate">
                                  <p className="text-xs font-semibold text-slate-800 truncate">
                                    {att.name}
                                  </p>
                                  <p className="text-[10px] text-slate-400">{att.size}</p>
                                </div>
                              </div>
                              <a
                                href={att.url}
                                aria-label={t('ui.campus_components_chat_ChatArea.download_attachment')}
                                className="p-1.5 text-slate-500 hover:text-teal-700 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                                title="Download"
                              >
                                <Download className="w-4 h-4" />
                              </a>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Interactive Poll Display */}
                      {msg.poll && (
                        <div className="mt-3 p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-xs text-slate-900 flex items-center gap-1.5">
                              <BarChart2 className="w-4 h-4 text-teal-600" />
                              <span>{msg.poll.question}</span>
                            </span>
                            <span className="text-[10px] text-slate-400 font-bold uppercase">
                              {t('ui.campus_components_chat_ChatArea.active_poll')}
                            </span>
                          </div>

                          <div className="space-y-2">
                            {msg.poll.options.map((opt) => {
                              const totalVotes = msg.poll!.options.reduce(
                                (acc, o) => acc + o.votes.length,
                                0
                              );
                              const percentage =
                                totalVotes > 0
                                  ? Math.round((opt.votes.length / totalVotes) * 100)
                                  : 0;
                              const hasVoted = opt.votes.includes(currentUser.id);

                              return (
                                <button
                                  key={opt.id}
                                  type="button"
                                  onClick={() => onVotePoll(msg.id, opt.id)}
                                  className={`w-full text-left rtl:text-right p-2.5 rounded-xl border transition-all relative overflow-hidden cursor-pointer ${
                                    hasVoted
                                      ? 'border-teal-500 bg-teal-50/60 font-bold text-teal-900'
                                      : 'border-slate-200 bg-white hover:border-slate-300 text-slate-700'
                                  }`}
                                >
                                  {/* Percentage bar behind text */}
                                  <div
                                    className={`absolute inset-0 opacity-15 ${
                                      hasVoted ? 'bg-teal-600' : 'bg-slate-400'
                                    }`}
                                    style={{ width: `${percentage}%` }}
                                  />

                                  <div className="relative flex items-center justify-between z-10 text-xs">
                                    <div className="flex items-center gap-2">
                                      <div
                                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                                          hasVoted
                                            ? 'border-teal-600 bg-teal-600 text-white'
                                            : 'border-slate-300'
                                        }`}
                                      >
                                        {hasVoted && <Check className="w-2.5 h-2.5" />}
                                      </div>
                                      <span>{opt.text}</span>
                                    </div>
                                    <div className="flex items-center gap-2 font-mono font-bold text-[11px]">
                                      <span>{opt.votes.length}</span>
                                      <span className="text-slate-400">({percentage}%)</span>
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {/* Custom Interactive Card */}
                      {msg.custom && (
                        <CustomMessageCard
                          payload={msg.custom}
                          isOwnMessage={msg.sender.id === currentUser.id}
                          onAction={(act) => onCustomAction?.(msg.id, act)}
                        />
                      )}
                    </div>

                    {/* Reactions & Thread Summary Row */}
                    <div className="flex flex-wrap items-center gap-2 mt-1.5">
                      {/* Emoji badges */}
                      {msg.reactions?.map((r, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => onAddReaction(msg.id, r.emoji)}
                          className="flex items-center gap-1 text-xs bg-white hover:bg-slate-100 border border-slate-200 px-2 py-0.5 rounded-full transition-colors text-slate-700 cursor-pointer"
                        >
                          <span>{r.emoji}</span>
                          <span className="text-[11px] font-semibold">{r.count}</span>
                        </button>
                      ))}

                      {/* Thread Replies Link / Button */}
                      {(threadCount > 0 || channel.threadsEnabled) && (
                        <button
                          type="button"
                          onClick={() => setActiveThreadMessage(msg)}
                          className={`flex items-center gap-1 text-[11px] font-bold px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                            threadCount > 0
                              ? 'text-teal-700 bg-teal-50 hover:bg-teal-100 border border-teal-200'
                              : 'text-slate-400 hover:text-slate-600'
                          }`}
                        >
                          <MessageSquare className="w-3 h-3 text-teal-600" />
                          <span>
                            {threadCount > 0
                              ? `${threadCount} ${t(
                                  threadCount === 1
                                    ? 'ui.campus_components_chat_ChatArea.thread_reply_singular'
                                    : 'ui.campus_components_chat_ChatArea.thread_reply_plural'
                                )}`
                              : t('ui.campus_components_chat_ChatArea.reply_in_thread')}
                          </span>
                        </button>
                      )}

                      {/* Floating Action Menu on Hover */}
                      <div className="opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity flex items-center gap-1 bg-white border border-slate-200 rounded-xl px-1.5 py-0.5 shadow-xs">
                        <button
                          type="button"
                          onClick={() => onAddReaction(msg.id, '👍')}
                          className="text-xs p-1 hover:bg-slate-100 rounded-lg text-slate-600 cursor-pointer"
                          title="Thumbs Up"
                        >
                          👍
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddReaction(msg.id, '❤️')}
                          className="text-xs p-1 hover:bg-slate-100 rounded-lg text-slate-600 cursor-pointer"
                          title="Heart"
                        >
                          ❤️
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddReaction(msg.id, '💡')}
                          className="text-xs p-1 hover:bg-slate-100 rounded-lg text-slate-600 cursor-pointer"
                          title="Insightful"
                        >
                          💡
                        </button>
                        <button
                          type="button"
                          onClick={() => onAddReaction(msg.id, '🔥')}
                          className="text-xs p-1 hover:bg-slate-100 rounded-lg text-slate-600 cursor-pointer"
                          title="Fire"
                        >
                          🔥
                        </button>

                        <div className="w-px h-3 bg-slate-200 mx-0.5" />

                        {/* Reply in Thread action */}
                        <button
                          type="button"
                          onClick={() => setActiveThreadMessage(msg)}
                          aria-label={t('ui.campus_components_chat_ChatArea.reply_in_thread')}
                          className="p-1 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-teal-600 cursor-pointer"
                          title={t('ui.campus_components_chat_ChatArea.reply_in_thread_2')}
                        >
                          <MessageSquare className="w-3.5 h-3.5" />
                        </button>

                        {/* Quote Reply action */}
                        {!isReadOnly && (
                          <button
                            type="button"
                            onClick={() =>
                              setReplyingTo({
                                id: msg.id,
                                senderName: msg.sender.name,
                                content: msg.content.slice(0, 60),
                              })
                            }
                            aria-label={t('ui.campus_components_chat_ChatArea.quote_reply')}
                            className="p-1 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-teal-600 cursor-pointer"
                            title={t('ui.campus_components_chat_ChatArea.quote')}
                          >
                            <Reply className="w-3.5 h-3.5" />
                          </button>
                        )}

                        {/* Copy text action */}
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          aria-label={t('ui.campus_components_chat_ChatArea.copy_message_text')}
                          className="p-1 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-teal-600 cursor-pointer"
                          title={t('ui.campus_components_chat_ChatArea.copy_text')}
                        >
                          {copiedId === msg.id ? (
                            <Check className="w-3.5 h-3.5 text-teal-600" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>

                        {/* Direct message sender action */}
                        {onStartDirectMessage && msg.sender.id !== currentUser.id && (
                          <button
                            type="button"
                            onClick={() => onStartDirectMessage(msg.sender)}
                            aria-label={t('ui.campus_components_chat_ChatArea.direct_message_sender')}
                            className="p-1 hover:bg-slate-100 rounded-lg text-slate-500 hover:text-teal-600 cursor-pointer"
                            title={t('ui.campus_components_chat_ChatArea.direct_message')}
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Input Box OR Official Read-Only Banner */}
        {isReadOnly ? (
          <div className="p-4 bg-amber-50 border-t border-amber-200 text-xs text-amber-900 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
              <div>
                <span className="font-bold block">
                  {t('ui.campus_components_chat_ChatArea.official_notice_broadcast')}
                </span>
                <span className="text-amber-800/80">
                  {t('ui.campus_components_chat_ChatArea.posting_top_level_announcements_')}
                </span>
              </div>
            </div>
          </div>
        ) : (
          <MessageInput
            onSendMessage={onSendMessage}
            placeholder={
              t('ui.campus_components_chat_ChatArea.message', { v0: channel.name, v1: channel.nameAr || channel.name })
            }
            replyingTo={replyingTo}
            onCancelReply={() => setReplyingTo(null)}
            prefillText={prefillText}
          />
        )}
      </div>

      {/* Right Drawer: Channel Members */}
      <ChannelMembersDrawer
        isOpen={isMembersOpen}
        onClose={() => setIsMembersOpen(false)}
        channelName={channel.name}
        onSelectUser={(u) => setInspectedUser(u)}
        onStartDirectMessage={(u) => {
          if (onStartDirectMessage) onStartDirectMessage(u);
        }}
      />

      {/* Right Drawer: Thread Replies */}
      <ThreadDrawer
        isOpen={activeThreadMessage !== null}
        onClose={() => setActiveThreadMessage(null)}
        parentMessage={activeThreadMessage}
        onSendReply={onSendThreadReply}
        channelName={channel.name}
        isReadOnly={channel.threadsLocked}
      />

      {/* Add Member Modal for Squads / Channels */}
      <AddMemberModal
        isOpen={isAddMemberOpen}
        onClose={() => setIsAddMemberOpen(false)}
        channel={channel}
        onAddMembers={onAddMembers}
      />

      {/* Interactive Poll Modal */}
      <CreatePollModal
        isOpen={isPollModalOpen}
        onClose={() => setIsPollModalOpen(false)}
        onCreatePoll={onCreatePoll}
      />

      {/* User Profile Modal when clicking avatar or name */}
      <UserProfileModal
        user={inspectedUser}
        onClose={() => setInspectedUser(null)}
        onSendMessage={(u) => {
          if (onStartDirectMessage) onStartDirectMessage(u);
        }}
      />
    </div>
  );
};
