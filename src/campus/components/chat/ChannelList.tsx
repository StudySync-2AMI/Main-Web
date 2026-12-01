import React, { useState } from 'react';
import { Channel, ChannelCategory, User } from '../../types/chat';
import { DirectMessage } from '../../types/campusLife';
import { currentUser } from '../../data/mockData';
import { useTranslation } from '../../../shared/LanguageContext';
import { 
  Hash, 
  Volume2, 
  BookOpen, 
  Users, 
  Lock, 
  Search, 
  Plus, 
  ChevronDown, 
  ChevronRight,
  MessageSquare,
  Sparkles,
  Coffee,
  ShieldCheck,
  GraduationCap
} from 'lucide-react';

interface ChannelListProps {
  channels: Channel[];
  activeChannelId: string | null;
  onSelectChannel: (id: string) => void;
  onCreateChannel?: () => void;
  users: User[];
  activeUserId: string | null;
  onSelectUser: (user: User) => void;
  dms?: Record<string, DirectMessage[]>;
}

type ChatTab = 'channels' | 'dms';
type ChannelFilter = 'all' | 'courses' | 'broadcasts' | 'squads' | 'teams';

export const ChannelList: React.FC<ChannelListProps> = ({
  channels,
  activeChannelId,
  onSelectChannel,
  onCreateChannel,
  users,
  activeUserId,
  onSelectUser,
  dms = {},
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';

  const [activeTab, setActiveTab] = useState<ChatTab>(activeUserId ? 'dms' : 'channels');
  const [searchQuery, setSearchQuery] = useState('');
  const [channelFilter, setChannelFilter] = useState<ChannelFilter>('all');
  const [collapsed, setCollapsed] = useState<Record<string, boolean>>({});

  const toggleSection = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const otherUsers = users.filter((u) => u.id !== currentUser.id);

  // Unread DM counter
  const totalUnreadDms = Object.values(dms)
    .flat()
    .filter((m) => m.receiverId === currentUser.id && !m.isRead).length;

  const totalUnreadChannels = channels.reduce((acc, c) => acc + (c.unreadCount || 0), 0);

  // Filtered lists
  const filteredChannels = channels.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (c.nameAr && c.nameAr.includes(searchQuery)) ||
      (c.courseCode && c.courseCode.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const filteredUsers = otherUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (u.nameAr && u.nameAr.includes(searchQuery)) ||
      u.faculty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const broadcastChannels = filteredChannels.filter((c) => c.category === 'announcements' || c.type === 'broadcast');
  const courseChannels = filteredChannels.filter((c) => c.category === 'courses' || c.type === 'course');
  const teamChannels = filteredChannels.filter((c) => c.category === 'teams' || c.type === 'team');
  const squadChannels = filteredChannels.filter((c) => c.category === 'study-squads' || c.type === 'squad');
  const socialChannels = filteredChannels.filter((c) => c.category === 'cohort' || c.type === 'social');

  return (
    <div
      role="region"
      aria-label={t('ui.campus_components_chat_ChannelList.chat_and_conversation_list')}
      className="w-64 sm:w-72 bg-white border-r rtl:border-r-0 rtl:border-l border-slate-200 flex flex-col h-full shrink-0 select-none"
    >
      {/* Top Dual Tabs: Channels vs Direct Messages */}
      <div className="p-3 border-b border-slate-200 space-y-2.5">
        <div className="grid grid-cols-2 p-1 bg-slate-100 rounded-xl gap-1 text-xs font-semibold">
          <button
            type="button"
            onClick={() => setActiveTab('channels')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all cursor-pointer ${
              activeTab === 'channels'
                ? 'bg-white text-blue-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Hash className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_ChannelList.channels')}</span>
            {totalUnreadChannels > 0 && (
              <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.2 rounded-full font-bold">
                {totalUnreadChannels}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('dms')}
            className={`flex items-center justify-center gap-1.5 py-1.5 rounded-lg transition-all cursor-pointer relative ${
              activeTab === 'dms'
                ? 'bg-white text-blue-700 shadow-xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <MessageSquare className="w-3.5 h-3.5" />
            <span>{t('ui.campus_components_chat_ChannelList.dms')}</span>
            {totalUnreadDms > 0 && (
              <span className="w-2 h-2 rounded-full bg-rose-500" />
            )}
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 rtl:right-2.5 rtl:left-auto top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={
              activeTab === 'channels'
                ? (t('ui.campus_components_chat_ChannelList.search_channels'))
                : (t('ui.campus_components_chat_ChannelList.search_classmates_staff'))
            }
            className="w-full pl-8 rtl:pr-8 rtl:pl-2.5 pr-2.5 py-1.5 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 rounded-lg border border-slate-200 focus:outline-none focus:border-blue-500 font-medium"
          />
        </div>

        {/* Sub-filter pills for Channels tab */}
        {activeTab === 'channels' && (
          <div className="flex items-center gap-1 overflow-x-auto pb-0.5">
            {[
              { id: 'all', labelKey: 'ui.campus_components_chat_ChannelList.filter_all' },
              { id: 'courses', labelKey: 'ui.campus_components_chat_ChannelList.filter_courses' },
              { id: 'teams', labelKey: 'ui.campus_components_chat_ChannelList.filter_teams' },
              { id: 'squads', labelKey: 'ui.campus_components_chat_ChannelList.filter_squads' },
              { id: 'broadcasts', labelKey: 'ui.campus_components_chat_ChannelList.filter_notices' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setChannelFilter(tab.id as any)}
                className={`px-2.5 py-1 rounded-md text-[11px] font-semibold transition-all shrink-0 cursor-pointer ${
                  channelFilter === tab.id
                    ? 'bg-blue-50 text-blue-700 border border-blue-200'
                    : 'bg-slate-50 text-slate-600 hover:bg-slate-100'
                }`}
              >
                {t(tab.labelKey)}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Tab 1: Channels & Groups */}
      {activeTab === 'channels' ? (
        <div className="flex-1 overflow-y-auto p-2 space-y-4">
          {/* Header Action: Add Squad */}
          <div className="flex items-center justify-between px-2 text-xs text-slate-500">
            <span className="font-bold text-[10px] uppercase tracking-wider text-slate-400">
              {t('ui.campus_components_chat_ChannelList.channels_groups')}
            </span>
            {onCreateChannel && (
              <button
                type="button"
                onClick={onCreateChannel}
                className="flex items-center gap-1 text-[10px] bg-blue-50 hover:bg-blue-100 text-blue-700 px-2 py-0.5 rounded-lg transition-colors cursor-pointer border border-blue-200 font-bold"
                title={t('ui.campus_components_chat_ChannelList.create_study_squad')}
              >
                <Plus className="w-3 h-3" />
                <span>{t('ui.campus_components_chat_ChannelList.new_squad')}</span>
              </button>
            )}
          </div>

          {/* 1. ENROLLED COURSES SECTION (Auto-Enrolled) */}
          {(channelFilter === 'all' || channelFilter === 'courses') && courseChannels.length > 0 && (
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('courses')}
                className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:text-slate-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  {collapsed['courses'] ? (
                    <ChevronRight className="w-3 h-3 rtl:rotate-180" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                  <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                  <span>{t('ui.campus_components_chat_ChannelList.enrolled_courses')}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{courseChannels.length}</span>
              </button>

              {!collapsed['courses'] && (
                <div className="space-y-0.5">
                  {courseChannels.map((c) => {
                    const isActive = activeChannelId === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => onSelectChannel(c.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left rtl:text-right cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                            : 'text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className="text-[10px] bg-slate-100 text-blue-700 font-mono px-1.5 py-0.5 rounded font-bold shrink-0">
                            {c.courseCode}
                          </span>
                          <span className="truncate">
                            {isAr && c.nameAr ? c.nameAr : c.name}
                          </span>
                        </div>
                        {c.unreadCount ? (
                          <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shrink-0">
                            {c.unreadCount}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 2. OFFICIAL ANNOUNCEMENTS SECTION */}
          {(channelFilter === 'all' || channelFilter === 'broadcasts') && broadcastChannels.length > 0 && (
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('broadcasts')}
                className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:text-slate-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  {collapsed['broadcasts'] ? (
                    <ChevronRight className="w-3 h-3 rtl:rotate-180" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                  <Volume2 className="w-3.5 h-3.5 text-amber-600" />
                  <span>{t('ui.campus_components_chat_ChannelList.official_broadcasts')}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{broadcastChannels.length}</span>
              </button>

              {!collapsed['broadcasts'] && (
                <div className="space-y-0.5">
                  {broadcastChannels.map((c) => {
                    const isActive = activeChannelId === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => onSelectChannel(c.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left rtl:text-right cursor-pointer ${
                          isActive
                            ? 'bg-amber-50 text-amber-900 border border-amber-200 font-semibold'
                            : 'text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Volume2 className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                          <span className="truncate">
                            {isAr && c.nameAr ? c.nameAr : c.name}
                          </span>
                        </div>
                        {c.unreadCount ? (
                          <span className="bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shrink-0">
                            {c.unreadCount}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 3. COURSE TEAMS SECTION */}
          {(channelFilter === 'all' || channelFilter === 'teams') && teamChannels.length > 0 && (
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('teams')}
                className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:text-slate-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  {collapsed['teams'] ? (
                    <ChevronRight className="w-3 h-3 rtl:rotate-180" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                  <Users className="w-3.5 h-3.5 text-violet-600" />
                  <span>{t('ui.campus_components_chat_ChannelList.course_teams')}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{teamChannels.length}</span>
              </button>

              {!collapsed['teams'] && (
                <div className="space-y-0.5">
                  {teamChannels.map((c) => {
                    const isActive = activeChannelId === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => onSelectChannel(c.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left rtl:text-right cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                            : 'text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Users className="w-3.5 h-3.5 text-violet-600 shrink-0" />
                          <span className="truncate">
                            {isAr && c.nameAr ? c.nameAr : c.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">
                          {c.memberCount}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 4. STUDY SQUADS SECTION */}
          {(channelFilter === 'all' || channelFilter === 'squads') && squadChannels.length > 0 && (
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('squads')}
                className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:text-slate-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  {collapsed['squads'] ? (
                    <ChevronRight className="w-3 h-3 rtl:rotate-180" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                  <Lock className="w-3.5 h-3.5 text-emerald-600" />
                  <span>{t('ui.campus_components_chat_ChannelList.study_squads')}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{squadChannels.length}</span>
              </button>

              {!collapsed['squads'] && (
                <div className="space-y-0.5">
                  {squadChannels.map((c) => {
                    const isActive = activeChannelId === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => onSelectChannel(c.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left rtl:text-right cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                            : 'text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Lock className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                          <span className="truncate">
                            {isAr && c.nameAr ? c.nameAr : c.name}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-400 font-mono shrink-0">
                          {c.memberCount}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* 4. CAMPUS SOCIAL & BATCH LOUNGES */}
          {(channelFilter === 'all' || channelFilter === 'courses') && socialChannels.length > 0 && (
            <div className="space-y-1">
              <button
                type="button"
                onClick={() => toggleSection('social')}
                className="w-full flex items-center justify-between px-2 py-1 text-[11px] font-bold text-slate-500 uppercase tracking-wider hover:text-slate-800 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-1.5">
                  {collapsed['social'] ? (
                    <ChevronRight className="w-3 h-3 rtl:rotate-180" />
                  ) : (
                    <ChevronDown className="w-3 h-3" />
                  )}
                  <Coffee className="w-3.5 h-3.5 text-slate-500" />
                  <span>{t('ui.campus_components_chat_ChannelList.cohort_lounges')}</span>
                </div>
                <span className="text-[10px] text-slate-400 font-mono">{socialChannels.length}</span>
              </button>

              {!collapsed['social'] && (
                <div className="space-y-0.5">
                  {socialChannels.map((c) => {
                    const isActive = activeChannelId === c.id;
                    return (
                      <button
                        key={c.id}
                        onClick={() => onSelectChannel(c.id)}
                        className={`w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs transition-colors text-left rtl:text-right cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 border border-blue-200 font-semibold'
                            : 'text-slate-700 font-medium hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate">
                          <Users className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                          <span className="truncate">
                            {isAr && c.nameAr ? c.nameAr : c.name}
                          </span>
                        </div>
                        {c.unreadCount ? (
                          <span className="bg-blue-600 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full shrink-0">
                            {c.unreadCount}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        /* Tab 2: Direct Messages Contacts Stream */
        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
            <span>{t('ui.campus_components_chat_ChannelList.conversations')}</span>
            <span className="font-mono">{filteredUsers.length}</span>
          </div>

          {filteredUsers.length === 0 ? (
            <div className="py-8 text-center text-xs text-slate-400">
              {t('ui.campus_components_chat_ChannelList.no_matching_classmates_or_staff')}
            </div>
          ) : (
            filteredUsers.map((user) => {
              const isActive = activeUserId === user.id && activeChannelId === null;
              const userDms = dms[user.id] || [];
              const lastMsg = userDms[userDms.length - 1];

              return (
                <button
                  key={user.id}
                  onClick={() => onSelectUser(user)}
                  className={`w-full p-2.5 rounded-xl flex items-start gap-2.5 text-left rtl:text-right transition-all cursor-pointer ${
                    isActive
                      ? 'bg-blue-50 text-blue-900 border border-blue-200 font-semibold'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  <div className="relative shrink-0 mt-0.5">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-1">
                      <p className="font-bold text-xs truncate">
                        {isAr && user.nameAr ? user.nameAr : user.name}
                      </p>
                      {user.role === 'doctor' && (
                        <span className="text-[9px] bg-violet-50 text-violet-700 border border-violet-200 px-1.5 py-0.2 rounded font-bold shrink-0">
                          Doctor
                        </span>
                      )}
                      {user.role === 'ta' && (
                        <span className="text-[9px] bg-blue-50 text-blue-700 border border-blue-200 px-1.5 py-0.2 rounded font-bold shrink-0">
                          TA
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">
                      {lastMsg ? lastMsg.text : user.statusMessage || user.faculty}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      )}
    </div>
  );
};
