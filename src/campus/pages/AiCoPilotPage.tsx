import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from '../../shared/LanguageContext';
import { MarkdownRenderer } from '../components/common/MarkdownRenderer';
import { AiCoPilotSidebar } from '../components/copilot/AiCoPilotSidebar';
import { AcademicAdvisorPanel } from '../components/advisor/AcademicAdvisorPanel';
import {
  Sparkles,
  Send,
  Plus,
  Search,
  Trash2,
  Copy,
  Check,
  RotateCcw,
  Paperclip,
  X,
  FileText,
  Download,
  PanelLeftClose,
  PanelLeftOpen,
  Image as ImageIcon,
  Mic,
  Square,
  Volume2,
} from 'lucide-react';

import {
  COPILOT_COURSES as COURSES,
  DEFAULT_COPILOT_SESSIONS as DEFAULT_SESSIONS,
  CopilotMediaAttachment as MediaAttachment,
  CopilotChatMessage as ChatMessage,
  CopilotChatSession as ChatSession,
} from '../data/campusExtendedData';
import { sampleMaterials } from '../data/mockData';

const STORAGE_KEY = 'studysync_copilot_sessions_v3';

const formatBytes = (bytes: number) => {
  const kb = bytes / 1024;
  return kb >= 1024 ? `${(kb / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(kb))} KB`;
};

const classifyFile = (file: File): MediaAttachment['kind'] => {
  if (file.type.startsWith('image/')) return 'image';
  if (file.type.startsWith('audio/')) return 'audio';
  return 'file';
};

