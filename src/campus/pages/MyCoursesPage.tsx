import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  BookOpen,
  FolderGit2,
  ClipboardList,
  CalendarCheck2,
  Award,
  MessageSquare,
  ExternalLink,
  FileText,
} from 'lucide-react';
import {
  sampleCourses,
  sampleMaterials,
  initialChannels,
  initialMessages,
  currentUser,
} from '../data/mockData';
import { INITIAL_ASSIGNMENTS } from '../components/assignments/assignmentsData';
import { mockAttendanceRecords, mockYearWorkGrades } from '../../sis/data/academicExtendedData';
import { Channel, Message, Poll, ThreadReply } from '../types/chat';
import { ChatArea } from '../components/chat/ChatArea';
import { ReplyingTo } from '../components/chat/MessageInput';
import { useTranslation } from '../../shared/LanguageContext';

type CourseTab = 'materials' | 'assignments' | 'attendance' | 'grades' | 'chat';

export const MyCoursesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const { t, language } = useTranslation('campus');
  const { t: tSis } = useTranslation('sis');
  const { t: tFaculty } = useTranslation('faculty');
  const isAr = language === 'ar';

  const initialCourse = searchParams.get('course') || sampleCourses[0].code;
  const initialTab = (searchParams.get('tab') as CourseTab) || 'materials';

  const [selectedCode, setSelectedCode] = useState(initialCourse);
  const [activeTab, setActiveTab] = useState<CourseTab>(initialTab);
  const [channels, setChannels] = useState<Channel[]>(initialChannels);
  const [allMessages, setAllMessages] = useState<Record<string, Message[]>>(initialMessages);

  const selectedCourse = useMemo(
    () => sampleCourses.find((c) => c.code === selectedCode) || sampleCourses[0],
    [selectedCode]
  );

  const activeChannel = useMemo(() => {
    const codeLower = selectedCourse.code.toLowerCase();
    return (
      channels.find((c) => c.id.toLowerCase().includes(codeLower) || c.name.toLowerCase().includes(codeLower)) ||
      channels[0]
    );
  }, [channels, selectedCourse.code]);

  const handleSelectCourse = (code: string) => {
    setSelectedCode(code);
    setSearchParams({ course: code, tab: activeTab });
  };

  const handleSelectTab = (tab: CourseTab) => {
    setActiveTab(tab);
    setSearchParams({ course: selectedCourse.code, tab });
  };

  const handleSendMessage = (text: string, attachmentName?: string, replyingTo?: ReplyingTo) => {
    const finalContent = replyingTo
      ? `> @${replyingTo.senderName}: "${replyingTo.content}"\n\n${text}`
      : text;

    const newMsg: Message = {
      id: 'm-' + Date.now(),
      channelId: activeChannel.id,
      sender: currentUser,
      content: finalContent,
      timestamp: 'Just now',
      attachments: attachmentName
        ? [{ id: 'att-' + Date.now(), name: attachmentName, size: '2.4 MB', type: 'pdf', url: '#' }]
        : undefined,
      reactions: [],
      threadReplies: [],
    };

    setAllMessages((prev) => ({
      ...prev,
      [activeChannel.id]: [...(prev[activeChannel.id] || []), newMsg],
    }));
  };

  const handleAddReaction = (messageId: string, emoji: string) => {
    setAllMessages((prev) => {
      const list = prev[activeChannel.id] || [];
      const updated = list.map((m) => {
        if (m.id !== messageId) return m;
        const reactions = m.reactions ? [...m.reactions] : [];
        const existing = reactions.find((r) => r.emoji === emoji);
        if (existing) {
          if (existing.users.includes(currentUser.id)) {
            existing.count -= 1;
            existing.users = existing.users.filter((uid) => uid !== currentUser.id);
          } else {
            existing.count += 1;
            existing.users.push(currentUser.id);
          }
        } else {
          reactions.push({ emoji, count: 1, users: [currentUser.id] });
        }
        return { ...m, reactions: reactions.filter((r) => r.count > 0) };
      });
      return { ...prev, [activeChannel.id]: updated };
    });
  };

  const handleSendThreadReply = (parentId: string, text: string) => {
    const newReply: ThreadReply = {
      id: 'tr-' + Date.now(),
      sender: currentUser,
      content: text,
      timestamp: 'Just now',
    };
    setAllMessages((prev) => {
      const list = prev[activeChannel.id] || [];
      const updated = list.map((m) => {
        if (m.id !== parentId) return m;
        const replies = m.threadReplies ? [...m.threadReplies, newReply] : [newReply];
        return { ...m, threadReplies: replies, threadCount: replies.length };
      });
      return { ...prev, [activeChannel.id]: updated };
    });
  };

  const handleVotePoll = (messageId: string, optionId: string) => {
    setAllMessages((prev) => {
      const list = prev[activeChannel.id] || [];
      const updated = list.map((m) => {
        if (m.id !== messageId || !m.poll) return m;
        const updatedOptions = m.poll.options.map((opt) => {
          const isTarget = opt.id === optionId;
          const voted = opt.votes.includes(currentUser.id);
          if (isTarget) {
            return {
              ...opt,
              votes: voted ? opt.votes.filter((u) => u !== currentUser.id) : [...opt.votes, currentUser.id],
            };
          }
          return { ...opt, votes: opt.votes.filter((u) => u !== currentUser.id) };
        });
        return { ...m, poll: { ...m.poll, options: updatedOptions } };
      });
      return { ...prev, [activeChannel.id]: updated };
    });
  };

  const handleCreatePoll = (pollData: Omit<Poll, 'id'>) => {
    const newPollMsg: Message = {
      id: 'm-poll-' + Date.now(),
      channelId: activeChannel.id,
      sender: currentUser,
      content: `📊 ${pollData.question}`,
      timestamp: 'Just now',
      poll: { id: 'poll-' + Date.now(), ...pollData },
      reactions: [],
      threadReplies: [],
    };
    setAllMessages((prev) => ({
      ...prev,
      [activeChannel.id]: [...(prev[activeChannel.id] || []), newPollMsg],
    }));
  };

  const handleAddMembers = (userIds: string[]) => {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === activeChannel.id
          ? { ...ch, members: Array.from(new Set([...(ch.members || []), ...userIds])) }
          : ch
      )
    );
  };

  const courseMaterials = useMemo(
    () => sampleMaterials.filter((m) => m.courseCode === selectedCourse.code),
    [selectedCourse.code]
  );

  const courseAssignments = useMemo(
    () => INITIAL_ASSIGNMENTS.filter((a) => a.courseCode === selectedCourse.code),
    [selectedCourse.code]
  );

  const courseAttendance = useMemo(
    () => mockAttendanceRecords.find((r) => r.courseCode === selectedCourse.code),
    [selectedCourse.code]
  );

  const courseGrades = useMemo(
    () => mockYearWorkGrades.find((g) => g.courseCode === selectedCourse.code),
    [selectedCourse.code]
  );

  const tabs: { id: CourseTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
    { id: 'materials', label: t('nav.materials'), icon: FolderGit2 },
    { id: 'assignments', label: t('nav.assignments'), icon: ClipboardList },
    { id: 'attendance', label: tSis('nav.attendance'), icon: CalendarCheck2 },
    { id: 'grades', label: tSis('nav.yearWork'), icon: Award },
    { id: 'chat', label: t('nav.chats'), icon: MessageSquare },
  ];

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-slate-50">
      {/* Course-First Header (mirrors Faculty CourseWorkspacePage) */}
      <div className="bg-white border-b border-slate-200 px-4 sm:px-6 pt-4 pb-0 shrink-0">
        <div className="max-w-6xl mx-auto space-y-3">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-wrap">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <select
                    value={selectedCourse.code}
                    onChange={(e) => handleSelectCourse(e.target.value)}
                    aria-label={tFaculty('ui.faculty_components_Sidebar.my_courses')}
                    className="text-base sm:text-lg font-extrabold text-slate-900 bg-transparent border-b border-dashed border-slate-300 focus:outline-none focus:border-blue-600 cursor-pointer pr-2"
                  >
                    {sampleCourses.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} — {isAr ? c.titleAr : c.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 mt-0.5">
                  <span className="font-semibold text-slate-700">{selectedCourse.doctor}</span>
                  <span>•</span>
                  <span>{selectedCourse.department}</span>
                  <span>•</span>
                  <span>{selectedCourse.semester}</span>
                </div>
              </div>
            </div>

            {/* Course Quick Pills */}
            <div className="flex flex-wrap gap-1.5">
              {sampleCourses.map((c) => (
                <button
                  key={c.code}
                  type="button"
                  onClick={() => handleSelectCourse(c.code)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    c.code === selectedCourse.code
                      ? 'bg-slate-900 text-white shadow-2xs'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c.code}
                </button>
              ))}
            </div>
          </div>

          {/* Course Sub-Navigation Tabs */}
          <div className="flex items-center gap-1 overflow-x-auto pt-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => handleSelectTab(tab.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-bold border-b-2 transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'border-blue-600 text-blue-700'
                      : 'border-transparent text-slate-500 hover:text-slate-900'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Course Content Area */}
      {activeTab === 'chat' ? (
        <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <ChatArea
            channel={activeChannel}
            messages={allMessages[activeChannel.id] || []}
            onSendMessage={handleSendMessage}
            onAddReaction={handleAddReaction}
            onSendThreadReply={handleSendThreadReply}
            onVotePoll={handleVotePoll}
            onCreatePoll={handleCreatePoll}
            onAddMembers={handleAddMembers}
          />
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto p-4 sm:p-6">
          <div className="max-w-6xl mx-auto space-y-4">
            {activeTab === 'materials' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <FolderGit2 className="w-4 h-4 text-blue-600" />
                    <span>{selectedCourse.code} — {t('nav.materials')}</span>
                  </h2>
                  <Link
                    to="/student/campus/materials"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                  >
                    <span>{t('nav.materials')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
                {courseMaterials.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4">{selectedCourse.materialsCount} {t('nav.materials')}</p>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {courseMaterials.map((mat) => (
                      <div key={mat.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <FileText className="w-4 h-4 text-slate-400 shrink-0" />
                          <div className="min-w-0">
                            <p className="text-xs font-bold text-slate-900 truncate">{mat.title}</p>
                            <p className="text-[11px] text-slate-500">
                              {mat.uploadedBy} • {mat.fileSize} • {mat.uploadDate}
                            </p>
                          </div>
                        </div>
                        <Link
                          to="/student/campus/materials"
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'assignments' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <ClipboardList className="w-4 h-4 text-blue-600" />
                    <span>{selectedCourse.code} — {t('nav.assignments')}</span>
                  </h2>
                  <Link
                    to="/student/campus/assignments"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                  >
                    <span>{t('nav.assignments')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
                {courseAssignments.length === 0 ? (
                  <Link
                    to="/student/campus/assignments"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    <span>{t('nav.assignments')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                ) : (
                  <div className="divide-y divide-slate-100">
                    {courseAssignments.map((asg) => (
                      <div key={asg.id} className="py-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-slate-900 truncate">{asg.title}</p>
                          <p className="text-[11px] text-slate-500">
                            {asg.dueDate} • {asg.status}
                          </p>
                        </div>
                        <Link
                          to="/student/campus/assignments"
                          className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold text-slate-700 shrink-0"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'attendance' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <CalendarCheck2 className="w-4 h-4 text-blue-600" />
                    <span>{selectedCourse.code} — {tSis('nav.attendance')}</span>
                  </h2>
                  <Link
                    to="/student/campus/attendance"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                  >
                    <span>{tSis('nav.attendance')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
                {courseAttendance ? (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Total</span>
                      <span className="text-base font-black text-slate-900">{courseAttendance.totalLectures}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Attended</span>
                      <span className="text-base font-black text-emerald-700">{courseAttendance.attendedLectures}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Missed</span>
                      <span className="text-base font-black text-rose-700">{courseAttendance.missedLectures}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Absence %</span>
                      <span className="text-base font-black font-mono text-slate-900">
                        {courseAttendance.absencePercentage}%
                      </span>
                    </div>
                  </div>
                ) : (
                  <Link
                    to="/student/campus/attendance"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    <span>{tSis('nav.attendance')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            )}

            {activeTab === 'grades' && (
              <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                    <Award className="w-4 h-4 text-blue-600" />
                    <span>{selectedCourse.code} — {tSis('nav.yearWork')}</span>
                  </h2>
                  <Link
                    to="/student/campus/grades"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
                  >
                    <span>{tSis('nav.yearWork')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                </div>
                {courseGrades ? (
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Midterm</span>
                      <span className="text-base font-black text-slate-900">{courseGrades.midtermMark} / 20</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Practical</span>
                      <span className="text-base font-black text-slate-900">{courseGrades.practicalMark} / 10</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Quizzes</span>
                      <span className="text-base font-black text-slate-900">{courseGrades.quizzesMark} / 10</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Attendance</span>
                      <span className="text-base font-black text-slate-900">{courseGrades.attendanceMark} / 10</span>
                    </div>
                    <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                      <span className="block text-[10px] font-bold text-slate-500 uppercase">Total</span>
                      <span className="text-base font-black text-blue-700">{courseGrades.totalYearWork} / 50</span>
                    </div>
                  </div>
                ) : (
                  <Link
                    to="/student/campus/grades"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-600 hover:underline"
                  >
                    <span>{tSis('nav.yearWork')}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
