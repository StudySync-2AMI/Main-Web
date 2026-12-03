import React, { useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Volume2,
  Hash,
  Send,
  Lock,
  Unlock,
  MessageSquare,
  Paperclip,
  FileText,
  X,
  CheckCircle2,
} from 'lucide-react';
import {
  mockFacultyChannels,
  mockFacultyCourses,
  mockFacultyMessages,
  mockFacultyProfile,
} from '../data/facultyData';
import { FacultyChannel, FacultyChannelMessage } from '../types/faculty';
import { useTranslation } from '../../shared/LanguageContext';
import { useRole } from '../../shared/RoleContext';
import { publishMaterialFromChat } from '../../shared/courseMaterialsStore';

interface ChatPageProps {
  embeddedChannelId?: string;
}

export const ChatPage: React.FC<ChatPageProps> = ({ embeddedChannelId }) => {
  const [searchParams] = useSearchParams();
  const { t, language } = useTranslation('faculty');
  const { role } = useRole();
  const isAr = language === 'ar';
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [channels, setChannels] = useState<FacultyChannel[]>(mockFacultyChannels);
  const [activeId, setActiveId] = useState(
    embeddedChannelId || searchParams.get('channel') || channels[0].id
  );
  const [messagesMap, setMessagesMap] = useState<Record<string, FacultyChannelMessage[]>>(mockFacultyMessages);
  const [text, setText] = useState('');
  const [pendingAttachment, setPendingAttachment] = useState<{
    fileName: string;
    fileSize: string;
    materialType: 'lecture' | 'lab' | 'summary' | 'assignment';
  } | null>(null);
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const resolvedChannelId = embeddedChannelId || activeId;
  const activeChannel =
    channels.find((c) => c.id === resolvedChannelId) || channels[0];
  const msgs = messagesMap[activeChannel.id] || [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const sizeMb = Math.max(0.1, file.size / (1024 * 1024)).toFixed(1);
    setPendingAttachment({
      fileName: file.name,
      fileSize: `${sizeMb} MB`,
      materialType: 'lecture',
    });
    e.target.value = '';
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim() && !pendingAttachment) return;

    const courseObj = mockFacultyCourses.find(
      (c) => c.code === activeChannel.courseCode
    );

    if (pendingAttachment) {
      publishMaterialFromChat({
        courseCode: activeChannel.courseCode || 'GENERAL',
        courseName: courseObj ? courseObj.title : activeChannel.name,
        title: text.trim() || pendingAttachment.fileName.replace(/\.[^.]+$/, ''),
        type: pendingAttachment.materialType,
        uploadedBy: mockFacultyProfile.name,
        uploaderRole: role === 'ta' ? 'ta' : 'doctor',
        fileName: pendingAttachment.fileName,
        fileSize: pendingAttachment.fileSize,
      });
    }

    const newMsg: FacultyChannelMessage = {
      id: 'fm-' + Date.now(),
      channelId: activeChannel.id,
      senderName: mockFacultyProfile.name,
      senderRole: role === 'ta' ? 'ta' : 'doctor',
      avatar: mockFacultyProfile.avatar,
      content: text.trim() || pendingAttachment?.fileName || '',
      timestamp: 'Just now',
      pinned: activeChannel.isBroadcastOnly,
      attachment: pendingAttachment || undefined,
      replies: [],
    };
    setMessagesMap((prev) => ({
      ...prev,
      [activeChannel.id]: [...(prev[activeChannel.id] || []), newMsg],
    }));
    setText('');
    setPendingAttachment(null);
  };

  const handleToggleThreadsLock = () => {
    setChannels((prev) =>
      prev.map((c) => (c.id === activeChannel.id ? { ...c, threadsLocked: !c.threadsLocked } : c))
    );
  };

  const handleReplySubmit = (e: React.FormEvent, msgId: string) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    setMessagesMap((prev) => ({
      ...prev,
      [activeChannel.id]: (prev[activeChannel.id] || []).map((m) =>
        m.id === msgId
          ? {
              ...m,
              replies: [
                ...m.replies,
                {
                  id: 'rep-' + Date.now(),
                  senderName: mockFacultyProfile.name,
                  senderRole: 'doctor',
                  content: replyText.trim(),
                  timestamp: 'Just now',
                },
              ],
            }
          : m
      ),
    }));
    setReplyText('');
    setReplyTargetId(null);
  };

  return (
    <div className="flex-1 flex min-w-0 h-full overflow-hidden bg-slate-50">
      {/* Channels Sidebar (hidden when embedded inside a specific course) */}
      {!embeddedChannelId && (
        <aside className="hidden md:flex w-64 bg-white border-r rtl:border-r-0 rtl:border-l border-slate-200 flex-col h-full shrink-0">
          <div className="p-3 border-b border-slate-200">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {t('ui.faculty_pages_ChatPage.channels_broadcasts')}
            </h2>
          </div>

          <div className="p-2 space-y-1 flex-1 overflow-y-auto">
            {channels.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveId(ch.id)}
                className={`w-full px-3 py-2 rounded-lg text-xs flex items-center justify-between text-left rtl:text-right cursor-pointer transition-colors ${
                  ch.id === activeChannel.id
                    ? 'bg-blue-50 text-blue-700 font-semibold border border-blue-200'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  {ch.isBroadcastOnly ? (
                    <Volume2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                  ) : (
                    <Hash className="w-3.5 h-3.5 text-blue-600 shrink-0" />
                  )}
                  <span className="truncate">{isAr ? ch.nameAr : ch.name}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono shrink-0">{ch.memberCount}</span>
              </button>
            ))}
          </div>
        </aside>
      )}

      {/* Main Channel Stage */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden">
        <div className="h-14 px-4 sm:px-6 bg-white border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            {activeChannel.isBroadcastOnly ? (
              <Volume2 className="w-4 h-4 text-amber-600 shrink-0" />
            ) : (
              <Hash className="w-4 h-4 text-blue-600 shrink-0" />
            )}
            <h3 className="font-bold text-sm text-slate-900 truncate">
              {isAr ? activeChannel.nameAr : activeChannel.name}
            </h3>
            {activeChannel.isBroadcastOnly && (
              <span className="text-[10px] bg-amber-50 text-amber-800 border border-amber-200 px-2 py-0.5 rounded font-semibold shrink-0">
                {t('ui.faculty_pages_ChatPage.broadcast_mode')}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleToggleThreadsLock}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer shrink-0 ${
              activeChannel.threadsLocked
                ? 'bg-rose-50 text-rose-700 border-rose-200'
                : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
            }`}
          >
            {activeChannel.threadsLocked ? <Lock className="w-3.5 h-3.5" /> : <Unlock className="w-3.5 h-3.5" />}
            <span>
              {activeChannel.threadsLocked
                ? (t('ui.faculty_pages_ChatPage.threads_locked'))
                : (t('ui.faculty_pages_ChatPage.threads_open'))}
            </span>
          </button>
        </div>

        {/* Mobile Channel Switcher */}
        <div className="md:hidden px-3 py-2 bg-slate-50 border-b border-slate-200 flex items-center gap-1.5 overflow-x-auto shrink-0">
          {channels.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setActiveId(ch.id)}
              className={`px-2.5 py-1 rounded-lg text-xs font-semibold shrink-0 cursor-pointer border ${
                ch.id === activeChannel.id
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-white text-slate-700 border-slate-200'
              }`}
            >
              {ch.courseCode || (t('ui.faculty_pages_ChatPage.notices'))}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {msgs.map((msg) => (
            <div key={msg.id} className="bg-white border border-slate-200 rounded-xl p-4 space-y-3 shadow-2xs">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <img src={msg.avatar} alt={msg.senderName} className="w-8 h-8 rounded-lg object-cover" />
                  <div>
                    <span className="text-xs font-bold text-slate-900">{msg.senderName}</span>
                    <span className="text-[11px] text-slate-400 ml-2">{msg.timestamp}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setReplyTargetId(replyTargetId === msg.id ? null : msg.id)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline cursor-pointer"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>{msg.replies.length} {t('ui.faculty_pages_ChatPage.replies')}</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">{msg.content}</p>

              {msg.attachment && (
                <div className="flex flex-wrap items-center justify-between gap-2 bg-blue-50/70 border border-blue-200 rounded-xl px-3 py-2 text-xs">
                  <div className="flex items-center gap-2 min-w-0">
                    <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                    <span className="font-bold text-slate-900 truncate">{msg.attachment.fileName}</span>
                    <span className="text-[11px] text-slate-500">({msg.attachment.fileSize})</span>
                  </div>
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                    <CheckCircle2 className="w-3 h-3" />
                    {t('ui.faculty_pages_ChatPage.auto_synced_to_materials')}
                  </span>
                </div>
              )}

              {msg.replies.length > 0 && (
                <div className="pl-4 rtl:pl-0 rtl:pr-4 border-l-2 rtl:border-l-0 rtl:border-r-2 border-slate-200 space-y-2 pt-1">
                  {msg.replies.map((r) => (
                    <div key={r.id} className="text-xs bg-slate-50 p-2.5 rounded-lg">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="font-bold text-slate-900">{r.senderName}</span>
                        <span className="text-[10px] text-slate-400">{r.timestamp}</span>
                      </div>
                      <p className="text-slate-700">{r.content}</p>
                    </div>
                  ))}
                </div>
              )}

              {replyTargetId === msg.id && (
                <form onSubmit={(e) => handleReplySubmit(e, msg.id)} className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder={t('ui.faculty_pages_ChatPage.write_an_official_thread_reply')}
                    className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    {t('ui.faculty_pages_ChatPage.reply')}
                  </button>
                </form>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200 space-y-2">
          {pendingAttachment && (
            <div className="flex flex-wrap items-center justify-between gap-2 bg-blue-50 border border-blue-200 rounded-xl px-3 py-2 text-xs">
              <div className="flex items-center gap-2 min-w-0">
                <FileText className="w-4 h-4 text-blue-600 shrink-0" />
                <span className="font-bold text-slate-900 truncate">{pendingAttachment.fileName}</span>
                <span className="text-[11px] text-slate-500">({pendingAttachment.fileSize})</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={pendingAttachment.materialType}
                  onChange={(e) =>
                    setPendingAttachment({
                      ...pendingAttachment,
                      materialType: e.target.value as 'lecture' | 'lab' | 'summary' | 'assignment',
                    })
                  }
                  className="text-[11px] font-semibold bg-white border border-blue-200 rounded-lg px-2 py-1 text-slate-800"
                >
                  <option value="lecture">{t('ui.faculty_pages_ChatPage.material_type_lecture')}</option>
                  <option value="lab">{t('ui.faculty_pages_ChatPage.material_type_lab')}</option>
                  <option value="summary">{t('ui.faculty_pages_ChatPage.material_type_summary')}</option>
                  <option value="assignment">{t('ui.faculty_pages_ChatPage.material_type_assignment')}</option>
                </select>
                <button
                  type="button"
                  onClick={() => setPendingAttachment(null)}
                  className="text-slate-400 hover:text-rose-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-xl p-1.5 focus-within:border-blue-500">
            <input
              ref={fileInputRef}
              type="file"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              title={t('ui.faculty_pages_ChatPage.attach_material')}
              className="p-2 text-slate-500 hover:text-blue-600 hover:bg-white rounded-lg cursor-pointer transition-colors"
            >
              <Paperclip className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                activeChannel.isBroadcastOnly
                  ? (t('ui.faculty_pages_ChatPage.post_an_official_announcement_to'))
                  : (t('ui.faculty_pages_ChatPage.message', { v0: activeChannel.name }))
              }
              className="flex-1 bg-transparent text-xs text-slate-900 px-2 py-1 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!text.trim() && !pendingAttachment}
              className="p-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-lg cursor-pointer"
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

