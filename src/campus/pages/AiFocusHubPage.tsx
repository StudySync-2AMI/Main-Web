import React, { useState, useRef, useEffect } from 'react';
import { initialAiTutorChat } from '../data/campusExtendedData';
import { AiTutorMessage } from '../types/campusLife';
import { currentUser } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Code2, 
  BookOpen, 
  RotateCcw,
  CheckCircle2,
  HelpCircle,
  Play,
  Pause,
  Timer,
  Flame,
  Volume2,
  VolumeX,
  Target,
  Check,
  Zap,
  Layers,
  GraduationCap,
  ListTodo,
  Trash2,
  Plus,
  Clock,
  MessageSquare,
  Maximize2,
  Minimize2,
  Copy,
  Calendar,
  Award,
  ChevronRight,
  ExternalLink
} from 'lucide-react';

type AcademicEngine = 'tutor' | 'debugger' | 'tracer' | 'quizzer';
type AmbientSound = 'off' | 'rain' | 'library' | 'whitenoise';
type HistoryTab = 'chats' | 'sprints';

interface SavedChatSession {
  id: string;
  title: string;
  courseCode: string;
  preview: string;
  updatedAt: string;
  messages: AiTutorMessage[];
}

interface CompletedSprintLog {
  id: string;
  goal: string;
  courseCode: string;
  durationMinutes: number;
  completedAt: string;
  dateLabel: string;
}