export const AiCoPilotPage: React.FC = () => {
  const { t, language } = useTranslation('campus');
  const { t: tSis } = useTranslation('sis');
  const isAr = language === 'ar';

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_SESSIONS;
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(sessions[0].id);
  const [searchHistory, setSearchHistory] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  const [inputPrompt, setInputPrompt] = useState('');
  const [attachments, setAttachments] = useState<MediaAttachment[]>([]);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copilotMode, setCopilotMode] = useState<'chat' | 'advisor'>('chat');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [lightboxUrl, setLightboxUrl] = useState<string | null>(null);

  // Voice recording state
  const [isRecording, setIsRecording] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      // Strip blob URLs when persisting to localStorage
      const serializable = sessions.map((s) => ({
        ...s,
        messages: s.messages.map((m) => ({
          ...m,
          attachments: m.attachments?.map((a) => ({ ...a, url: undefined })),
        })),
      }));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(serializable));
    } catch {
      // ignore quota errors
    }
  }, [sessions]);

  const activeSession = useMemo(
    () => sessions.find((s) => s.id === activeSessionId) || sessions[0],
    [sessions, activeSessionId]
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession.messages.length, isGenerating]);

  const filteredSessions = useMemo(() => {
    if (!searchHistory.trim()) return sessions;
    const q = searchHistory.toLowerCase();
    return sessions.filter(
      (s) => s.title.toLowerCase().includes(q) || s.courseCode.toLowerCase().includes(q)
    );
  }, [sessions, searchHistory]);

  const handleNewChat = () => {
    const newSession: ChatSession = {
      id: 'session-' + Date.now(),
      title: t('ui.campus_pages_AiCoPilotPage.new_study_chat'),
      courseCode: 'GEN',
      updatedAt: 'Just now',
      messages: [],
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setInputPrompt('');
    setAttachments([]);
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions((prev) => {
      const remaining = prev.filter((s) => s.id !== id);
      if (remaining.length === 0) {
        const fresh: ChatSession = {
          id: 'session-' + Date.now(),
          title: t('ui.campus_pages_AiCoPilotPage.new_study_chat'),
          courseCode: 'GEN',
          updatedAt: 'Just now',
          messages: [],
        };
        setActiveSessionId(fresh.id);
        return [fresh];
      }
      if (activeSessionId === id) setActiveSessionId(remaining[0].id);
      return remaining;
    });
  };

  const handleCourseChange = (code: string) => {
    setSessions((prev) =>
      prev.map((s) => (s.id === activeSession.id ? { ...s, courseCode: code } : s))
    );
  };

  const addFiles = (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const next: MediaAttachment[] = Array.from(files).map((file) => {
      const kind = classifyFile(file);
      return {
        id: 'att-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
        name: file.name,
        size: formatBytes(file.size),
        kind,
        url: kind === 'image' || kind === 'audio' ? URL.createObjectURL(file) : undefined,
      };
    });
    setAttachments((prev) => [...prev, ...next]);
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    const items = e.clipboardData?.files;
    if (items && items.length > 0) {
      addFiles(items);
    }
  };

  const toggleVoiceRecording = async () => {
    if (isRecording && mediaRecorderRef.current) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === 'undefined') {
      // Fallback demo audio attachment if mic API unavailable
      setAttachments((prev) => [
        ...prev,
        {
          id: 'aud-' + Date.now(),
          name: `Voice_Note_${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.webm`,
          size: '48 KB',
          kind: 'audio',
        },
      ]);
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      audioChunksRef.current = [];

      recorder.ondataavailable = (ev) => {
        if (ev.data.size > 0) audioChunksRef.current.push(ev.data);
      };
      recorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setAttachments((prev) => [
          ...prev,
          {
            id: 'aud-' + Date.now(),
            name: `Voice_Note_${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}.webm`,
            size: formatBytes(blob.size),
            kind: 'audio',
            url,
          },
        ]);
        stream.getTracks().forEach((t) => t.stop());
      };

      mediaRecorderRef.current = recorder;
      recorder.start();
      setIsRecording(true);
    } catch {
      setIsRecording(false);
    }
  };

  const handleSend = (promptOverride?: string) => {
    const text = (promptOverride ?? inputPrompt).trim();
    if ((!text && attachments.length === 0) || isGenerating) return;

    const nowTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const usedAttachments = [...attachments];
    const userMsg: ChatMessage = {
      id: 'u-' + Date.now(),
      role: 'user',
      content: text || (t('ui.campus_pages_AiCoPilotPage.analyze_the_attached_media')),
      timestamp: nowTime,
      attachments: usedAttachments.length > 0 ? usedAttachments : undefined,
    };

    const currentCourse = activeSession.courseCode;
    const courseLabel =
      currentCourse === 'GEN'
        ? 'General Study'
        : COURSES.find((c) => c.code === currentCourse)?.name || currentCourse;

    setSessions((prev) =>
      prev.map((s) =>
        s.id === activeSession.id
          ? {
              ...s,
              title:
                s.messages.length === 0
                  ? (text || usedAttachments[0]?.name || 'New Chat').slice(0, 42)
                  : s.title,
              updatedAt: 'Just now',
              messages: [...s.messages, userMsg],
            }
          : s
      )
    );

    if (!promptOverride) setInputPrompt('');
    setAttachments([]);
    setIsGenerating(true);

    setTimeout(() => {
      const mediaSummary =
        usedAttachments.length > 0
          ? `\n\n**Processed Attachments:** ${usedAttachments
              .map((a) => `\`${a.name}\` (${a.kind})`)
              .join(', ')}\n`
          : '';

      const lower = text.toLowerCase();
      const matchedMaterials = sampleMaterials
        .filter((m) => currentCourse === 'GEN' || m.courseCode === currentCourse)
        .slice(0, 3);
      const materialCitations =
        matchedMaterials.length > 0
          ? matchedMaterials.map((m) => `- \`${m.courseCode}\`: ${m.title} (${m.fileType.toUpperCase()})`).join('\n')
          : `- ${courseLabel}`;

      let replyContent = '';

      if (
        text.includes(tSis('ui.sis_pages_AiAdvisorPage.kw_attendance')) ||
        lower.includes('attendance') ||
        lower.includes('absence') ||
        lower.includes('75%') ||
        text.includes('غياب') ||
        text.includes('حضور')
      ) {
        replyContent = `### ${tSis('nav.attendance')} — ${tSis('ui.sis_pages_AiAdvisorPage.kw_attendance')}${mediaSummary}
- **75% Rule:** Students must maintain at least **75%** attendance across lectures and lab sections to avoid course deprivation.
- **Warning Tiers:** Early alerts trigger at 15% and 20% absence; exceeding 25% requires an approved medical or official excuse.
- **How to Submit an Excuse:** Open the **${tSis('nav.attendance')}** tab and attach your supporting document for review.`;
      } else if (
        lower.includes('document') ||
        lower.includes('request') ||
        lower.includes('certificate') ||
        text.includes(tSis('nav.requests')) ||
        text.includes('وثيقة') ||
        text.includes('طلب')
      ) {
        replyContent = `### ${tSis('nav.requests')}${mediaSummary}
- **Available Documents:** Enrollment Proof, Official Status Letter, and Course Syllabus Copies.
- **How to Apply:** Go to **${tSis('nav.requests')}**, select the document type and destination entity, and track approval status directly in the portal.`;
      } else if (
        text.includes(tSis('ui.sis_pages_AiAdvisorPage.kw_graduation')) ||
        lower.includes('bylaw') ||
        lower.includes('regulation') ||
        lower.includes('senior project') ||
        text.includes('لائحة') ||
        text.includes('قوانين')
      ) {
        replyContent = `### ${tSis('ui.sis_pages_AiAdvisorPage.according_to_article_24_of_the_f')}${mediaSummary}`;
      } else {
        replyContent = `### ${t('nav.materials')} RAG (${courseLabel})${mediaSummary}
**Retrieved Course Sources:**
${materialCitations}

1. **Core Concept:** Grounded directly in your uploaded ${courseLabel} lectures and lab sheets above.
2. **Study Breakdown:** Focus on the key definitions, worked examples, and past-exam patterns from those files.
3. **Need Regulations?** Ask about **75% attendance rules**, **medical excuses**, **document requests**, or **faculty bylaws** anytime in this same chat.`;
      }

      const assistantMsg: ChatMessage = {
        id: 'a-' + Date.now(),
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === activeSession.id ? { ...s, messages: [...s.messages, assistantMsg] } : s
        )
      );
      setIsGenerating(false);
    }, 550);
  };

  const handleCopy = (id: string, content: string) => {
    navigator.clipboard.writeText(content);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleExportMarkdown = () => {
    const md = activeSession.messages
      .map((m) => `### ${m.role === 'user' ? 'Student' : 'StudySync Co-Pilot'}\n${m.content}\n`)
      .join('\n---\n\n');
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeSession.courseCode}_Study_Notes.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="flex-1 flex h-full bg-[#f8fafc] overflow-hidden relative">
      {/* Left History Sidebar */}
      {copilotMode === 'chat' && isSidebarOpen && (
        <AiCoPilotSidebar
          sessions={filteredSessions}
          activeSessionId={activeSession.id}
          searchHistory={searchHistory}
          onSearchChange={setSearchHistory}
          onSelectSession={setActiveSessionId}
          onNewChat={handleNewChat}
          onDeleteSession={handleDeleteSession}
          onCloseMobile={() => setIsSidebarOpen(false)}
          newChatLabel={t('ui.campus_pages_AiCoPilotPage.new_chat')}
          searchPlaceholder={t('ui.campus_pages_AiCoPilotPage.search_chats')}
        />
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Clean Top Bar */}
        <header className="h-14 bg-white border-b border-slate-200 px-4 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            {copilotMode === 'chat' && (
              <button
                type="button"
                onClick={() => setIsSidebarOpen((v) => !v)}
                aria-label="Toggle history"
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                {isSidebarOpen ? (
                  <PanelLeftClose className="w-4 h-4" />
                ) : (
                  <PanelLeftOpen className="w-4 h-4" />
                )}
              </button>
            )}

            <div className="inline-flex p-0.5 bg-slate-100 rounded-xl text-xs font-semibold border border-slate-200">
              <button
                type="button"
                onClick={() => setCopilotMode('chat')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg cursor-pointer ${
                  copilotMode === 'chat'
                    ? 'bg-white text-blue-700 shadow-2xs font-bold'
                    : 'text-slate-600'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('ui.campus_pages_AiCoPilotPage.study_co_pilot')}</span>
              </button>
              <button
                type="button"
                onClick={() => setCopilotMode('advisor')}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg cursor-pointer ${
                  copilotMode === 'advisor'
                    ? 'bg-white text-blue-700 shadow-2xs font-bold'
                    : 'text-slate-600'
                }`}
              >
                <span>{t('ui.campus_components_Advisor.tab_label')}</span>
              </button>
            </div>

            {copilotMode === 'chat' && (
              <select
                value={activeSession.courseCode}
                onChange={(e) => handleCourseChange(e.target.value)}
                className="h-8 px-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold text-slate-800"
              >
                {COURSES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code === 'GEN' ? c.name : `${c.code} — ${c.name}`}
                  </option>
                ))}
              </select>
            )}
          </div>

          {copilotMode === 'chat' && activeSession.messages.length > 0 && (
            <button
              type="button"
              onClick={handleExportMarkdown}
              className="h-8 px-3 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t('ui.campus_pages_AiCoPilotPage.export')}</span>
            </button>
          )}
        </header>

        {copilotMode === 'advisor' ? (
          <AcademicAdvisorPanel />
        ) : (
          <>
            {/* Messages Stream */}
            <div className="flex-1 overflow-y-auto px-4 py-6">
          <div className="max-w-3xl mx-auto space-y-5">
            {activeSession.messages.length === 0 ? (
              <div className="py-14 text-center space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-50 border border-blue-200 text-blue-600 flex items-center justify-center mx-auto">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">
                    {t('ui.campus_pages_AiCoPilotPage.what_are_you_working_on_today')}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    {t('ui.campus_pages_AiCoPilotPage.ask_anything_attach_photos_of_sl')}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
                    <button
                      type="button"
                      onClick={() => handleSend(t('nav.materials'))}
                      className="px-3 py-1.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-paper)] text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--accent-yellow)] transition-colors cursor-pointer"
                    >
                      {t('nav.materials')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSend(tSis('nav.attendance'))}
                      className="px-3 py-1.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-paper)] text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--accent-yellow)] transition-colors cursor-pointer"
                    >
                      {tSis('nav.attendance')}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSend(tSis('nav.requests'))}
                      className="px-3 py-1.5 rounded-xl bg-[var(--surface-card)] border border-[var(--border-paper)] text-xs font-bold text-[var(--ink-primary)] hover:bg-[var(--accent-yellow)] transition-colors cursor-pointer"
                    >
                      {tSis('nav.requests')}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              activeSession.messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-sm space-y-2.5 ${
                        isUser
                          ? 'bg-blue-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-800 shadow-2xs'
                      }`}
                    >
                      {/* Rich Media Attachments Display */}
                      {msg.attachments && msg.attachments.length > 0 && (
                        <div className="space-y-2">
                          {msg.attachments.map((att) => {
                            if (att.kind === 'image' && att.url) {
                              return (
                                <button
                                  key={att.id}
                                  type="button"
                                  onClick={() => setLightboxUrl(att.url!)}
                                  className="block overflow-hidden rounded-xl border border-white/20 cursor-pointer"
                                >
                                  <img
                                    src={att.url}
                                    alt={att.name}
                                    className="max-h-60 w-auto object-cover rounded-xl"
                                  />
                                </button>
                              );
                            }
                            if (att.kind === 'audio') {
                              return (
                                <div
                                  key={att.id}
                                  className={`p-2 rounded-xl flex items-center gap-2 text-xs ${
                                    isUser ? 'bg-blue-700/80 text-white' : 'bg-slate-100 text-slate-800'
                                  }`}
                                >
                                  <Volume2 className="w-4 h-4 shrink-0" />
                                  {att.url ? (
                                    <audio controls src={att.url} className="h-8 max-w-[240px]" />
                                  ) : (
                                    <span className="font-mono truncate">
                                      {att.name} ({att.size})
                                    </span>
                                  )}
                                </div>
                              );
                            }
                            return (
                              <div
                                key={att.id}
                                className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-mono ${
                                  isUser ? 'bg-blue-700/80 text-white' : 'bg-slate-100 text-slate-700'
                                }`}
                              >
                                <FileText className="w-3.5 h-3.5 shrink-0" />
                                <span className="truncate max-w-[200px]">{att.name}</span>
                                <span className="opacity-75">({att.size})</span>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {isUser ? (
                        <p className="whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
                          {msg.content}
                        </p>
                      ) : (
                        <div className="prose prose-sm max-w-none text-xs sm:text-sm">
                          <MarkdownRenderer content={msg.content} />
                        </div>
                      )}
                    </div>

                    <div className="flex items-center gap-2 mt-1 px-1 text-[11px] text-slate-400">
                      <span>{msg.timestamp}</span>
                      {!isUser && (
                        <>
                          <button
                            type="button"
                            onClick={() => handleCopy(msg.id, msg.content)}
                            className="hover:text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                          >
                            {copiedId === msg.id ? (
                              <Check className="w-3 h-3 text-emerald-600" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            <span>{copiedId === msg.id ? 'Copied' : 'Copy'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const lastUser = [...activeSession.messages]
                                .reverse()
                                .find((m) => m.role === 'user');
                              if (lastUser) handleSend(lastUser.content);
                            }}
                            className="hover:text-slate-700 inline-flex items-center gap-1 cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Retry</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                );
              })
            )}

            {isGenerating && (
              <div className="bg-white border border-slate-200 rounded-2xl px-4 py-3 text-xs text-slate-500 inline-flex items-center gap-2 shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-blue-600 animate-pulse" />
                <span>{t('ui.campus_pages_AiCoPilotPage.thinking')}</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Multimodal Composer */}
        <div className="p-3 sm:p-4 bg-white border-t border-slate-200 shrink-0">
          <div className="max-w-3xl mx-auto space-y-2">
            {/* Attachment Previews */}
            {attachments.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {attachments.map((att) => (
                  <div
                    key={att.id}
                    className="relative inline-flex items-center gap-2 p-1.5 pr-2.5 rounded-xl bg-slate-100 border border-slate-200 text-xs text-slate-800"
                  >
                    {att.kind === 'image' && att.url ? (
                      <img
                        src={att.url}
                        alt={att.name}
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                    ) : att.kind === 'audio' ? (
                      <Volume2 className="w-4 h-4 text-blue-600 ml-1 shrink-0" />
                    ) : (
                      <FileText className="w-4 h-4 text-blue-600 ml-1 shrink-0" />
                    )}

                    <div className="min-w-0 max-w-[180px]">
                      <p className="font-semibold truncate text-[11px]">{att.name}</p>
                      <p className="text-[10px] text-slate-500">{att.size}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        setAttachments((prev) => prev.filter((x) => x.id !== att.id))
                      }
                      aria-label="Remove attachment"
                      className="p-1 text-slate-400 hover:text-rose-600 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="flex items-end gap-1.5 bg-slate-50 border border-slate-200 focus-within:border-blue-500 focus-within:bg-white rounded-2xl p-2 transition-colors"
            >
              {/* Attach Files / Documents / Audio */}
              <label
                title={t('ui.campus_pages_AiCoPilotPage.attach_files_or_audio')}
                className="p-2 text-slate-400 hover:text-blue-600 rounded-xl hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <input
                  type="file"
                  multiple
                  accept="image/*,audio/*,.pdf,.doc,.docx,.pptx,.txt,.md,.csv,.xlsx"
                  onChange={(e) => {
                    addFiles(e.target.files);
                    e.target.value = '';
                  }}
                  className="sr-only"
                />
                <Paperclip className="w-4 h-4" />
              </label>

              {/* Quick Image Upload */}
              <label
                title={t('ui.campus_pages_AiCoPilotPage.attach_image')}
                className="p-2 text-slate-400 hover:text-blue-600 rounded-xl hover:bg-slate-100 cursor-pointer shrink-0"
              >
                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={(e) => {
                    addFiles(e.target.files);
                    e.target.value = '';
                  }}
                  className="sr-only"
                />
                <ImageIcon className="w-4 h-4" />
              </label>

              {/* Voice Note Recorder */}
              <button
                type="button"
                onClick={toggleVoiceRecording}
                title={isRecording ? 'Stop recording' : 'Record voice note'}
                className={`p-2 rounded-xl cursor-pointer shrink-0 transition-colors ${
                  isRecording
                    ? 'bg-rose-100 text-rose-600 animate-pulse'
                    : 'text-slate-400 hover:text-blue-600 hover:bg-slate-100'
                }`}
              >
                {isRecording ? <Square className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              <textarea
                rows={1}
                value={inputPrompt}
                onChange={(e) => setInputPrompt(e.target.value)}
                onPaste={handlePaste}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder={
                  isRecording
                    ? t('ui.campus_pages_AiCoPilotPage.recording_voice_note_click_stop_')
                    : t('ui.campus_pages_AiCoPilotPage.ask_anything_or_paste_attach_ima')
                }
                className="flex-1 bg-transparent text-xs sm:text-sm text-slate-900 placeholder:text-slate-400 py-2 px-1 focus:outline-none resize-none max-h-32"
              />

              <button
                type="submit"
                disabled={(!inputPrompt.trim() && attachments.length === 0) || isGenerating}
                className="h-9 px-3.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-40 text-white rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Send className="w-3.5 h-3.5 rtl:rotate-180" />
                <span className="hidden sm:inline">{t('ui.campus_pages_AiCoPilotPage.send')}</span>
              </button>
            </form>
          </div>
        </div>
          </>
        )}
      </div>

      {/* Image Lightbox */}
      {lightboxUrl && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xs"
          onClick={() => setLightboxUrl(null)}
        >
          <div className="relative max-w-2xl w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setLightboxUrl(null)}
              className="absolute -top-10 right-0 text-white hover:text-slate-200 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
            <img
              src={lightboxUrl}
              alt="Attachment preview"
              className="w-full max-h-[82vh] object-contain rounded-2xl bg-white"
            />
          </div>
        </div>
      )}
    </div>
  );
};
