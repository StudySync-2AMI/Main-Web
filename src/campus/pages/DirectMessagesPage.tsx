import React, { useState } from 'react';
import { allUsersList, currentUser } from '../data/mockData';
import { mockDirectMessages } from '../data/campusExtendedData';
import { DirectMessage } from '../types/campusLife';
import { User } from '../types/chat';
import { useTranslation } from '../context/LanguageContext';
import { 
  Send, 
  Search, 
  MessageSquare, 
  UserCheck, 
  Clock, 
  CheckCheck,
  Smile,
  Paperclip
} from 'lucide-react';

export const DirectMessagesPage: React.FC = () => {
  const { t, language } = useTranslation();
  const isAr = language === 'ar';

  const otherUsers = allUsersList.filter((u) => u.id !== currentUser.id);
  const [activeUser, setActiveUser] = useState<User>(otherUsers[0]);
  const [dms, setDms] = useState<Record<string, DirectMessage[]>>(mockDirectMessages);
  const [inputText, setInputText] = useState('');
  const [searchUser, setSearchUser] = useState('');

  const activeMessages = dms[activeUser.id] || [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg: DirectMessage = {
      id: 'dm-' + Date.now(),
      senderId: currentUser.id,
      receiverId: activeUser.id,
      text: inputText.trim(),
      timestamp: 'Just now',
      isRead: true,
    };

    setDms({
      ...dms,
      [activeUser.id]: [...activeMessages, newMsg],
    });
    setInputText('');
  };

  const filteredUsers = otherUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchUser.toLowerCase()) ||
      (u.nameAr && u.nameAr.includes(searchUser)) ||
      u.faculty.toLowerCase().includes(searchUser.toLowerCase())
  );

  return (
    <div className="flex-1 flex overflow-hidden bg-slate-50">
      {/* Users Directory Sidebar */}
      <div className="w-80 bg-white border-r rtl:border-r-0 rtl:border-l border-slate-200 flex flex-col h-full shrink-0">
        <div className="p-4 border-b border-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="font-black text-sm text-slate-900">
              {isAr ? 'الرسائل الخاصة المباشرة (DMs)' : 'Direct Messages'}
            </h3>
            <span className="text-xs bg-teal-50 text-teal-700 font-bold px-2 py-0.5 rounded-full border border-teal-200">
              {otherUsers.length}
            </span>
          </div>

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchUser}
              onChange={(e) => setSearchUser(e.target.value)}
              placeholder={isAr ? 'بحث عن زميل أو معيد...' : 'Search classmates or TAs...'}
              className="w-full pl-9 rtl:pr-9 rtl:pl-3 pr-3 py-1.5 text-xs bg-slate-50 text-slate-800 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
          {filteredUsers.map((user) => {
            const isActive = user.id === activeUser.id;
            const userDms = dms[user.id] || [];
            const lastMsg = userDms[userDms.length - 1];

            return (
              <button
                key={user.id}
                onClick={() => setActiveUser(user)}
                className={`w-full p-3 flex items-start gap-3 hover:bg-slate-50 transition-colors text-left rtl:text-right cursor-pointer ${
                  isActive ? 'bg-teal-50/60 border-l-4 rtl:border-l-0 rtl:border-r-4 border-teal-600' : ''
                }`}
              >
                <div className="relative shrink-0">
                  <img
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-200"
                  />
                  <span
                    className={`absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full ring-2 ring-white ${
                      user.status === 'online' ? 'bg-emerald-500' : 'bg-slate-400'
                    }`}
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="font-bold text-xs text-slate-900 truncate">
                      {isAr && user.nameAr ? user.nameAr : user.name}
                    </h4>
                    {lastMsg && (
                      <span className="text-[10px] text-slate-400 shrink-0">{lastMsg.timestamp}</span>
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">
                    {lastMsg ? lastMsg.text : user.department || user.faculty}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col h-full overflow-hidden">
        {/* Active Contact Header */}
        <div className="h-16 px-6 bg-white border-b border-slate-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-3">
            <img
              src={activeUser.avatar}
              alt={activeUser.name}
              className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-200"
            />
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-slate-900 text-sm">
                  {isAr && activeUser.nameAr ? activeUser.nameAr : activeUser.name}
                </h3>
                <span className="text-[10px] bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full font-semibold">
                  {activeUser.role}
                </span>
              </div>
              <p className="text-[11px] text-slate-400">
                {activeUser.statusMessage || activeUser.email}
              </p>
            </div>
          </div>
        </div>

        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {activeMessages.map((msg) => {
            const isMe = msg.senderId === currentUser.id;

            return (
              <div
                key={msg.id}
                className={`flex items-end gap-2 ${isMe ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed shadow-xs ${
                    isMe
                      ? 'bg-teal-600 text-white rounded-br-xs'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-xs'
                  }`}
                >
                  <p>{msg.text}</p>
                  <span
                    className={`block text-[10px] mt-1 text-right ${
                      isMe ? 'text-teal-200' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-white border-t border-slate-200">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-2xl p-2 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                isAr
                  ? `أرسل رسالة خاصة إلى ${activeUser.name}...`
                  : `Send a direct message to ${activeUser.name}...`
              }
              className="flex-1 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none px-2"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="p-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-xl transition-all shadow-sm cursor-pointer"
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

