import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Volume2, Hash, Send, Lock, Unlock, MessageSquare } from 'lucide-react';
import {
  mockFacultyChannels,
  mockFacultyMessages,
  mockFacultyProfile,
} from '../data/facultyData';
import { FacultyChannel, FacultyChannelMessage } from '../types/faculty';
import { useTranslation } from '../context/LanguageContext';

export const ChatPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [channels, setChannels] = useState<FacultyChannel[]>(mockFacultyChannels);
  const [activeId, setActiveId] = useState(searchParams.get('channel') || channels[0].id);
  const [messagesMap, setMessagesMap] = useState<Record<string, FacultyChannelMessage[]>>(mockFacultyMessages);
  const [text, setText] = useState('');
  const [replyTargetId, setReplyTargetId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');

  const activeChannel = channels.find((c) => c.id === activeId) || channels[0];
  const msgs = messagesMap[activeChannel.id] || [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    const newMsg: FacultyChannelMessage = {
      id: 'fm-' + Date.now(),
      channelId: activeChannel.id,
      senderName: mockFacultyProfile.name,
      senderRole: 'doctor',
      avatar: mockFacultyProfile.avatar,
      content: text.trim(),
      timestamp: 'Just now',
      pinned: activeChannel.isBroadcastOnly,
      replies: [],
    };
    setMessagesMap((prev) => ({
      ...prev,
      [activeChannel.id]: [...(prev[activeChannel.id] || []), newMsg],
    }));
    setText('');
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
      {/* Channels Sidebar */}
      <aside className="hidden md:flex w-64 bg-white border-r rtl:border-r-0 rtl:border-l border-slate-200 flex-col h-full shrink-0">
        <div className="p-3 border-b border-slate-200">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {isAr ? 'قنوات المقررات والإعلانات' : 'Channels & Broadcasts'}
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
                {isAr ? 'قراءة فقط للطلاب' : 'Broadcast Mode'}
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
                ? (isAr ? 'التعليقات مغلقة' : 'Threads Locked')
                : (isAr ? 'التعليقات مفتوحة' : 'Threads Open')}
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
              {ch.courseCode || (isAr ? 'الإعلانات' : 'Notices')}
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
                  <span>{msg.replies.length} {isAr ? 'ردود' : 'replies'}</span>
                </button>
              </div>

              <p className="text-xs sm:text-sm text-slate-800 leading-relaxed whitespace-pre-wrap">{msg.content}</p>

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
                    placeholder={isAr ? 'اكتب رداً رسمياً...' : 'Write an official thread reply...'}
                    className="flex-1 px-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-3 py-1.5 bg-blue-600 text-white rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    {isAr ? 'رد' : 'Reply'}
                  </button>
                </form>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSend} className="p-3 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-xl p-1.5 focus-within:border-blue-500">
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={
                activeChannel.isBroadcastOnly
                  ? (isAr ? 'نشر إعلان رسمي لجميع الطلاب...' : 'Post an official announcement to all students...')
                  : (isAr ? `إرسال رسالة في ${activeChannel.name}...` : `Message #${activeChannel.name}...`)
              }
              className="flex-1 bg-transparent text-xs text-slate-900 px-2 py-1 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!text.trim()}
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