export const AiFocusHubPage: React.FC = () => {
  const { t, language } = useTranslation();
  const isAr = language === 'ar';

  // Left Sidebar State
  const [historyTab, setHistoryTab] = useState<HistoryTab>('chats');
  const [searchHistory, setSearchHistory] = useState('');

  // Pre-populated saved chat consultations
  const [savedChats, setSavedChats] = useState<SavedChatSession[]>([
    {
      id: 'chat-1',
      title: 'LCS Recurrence & DP Table Trace',
      courseCode: 'CS301',
      preview: 'Dynamic Programming memoization vs tabulation breakdown for exams',
      updatedAt: '2 hours ago',
      messages: initialAiTutorChat,
    },
    {
      id: 'chat-2',
      title: 'xv6 swtch.S Assembly & Kernel Stack',
      courseCode: 'CS302',
      preview: 'Context switching callee-saved registers walkthrough in assembly',
      updatedAt: 'Yesterday',
      messages: [
        {
          id: 'sc1',
          sender: 'student',
          text: 'How does xv6 swtch.S swap the stack pointer during context switch?',
          timestamp: 'Yesterday 3:15 PM',
        },
        {
          id: 'sc2',
          sender: 'ai_tutor',
          text: 'In xv6, `swtch.S` pushes `%ebp, %ebx, %esi, %edi` to the old process stack, copies `%esp` into the old context pointer, then loads `%esp` from the new context pointer and executes `ret`!',
          timestamp: 'Yesterday 3:16 PM',
        },
      ],
    },
    {
      id: 'chat-3',
      title: 'Backprop & CNN Loss Function on MNIST',
      courseCode: 'AI304',
      preview: 'Gradient calculation on convolutional kernel filters',
      updatedAt: 'Nov 17',
      messages: [
        {
          id: 'sc3',
          sender: 'student',
          text: 'Why do we use Cross-Entropy Loss instead of MSE for multi-class classification?',
          timestamp: 'Nov 17 11:20 AM',
        },
        {
          id: 'sc4',
          sender: 'ai_tutor',
          text: 'Cross-Entropy penalizes confident incorrect predictions exponentially and avoids gradient vanishing caused by sigmoid/softmax saturation!',
          timestamp: 'Nov 17 11:21 AM',
        },
      ],
    },
  ]);

  const [activeChatId, setActiveChatId] = useState<string>('chat-1');

  // Pre-populated Sprint History Logs
  const [sprintLogs, setSprintLogs] = useState<CompletedSprintLog[]>([
    {
      id: 'sp-1',
      goal: 'Implement Dijkstra in C++ with Min-Heap',
      courseCode: 'CS301',
      durationMinutes: 25,
      completedAt: 'Today at 11:30 AM',
      dateLabel: 'Today',
    },
    {
      id: 'sp-2',
      goal: 'Trace xv6 swtch.S kernel stack traps',
      courseCode: 'CS302',
      durationMinutes: 50,
      completedAt: 'Yesterday at 04:15 PM',
      dateLabel: 'Yesterday',
    },
    {
      id: 'sp-3',
      goal: 'PyTorch CNN Forward Pass & Pooling Layers',
      courseCode: 'AI304',
      durationMinutes: 25,
      completedAt: 'Nov 17 at 02:00 PM',
      dateLabel: 'Nov 17',
    },
    {
      id: 'sp-4',
      goal: 'PostgreSQL B-Tree Indexes & Sharding Queries',
      courseCode: 'IS305',
      durationMinutes: 25,
      completedAt: 'Nov 15 at 06:45 PM',
      dateLabel: 'Nov 15',
    },
  ]);

  // Focus Sprint Engine States
  const [timerSeconds, setTimerSeconds] = useState(25 * 60);
  const [initialSeconds, setInitialSeconds] = useState(25 * 60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [sprintGoal, setSprintGoal] = useState('Implement Dijkstra & DP Knapsack Space Optimization');
  const [isZenMode, setIsZenMode] = useState(false);
  const [ambientSound, setAmbientSound] = useState<AmbientSound>('rain');
  const [isBreakTime, setIsBreakTime] = useState(false);

  // Active Co-Pilot States
  const [academicMode, setAcademicMode] = useState<AcademicEngine>('tutor');
  const [selectedCourse, setSelectedCourse] = useState('CS301');
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [copiedSnippetId, setCopiedSnippetId] = useState<string | null>(null);
  const chatScrollRef = useRef<HTMLDivElement>(null);

  // Active conversation messages
  const activeChat = savedChats.find((c) => c.id === activeChatId) || savedChats[0];
  const messages = activeChat.messages;

  // Timer Tick
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((prev) => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      if (!isBreakTime) {
        // Log completed sprint
        const newLog: CompletedSprintLog = {
          id: 'sp-' + Date.now(),
          goal: sprintGoal,
          courseCode: selectedCourse,
          durationMinutes: Math.round(initialSeconds / 60),
          completedAt: 'Just now',
          dateLabel: 'Today',
        };
        setSprintLogs((prev) => [newLog, ...prev]);

        setIsBreakTime(true);
        setTimerSeconds(5 * 60);
        setInitialSeconds(5 * 60);

        // Inject automated cheer prompt into active chat
        const cheerMsg: AiTutorMessage = {
          id: 'cheer-' + Date.now(),
          sender: 'ai_tutor',
          text: isAr
            ? `🎉 عمل بطولي يا كريم! أنهيت سبرنت تركيز (${Math.round(initialSeconds / 60)} دقيقة) لهدف: "${sprintGoal}".\n\nخذ استراحة قصيرة ☕. هل تود أن أختبرك بـ 3 أسئلة سريعة من نمط الامتحانات لتثبيت ما درسته؟`
            : `🎉 Outstanding sprint, Kareem! You completed a ${Math.round(initialSeconds / 60)}-minute focus session on: "${sprintGoal}".\n\nTake a 5-minute breather ☕. Would you like a 2-minute high-yield practice quiz on what you just studied?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setSavedChats((prev) =>
          prev.map((c) => (c.id === activeChat.id ? { ...c, messages: [...c.messages, cheerMsg] } : c))
        );
      } else {
        setIsBreakTime(false);
        setTimerSeconds(25 * 60);
        setInitialSeconds(25 * 60);
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds, isBreakTime, sprintGoal, selectedCourse, initialSeconds, activeChat.id, isAr]);

  useEffect(() => {
    chatScrollRef.current?.scrollTo({ top: chatScrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const toggleTimer = () => setIsTimerRunning(!isTimerRunning);
  const resetTimer = (mins: number) => {
    setIsTimerRunning(false);
    setTimerSeconds(mins * 60);
    setInitialSeconds(mins * 60);
  };

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progressPercent = Math.round(((initialSeconds - timerSeconds) / initialSeconds) * 100);

  // New Consultation Chat
  const handleCreateNewChat = () => {
    const newChat: SavedChatSession = {
      id: 'chat-' + Date.now(),
      title: isAr ? `جلسة مراجعة ${selectedCourse}` : `${selectedCourse} Consultation`,
      courseCode: selectedCourse,
      preview: 'New curriculum-aware study thread',
      updatedAt: 'Just now',
      messages: [
        {
          id: 'welcome-' + Date.now(),
          sender: 'ai_tutor',
          text: isAr
            ? `مرحباً بك يا كريم في جلسة دراسية جديدة لمقرر **${selectedCourse}**! أنا جاهز لمساعدتك في شرح النظريات، تتبع الخوارزميات، تشخيص الأخطاء البرمجية، أو اختبارك بأسئلة الامتحانات.`
            : `Welcome Kareem to your new study session for **${selectedCourse}**! I'm equipped with your syllabus, slide notes, and exam patterns. What concept or problem shall we conquer?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ],
    };

    setSavedChats([newChat, ...savedChats]);
    setActiveChatId(newChat.id);
  };

  const handleDeleteChat = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (savedChats.length <= 1) return;
    const remaining = savedChats.filter((c) => c.id !== id);
    setSavedChats(remaining);
    if (activeChatId === id) {
      setActiveChatId(remaining[0].id);
    }
  };

  // AI Response Generator
  const handleSendAi = (customText?: string) => {
    const text = (customText || inputText).trim();
    if (!text) return;

    const userMsg: AiTutorMessage = {
      id: 'usr-' + Date.now(),
      sender: 'student',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setSavedChats((prev) =>
      prev.map((c) =>
        c.id === activeChat.id
          ? {
              ...c,
              title: c.messages.length <= 1 ? text.slice(0, 35) + '...' : c.title,
              preview: text.slice(0, 60),
              updatedAt: 'Just now',
              messages: [...c.messages, userMsg],
            }
          : c
      )
    );

    if (!customText) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();

      if (academicMode === 'debugger' || lower.includes('error') || lower.includes('segfault') || lower.includes('trap')) {
        reply = isAr
          ? `🔍 **طبيب الأخطاء البرمجية (Compiler & Memory Diagnostic):**
السبب الجذري للمشكلة هو محاولة القراءة من مؤشر غير مهيأ (\`nullptr dereference\`) داخل دالة الـ Linked List قبل فحص الشرط الحدي (Guard Clause).

**الكود المصحح:**
\`\`\`cpp
// التحقق الوقائي لمنع حدوث Segmentation Fault
if (head == nullptr) {
    return 0; // Base case safe return
}

// تخصيص وتحرير الذاكرة بأمان
Node* temp = head;
head = head->next;
delete temp;
temp = nullptr; // حماية ضد Dangling Pointer
\`\`\`
💡 **تنبيه خاص بالامتحانات:** في لابات الدكتور أحمد، يتم خصم درجات على أي مؤشر يتم حذفه بـ \`delete\` دون مساواته بـ \`nullptr\`!`
          : `🔍 **Compiler & Memory Diagnostic:**
The root cause is a Segmentation Fault triggered by dereferencing a dangling or null pointer before the guard clause check.

**Corrected Implementation:**
\`\`\`cpp
// Guard clause against null pointer dereference
if (head == nullptr) {
    return 0;
}

// Safe deletion preventing dangling references
Node* temp = head;
head = head->next;
delete temp;
temp = nullptr; // Nullify to prevent Use-After-Free
\`\`\`
💡 **Exam Invariant:** Always clear pointers to \`nullptr\` after calling \`delete\`!`;
      } else if (academicMode === 'quizzer' || lower.includes('quiz') || lower.includes('اختبار') || lower.includes('سؤال')) {
        reply = isAr
          ? `📝 **سؤال تدريبي من نمط امتحانات مقرر ${selectedCourse}:**

**السؤال:**
في مسألة حقيبة الظهر (0/1 Knapsack) ذات السعة $W$ وعدد العناصر $N$:
لماذا يجب علينا التكرار في المصفوفة الأحادية (1D Space Optimization) من السعة $W$ تنازلياً إلى $weight[i]$ وليس تصاعدياً؟

1. لتجنب استخدام عناصر متكررة من نفس النوع (Unbounded Knapsack)
2. لتسريع عملية الـ Cache Memory
3. لأن لغة C++ تمنع التكرار التصاعدي في المصفوفات الديناميكية

*(اكتب رقم إجابتك أو تحليلك وسأقوم بالتصحيح الفوري مع شرح السبب!)*`
          : `📝 **Practice Quiz Question for ${selectedCourse}:**

**Question:**
In the 1D Array space-optimized 0/1 Knapsack algorithm, why must capacity $j$ iterate **backwards** from $W$ down to $weight[i]$ instead of forward?

1. To avoid overwriting values from previous items, which would simulate an Unbounded Knapsack (reusing an item multiple times).
2. Because C++ vector iterators run faster in reverse order.
3. To prevent compiler recursion overflow.

*(Type your answer choice and I will provide instant score grading!)*`;
      } else if (academicMode === 'tracer' || lower.includes('trace') || lower.includes('مصفوفة')) {
        reply = isAr
          ? `🧮 **تتبع مصفوفة البرمجة الديناميكية (DP Table Trace):**
لحساب أطول سلسلة جزئية مشتركة (LCS) بين السلسلتين \`S1 = "ABC"\` و \`S2 = "AC"\`:

| i \\ j | '' (0) | 'A' (1) | 'C' (2) |
|:---:|:---:|:---:|:---:|
| **'' (0)** | 0 | 0 | 0 |
| **'A' (1)** | 0 | **1** *(Match)* | 1 |
| **'B' (2)** | 0 | 1 | 1 |
| **'C' (3)** | 0 | 1 | **2** *(Match)* |

النتيجة النهائية: طول الـ LCS = **2** ("AC"). التعقيد المكاني مضغوط إلى $O(\\min(N, M))$.`
          : `🧮 **Step-by-Step DP Table Trace (LCS):**
Tracking \`S1 = "ABC"\` against \`S2 = "AC"\`:

| i \\ j | '' (0) | 'A' (1) | 'C' (2) |
|:---:|:---:|:---:|:---:|
| **'' (0)** | 0 | 0 | 0 |
| **'A' (1)** | 0 | **1** *(Match)* | 1 |
| **'B' (2)** | 0 | 1 | 1 |
| **'C' (3)** | 0 | 1 | **2** *(Match)* |

Optimal Substructure: Longest Common Subsequence length = **2** (\`"AC"\`).`;
      } else {
        reply = isAr
          ? `بناءً على منهج مقرر **${selectedCourse}**:
البرمجة الديناميكية تعتمد على ركنين رياضيين:
1. **Optimal Substructure:** الحل الأمثل للمسألة الكبيرة مبني من الحلول المثلى لمسائلها الفرعية.
2. **Overlapping Subproblems:** المسائل الفرعية تتكرر أكثر من مرة، لذا نقوم بتخزينها (Memoization أو Tabulation) لتخفيض التعقيد من أسي $O(2^n)$ إلى متعدد الحدود $O(n \\times W)$.`
          : `According to your official **${selectedCourse}** syllabus:
Dynamic Programming enforces two core criteria:
1. **Optimal Substructure:** The global optimum is recursively constructed from sub-optima.
2. **Overlapping Subproblems:** Identical subproblems recur in the execution graph; caching them prevents exponential re-computation.`;
      }

      const aiMsg: AiTutorMessage = {
        id: 'ai-' + Date.now(),
        sender: 'ai_tutor',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setSavedChats((prev) =>
        prev.map((c) => (c.id === activeChat.id ? { ...c, messages: [...c.messages, aiMsg] } : c))
      );
      setIsTyping(false);
    }, 750);
  };

  const filteredChats = savedChats.filter(
    (c) =>
      c.title.toLowerCase().includes(searchHistory.toLowerCase()) ||
      c.courseCode.toLowerCase().includes(searchHistory.toLowerCase()) ||
      c.preview.toLowerCase().includes(searchHistory.toLowerCase())
  );

  return (
    <div className="flex-1 flex overflow-hidden bg-slate-50 relative">
      {/* 1. LEFT NAVIGATION PANEL: Chat History & Past Sprints Log */}
      <div className="w-80 bg-slate-900 border-r rtl:border-r-0 rtl:border-l border-slate-800 flex flex-col h-full shrink-0 text-slate-200 select-none">
        {/* Top Action: New Consultation */}
        <div className="p-3 border-b border-slate-800 space-y-2.5">
          <button
            type="button"
            onClick={handleCreateNewChat}
            className="w-full py-2.5 px-3 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-md transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>{isAr ? 'جلسة استشارة جديدة' : 'New Study Session'}</span>
          </button>

          {/* Segmented Switcher: Saved Chats vs Sprint History */}
          <div className="grid grid-cols-2 p-1 bg-slate-950 rounded-xl gap-1 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setHistoryTab('chats')}
              className={`py-1.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                historyTab === 'chats'
                  ? 'bg-slate-800 text-teal-300 shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5" />
              <span>{isAr ? 'المحادثات' : 'Chats'}</span>
              <span className="text-[10px] bg-slate-900 px-1.5 py-0.2 rounded-full font-mono text-slate-400">
                {savedChats.length}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setHistoryTab('sprints')}
              className={`py-1.5 rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                historyTab === 'sprints'
                  ? 'bg-slate-800 text-teal-300 shadow-xs'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Timer className="w-3.5 h-3.5" />
              <span>{isAr ? 'سجل السبرنت' : 'Sprints'}</span>
              <span className="text-[10px] bg-slate-900 px-1.5 py-0.2 rounded-full font-mono text-slate-400">
                {sprintLogs.length}
              </span>
            </button>
          </div>
        </div>

        {/* Tab 1: Saved Chat Sessions */}
        {historyTab === 'chats' ? (
          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {isAr ? 'جلسات المذاكرة السابقة' : 'Saved Study Consultations'}
            </div>

            {filteredChats.map((chat) => {
              const isActive = chat.id === activeChatId;

              return (
                <div
                  key={chat.id}
                  onClick={() => setActiveChatId(chat.id)}
                  className={`group p-2.5 rounded-xl cursor-pointer transition-all flex items-start justify-between gap-2 border ${
                    isActive
                      ? 'bg-teal-600/30 border-teal-500/40 text-white'
                      : 'border-transparent text-slate-300 hover:bg-slate-800/80 hover:text-white'
                  }`}
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] bg-slate-800 text-teal-400 font-mono font-bold px-1.5 py-0.2 rounded">
                        {chat.courseCode}
                      </span>
                      <h4 className="font-bold text-xs truncate">{chat.title}</h4>
                    </div>
                    <p className="text-[11px] text-slate-400 truncate leading-snug">
                      {chat.preview}
                    </p>
                    <span className="text-[9px] text-slate-500 font-mono block">
                      {chat.updatedAt}
                    </span>
                  </div>

                  {savedChats.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => handleDeleteChat(e, chat.id)}
                      className="opacity-0 group-hover:opacity-100 p-1 text-slate-500 hover:text-rose-400 rounded transition-all cursor-pointer"
                      title={isAr ? 'حذف الجلسة' : 'Delete chat'}
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Tab 2: Past Sprints History Log */
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {isAr ? 'سجل سبرنتات التركيز المكتملة' : 'Completed Sprints Log'}
            </div>

            {sprintLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 bg-slate-950/70 rounded-xl border border-slate-800 text-xs space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[9px] font-mono font-bold bg-teal-950 text-teal-400 border border-teal-800 px-1.5 py-0.2 rounded">
                    {log.courseCode}
                  </span>
                  <span className="text-[10px] text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    <span>{log.durationMinutes}m Done</span>
                  </span>
                </div>
                <p className="font-bold text-slate-200 text-xs line-clamp-2 leading-snug">
                  {log.goal}
                </p>
                <span className="text-[10px] text-slate-500 font-mono block">
                  {log.completedAt}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Bottom Study Stats Card */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/50">
          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold">
              <span className="text-slate-400 flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>{isAr ? 'سلسلة التركيز اليومي' : 'Daily Sprint Streak'}</span>
              </span>
              <span className="text-amber-400 font-mono font-black">5 Days 🔥</span>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
              <span>{isAr ? 'إجمالي وقت التركيز:' : 'Total Deep Study:'}</span>
              <span className="text-slate-200 font-bold font-mono">3h 45m</span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. CENTER WORKSPACE: Top Sprint Ribbon + Academic Co-Pilot */}
      <div className="flex-1 flex flex-col h-full overflow-hidden bg-slate-50">
        {/* Sleek Top Focus Sprint Ribbon */}
        <div className="bg-white border-b border-slate-200 px-4 md:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 shrink-0 shadow-2xs">
          <div className="flex items-center gap-3 min-w-0 flex-1">
            <div className="flex items-center gap-2 shrink-0">
              <div
                className={`w-3 h-3 rounded-full ${
                  isTimerRunning ? 'bg-emerald-500 animate-ping' : 'bg-slate-400'
                }`}
              />
              <span className="font-mono font-black text-2xl md:text-3xl text-slate-900 tracking-tight">
                {formatTimer(timerSeconds)}
              </span>
            </div>

            <div className="h-6 w-px bg-slate-200 shrink-0" />

            <div className="min-w-0 flex-1 truncate">
              <div className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                <Target className="w-3 h-3 text-teal-600 shrink-0" />
                <span>{isBreakTime ? (isAr ? 'استراحة سريعة' : 'Breather') : (isAr ? 'هدف السبرنت:' : 'Sprint Goal:')}</span>
              </div>
              <input
                type="text"
                value={sprintGoal}
                onChange={(e) => setSprintGoal(e.target.value)}
                className="font-bold text-xs text-slate-800 bg-transparent focus:bg-slate-100 px-1 py-0.5 rounded focus:outline-none w-full truncate"
              />
            </div>
          </div>

          {/* Timer Action Controls */}
          <div className="flex items-center gap-2 shrink-0 text-xs font-bold">
            <button
              type="button"
              onClick={toggleTimer}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl font-bold text-white shadow-xs transition-all cursor-pointer ${
                isTimerRunning
                  ? 'bg-amber-600 hover:bg-amber-700'
                  : 'bg-teal-600 hover:bg-teal-700'
              }`}
            >
              {isTimerRunning ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
              <span>{isTimerRunning ? (isAr ? 'إيقاف' : 'Pause') : (isAr ? 'ابدأ' : 'Start')}</span>
            </button>

            <button
              type="button"
              onClick={() => resetTimer(25)}
              aria-label={isAr ? 'إعادة ضبط 25 دقيقة' : 'Reset timer'}
              className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-xl transition-colors cursor-pointer"
              title="Reset 25m"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>

            {/* Ambient Sound Selector */}
            <div className="flex items-center bg-slate-100 rounded-xl p-1 gap-1">
              {[
                { id: 'rain', label: '🌧️', title: 'Rain' },
                { id: 'library', label: '📚', title: 'Library' },
                { id: 'whitenoise', label: '📻', title: 'White Noise' },
                { id: 'off', label: '🔇', title: 'Mute' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setAmbientSound(s.id as any)}
                  className={`px-2 py-1 rounded-lg text-xs transition-all cursor-pointer ${
                    ambientSound === s.id ? 'bg-white shadow-xs' : 'opacity-60 hover:opacity-100'
                  }`}
                  title={s.title}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Co-Pilot Top Engine Bar */}
        <div className="px-6 py-2.5 bg-white border-b border-slate-200 flex flex-wrap items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-slate-500">
              {isAr ? 'المقرر الأكاديمي:' : 'Subject:'}
            </span>
            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              className="text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 rounded-xl px-3 py-1.5 focus:outline-none focus:border-teal-500 cursor-pointer"
            >
              <option value="CS301">CS301 - Advanced Algorithms</option>
              <option value="CS302">CS302 - Operating Systems</option>
              <option value="AI304">AI304 - Deep Learning</option>
              <option value="IS305">IS305 - Cloud Databases</option>
              <option value="SE303">SE303 - Software Architecture</option>
            </select>
          </div>

          {/* 4 Specialized Academic Engine Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {[
              { id: 'tutor', label: 'Concepts & Theory 💡' },
              { id: 'debugger', label: 'Code & Bug Doctor 🐞' },
              { id: 'tracer', label: 'Matrix & DP Tracer 🧮' },
              { id: 'quizzer', label: 'Exam Quizzer 📝' },
            ].map((engine) => (
              <button
                key={engine.id}
                onClick={() => setAcademicMode(engine.id as any)}
                className={`px-3 py-1 rounded-xl text-xs font-bold transition-all shrink-0 cursor-pointer ${
                  academicMode === engine.id
                    ? 'bg-teal-600 text-white shadow-xs'
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                }`}
              >
                {engine.label}
              </button>
            ))}
          </div>
        </div>

        {/* Main Conversation Stream */}
        <div ref={chatScrollRef} className="flex-1 overflow-y-auto p-4 md:p-6 space-y-4">
          {messages.map((msg) => {
            const isMe = msg.sender === 'student';

            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isMe ? 'flex-row-reverse' : ''}`}
              >
                {!isMe ? (
                  <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs font-bold">
                    <Bot className="w-4 h-4" />
                  </div>
                ) : (
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.name}
                    className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200 shrink-0"
                  />
                )}

                <div
                  className={`max-w-2xl p-4 rounded-2xl text-xs leading-relaxed shadow-xs ${
                    isMe
                      ? 'bg-teal-600 text-white rounded-tr-xs'
                      : 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs space-y-2'
                  }`}
                >
                  <p className="whitespace-pre-wrap font-medium">{msg.text}</p>
                  <span
                    className={`block text-[10px] text-right font-mono ${
                      isMe ? 'text-teal-200' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-slate-400 p-2">
              <Bot className="w-4 h-4 text-teal-600 animate-bounce" />
              <span>{isAr ? 'المرشد الأكاديمي يقوم بصياغة الحل المنهجي...' : 'Academic Co-Pilot is analyzing your problem...'}</span>
            </div>
          )}
        </div>

        {/* Quick Curriculum Prompt Pills */}
        <div className="px-6 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {[
            isAr ? 'اشرح لي جدول الـ DP لمسألة LCS' : 'Trace LCS DP Matrix recurrence',
            isAr ? 'أعطني 3 أسئلة متوقعة للميدتيرم' : 'Generate 3 high-yield midterm questions',
            isAr ? 'كيف يتم تبديل السياق في xv6؟' : 'Explain xv6 swtch.S context switch',
            isAr ? 'لخص أهم قوانين المحاضرة السابعة' : 'Summarize Lecture 7 key formulas',
          ].map((prompt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleSendAi(prompt)}
              className="text-[11px] font-semibold text-slate-600 hover:text-teal-700 bg-slate-100 hover:bg-teal-50 px-3 py-1 rounded-full border border-slate-200 whitespace-nowrap transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Bottom Input Box */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSendAi();
          }}
          className="p-4 bg-white border-t border-slate-200"
        >
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-2xl p-2 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={
                academicMode === 'debugger'
                  ? (isAr ? 'الصق كود الـ Segfault أو الخطأ البرمجي هنا...' : 'Paste compiler error, traceback, or code bug here...')
                  : academicMode === 'quizzer'
                  ? (isAr ? 'اطلب سؤالاً أو اكتب إجابتك للتقييم الفوري...' : 'Ask for an exam question or type your answer...')
                  : (isAr ? `اسأل المرشد الأكاديمي عن أي مفهوم في مقرر ${selectedCourse}...` : `Ask Academic Co-Pilot anything about ${selectedCourse}...`)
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
