import React, { useState, useRef, useEffect } from 'react';
import { currentUser } from '../data/mockData';
import { useTranslation } from '../context/LanguageContext';
import { MarkdownRenderer } from '../components/common/MarkdownRenderer';
import { 
  Bot, 
  Send, 
  Sparkles, 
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
  Key,
  Square,
  Pencil,
  PanelLeftClose,
  PanelLeftOpen,
  Settings2
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  attachment?: { name: string; content: string };
}

interface ChatSession {
  id: string;
  title: string;
  courseCode: string;
  updatedAt: string;
  messages: ChatMessage[];
}

type CoPilotMode = 'general' | 'debugger' | 'tracer' | 'quizzer';

const STORAGE_KEY = 'studysync_copilot_sessions_v1';
const API_KEY_STORAGE = 'studysync_gemini_api_key';
const MODEL_STORAGE = 'studysync_gemini_model';

const DEFAULT_SESSIONS: ChatSession[] = [
  {
    id: 'session-1',
    title: 'LCS Recurrence & Space Optimization',
    courseCode: 'CS301',
    updatedAt: 'Today',
    messages: [
      {
        id: 'msg-1',
        role: 'user',
        content: 'Can you derive the mathematical recurrence for Longest Common Subsequence (LCS) and show the $O(\\min(m,n))$ space optimization?',
        timestamp: '10:15 AM',
      },
      {
        id: 'msg-2',
        role: 'assistant',
        content: `### Longest Common Subsequence (LCS) Formulation

Given two sequences $X = \\langle x_1, x_2, \\dots, x_m \\rangle$ and $Y = \\langle y_1, y_2, \\dots, y_n \\rangle$, let $c[i, j]$ denote the length of an LCS of prefixes $X_i$ and $Y_j$.

#### 1. Optimal Substructure Recurrence
$$
c[i, j] = \\begin{cases} 
0 & \\text{if } i = 0 \\text{ or } j = 0 \\\\
c[i-1, j-1] + 1 & \\text{if } i, j > 0 \\text{ and } x_i = y_j \\\\
\\max(c[i, j-1], c[i-1, j]) & \\text{if } i, j > 0 \\text{ and } x_i \\neq y_j 
\\end{cases}
$$

#### 2. Space Optimization to $O(\\min(m, n))$
Since computing row $c[i, \\cdot]$ only depends on $c[i-1, \\cdot]$, we only keep two 1D rows:

\`\`\`cpp
int lcsOptimized(const string& s1, const string& s2) {
    int m = s1.size(), n = s2.size();
    if (m < n) return lcsOptimized(s2, s1); // Keep n smaller
    
    vector<int> prev(n + 1, 0), curr(n + 1, 0);
    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1[i - 1] == s2[j - 1])
                curr[j] = prev[j - 1] + 1;
            else
                curr[j] = max(curr[j - 1], prev[j]);
        }
        swap(prev, curr);
    }
    return prev[n];
}
\`\`\`

| Metric | Standard 2D DP | Space-Optimized DP |
| :--- | :---: | :---: |
| **Time Complexity** | $O(m \\cdot n)$ | $O(m \\cdot n)$ |
| **Space Complexity** | $O(m \\cdot n)$ | $O(\\min(m, n))$ |
| **Reconstructs String?** | Yes | Length only |

> **Exam Tip:** If the problem asks for the actual subsequence string (not just its length), keep the $O(m \\cdot n)$ table or use Hirschberg's divide-and-conquer algorithm.`,
        timestamp: '10:16 AM',
      },
    ],
  },
  {
    id: 'session-2',
    title: 'xv6 swtch.S Assembly & Context Swap',
    courseCode: 'CS302',
    updatedAt: 'Yesterday',
    messages: [
      {
        id: 'msg-3',
        role: 'user',
        content: 'How does xv6 switch processes in `swtch.S`?',
        timestamp: 'Yesterday',
      },
      {
        id: 'msg-4',
        role: 'assistant',
        content: `### Process Context Switching in xv6 (\`swtch.S\`)

\`swtch(struct context **old, struct context *new)\` saves the current kernel thread's callee-saved registers onto its kernel stack, swaps \`%esp\`, and returns into the new context:

\`\`\`assembly
.globl swtch
swtch:
  movl 4(%esp), %eax      # old context**
  movl 8(%esp), %edx      # new context*

  pushl %ebp
  pushl %ebx
  pushl %esi
  pushl %edi

  movl %esp, (%eax)       # *old = %esp
  movl %edx, %esp         # %esp = new

  popl %edi
  popl %esi
  popl %ebx
  popl %ebp
  ret
\`\`\`

When \`ret\` executes, the CPU pops the saved \`%eip\` from the **new** kernel stack and resumes the target thread.`,
        timestamp: 'Yesterday',
      },
    ],
  },
];

const COURSES = [
  { code: 'CS301', name: 'Advanced Algorithms' },
  { code: 'CS302', name: 'Operating Systems' },
  { code: 'AI304', name: 'Deep Learning & Neural Nets' },
  { code: 'IS305', name: 'Cloud Database Systems' },
  { code: 'SE303', name: 'Software Architecture' },
  { code: 'GEN', name: 'General Academic Study' },
];

export const AiCoPilotPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [sessions, setSessions] = useState<ChatSession[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_SESSIONS;
  });

  const [activeSessionId, setActiveSessionId] = useState<string>(sessions[0].id);
  const [selectedCourse, setSelectedCourse] = useState<string>(sessions[0].courseCode || 'CS301');
  const [copilotMode, setCopilotMode] = useState<CoPilotMode>('general');
  const [searchHistory, setSearchHistory] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );

  const [inputPrompt, setInputPrompt] = useState('');
  const [attachedFile, setAttachedFile] = useState<{ name: string; content: string } | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);

  // Live Gemini API Settings
  const [apiKey, setApiKey] = useState<string>(() => localStorage.getItem(API_KEY_STORAGE) || '');
  const [modelName, setModelName] = useState<string>(() => localStorage.getItem(MODEL_STORAGE) || 'gemini-2.5-flash');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const demoTimerRef = useRef<number | null>(null);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || sessions[0];

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch {
      // ignore quota errors
    }
  }, [sessions]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeSession.messages.length, isGenerating]);

  const handleTextareaInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInputPrompt(e.target.value);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = typeof reader.result === 'string' ? reader.result : '';
      setAttachedFile({
        name: file.name,
        content: text.slice(0, 12000), // cap size for prompt context
      });
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = tempKey.trim();
    setApiKey(cleaned);
    localStorage.setItem(API_KEY_STORAGE, cleaned);
    localStorage.setItem(MODEL_STORAGE, modelName);
    setIsSettingsOpen(false);
  };

  const handleCreateNewChat = () => {
    const newSession: ChatSession = {
      id: 'session-' + Date.now(),
      title: isAr ? `محادثة ${selectedCourse}` : `New ${selectedCourse} Chat`,
      courseCode: selectedCourse,
      updatedAt: 'Just now',
      messages: [],
    };
    setSessions((prev) => [newSession, ...prev]);
    setActiveSessionId(newSession.id);
    setTimeout(() => textareaRef.current?.focus(), 50);
  };

  const handleDeleteSession = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const remaining = sessions.filter((s) => s.id !== id);
    if (remaining.length === 0) {
      const fresh: ChatSession = {
        id: 'session-' + Date.now(),
        title: `New ${selectedCourse} Chat`,
        courseCode: selectedCourse,
        updatedAt: 'Just now',
        messages: [],
      };
      setSessions([fresh]);
      setActiveSessionId(fresh.id);
      return;
    }
    setSessions(remaining);
    if (activeSessionId === id) {
      setActiveSessionId(remaining[0].id);
    }
  };

  const handleExportMarkdown = () => {
    const md = activeSession.messages
      .map((m) => `## ${m.role === 'user' ? 'Student' : 'StudySync Co-Pilot'} (${m.timestamp})\n\n${m.content}\n`)
      .join('\n---\n\n');
    const blob = new Blob([`# ${activeSession.title} (${activeSession.courseCode})\n\n${md}`], {
      type: 'text/markdown;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeSession.courseCode}_${activeSession.title.replace(/[^a-z0-9]+/gi, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStopGenerating = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    if (demoTimerRef.current) {
      window.clearTimeout(demoTimerRef.current);
      demoTimerRef.current = null;
    }
    setIsGenerating(false);
  };

  const buildSystemInstruction = () => {
    const courseObj = COURSES.find((c) => c.code === selectedCourse);
    const modeDescriptions: Record<CoPilotMode, string> = {
      general: 'Provide clear, rigorous university-level academic explanations.',
      debugger: 'Act as a compiler & systems bug doctor. Diagnose root causes, memory/pointer issues, and provide fixed code.',
      tracer: 'Provide step-by-step algorithm execution traces, Markdown tables, and complexity proofs.',
      quizzer: 'Generate challenging university midterm/final style practice questions with hidden/detailed solutions.',
    };
    return `You are StudySync Academic Co-Pilot for an Egyptian computer science & AI university student.
Current Course: ${selectedCourse} (${courseObj?.name || ''}).
Mode: ${modeDescriptions[copilotMode]}
Formatting rules:
- Always format responses in clean GitHub-Flavored Markdown (headings, tables, fenced code blocks with language tags).
- Always format ALL mathematical formulas, recurrences, complexity bounds ($O(n \\log n)$), and equations in LaTeX using $...$ for inline math and $$...$$ for display math.
- Respond in the same language the student uses (Arabic or English).`;
  };

  const generateFallbackResponse = (prompt: string, file?: { name: string; content: string } | null): string => {
    const lower = prompt.toLowerCase();

    if (file) {
      return `### 📄 File Analysis: \`${file.name}\`

I reviewed **\`${file.name}\`** (${file.content.split('\n').length} lines) in the context of **${selectedCourse}**.

#### Observations & Complexity Check
- Check boundary conditions (\`null\` / empty input) before indexing or dereferencing.
- If this involves nested loops or recursion, verify whether memoization can reduce worst-case time from $O(2^n)$ to $O(n^2)$.

\`\`\`
// Attached snippet preview (${file.name}):
${file.content.split('\n').slice(0, 8).join('\n')}
\`\`\`

> **Tip:** Add a Gemini API key via the **Settings (Key icon)** in the top bar for live, line-by-line AI code review of your uploaded files.`;
    }

    if (copilotMode === 'debugger' || lower.includes('segfault') || lower.includes('error') || lower.includes('bug')) {
      return `### 🐞 Compiler & Memory Diagnostic (${selectedCourse})

**Root Cause:**
A segmentation fault (\`SIGSEGV\`) or undefined behavior typically occurs when dereferencing \`nullptr\` or accessing an out-of-bounds index $i \\ge n$.

\`\`\`cpp
// ❌ Unsafe: crashes when head == nullptr
Node* curr = head;
while (curr->next != nullptr) { curr = curr->next; }

// ✅ Safe: O(1) guard clause
if (head == nullptr) return;
Node* curr = head;
while (curr->next != nullptr) {
    curr = curr->next;
}
\`\`\`

- **Invariant:** Always validate \`ptr != nullptr\` before \`ptr->member\`.`;
    }

    if (copilotMode === 'quizzer' || lower.includes('quiz') || lower.includes('exam') || lower.includes('امتحان')) {
      return `### 📝 Practice Midterm Question — ${selectedCourse}

**Question:**
Consider Bellman-Ford on a weighted directed graph $G = (V, E)$. How many edge-relaxation passes are required to find shortest paths, and how is a negative cycle detected?

| Algorithm | Time Complexity | Negative Weights | Negative Cycle Detection |
| :--- | :---: | :---: | :---: |
| **Dijkstra (Min-Heap)** | $O((V + E) \\log V)$ | ❌ No | ❌ No |
| **Bellman-Ford** | $O(|V| \\cdot |E|)$ | ✅ Yes | ✅ Yes (on $|V|$-th pass) |

**Relaxation Step:**
$$
d^{(k)}[v] = \\min\\Big(d^{(k-1)}[v], \\; \\min_{(u,v) \\in E} \\{d^{(k-1)}[u] + w(u,v)\\}\\Big)
$$

> **Answer:** Run $|V| - 1$ passes. If any edge $(u,v)$ still relaxes on the $|V|$-th pass, a negative-weight cycle is reachable from the source.`;
    }

    if (copilotMode === 'tracer' || lower.includes('trace') || lower.includes('matrix') || lower.includes('knapsack')) {
      return `### 🧮 Step-by-Step 0/1 Knapsack Trace

Given values $v = [10, 15, 40]$, weights $w = [1, 2, 3]$, capacity $W = 5$:

$$
dp[i, c] = \\max\\big(dp[i-1, c], \\; dp[i-1, c - w_i] + v_i\\big)
$$

| Item \\ Capacity $c$ | 0 | 1 | 2 | 3 | 4 | 5 |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **0 (Empty)** | 0 | 0 | 0 | 0 | 0 | 0 |
| **1 ($w=1, v=10$)** | 0 | **10** | 10 | 10 | 10 | 10 |
| **2 ($w=2, v=15$)** | 0 | 10 | **15** | **25** | 25 | 25 |
| **3 ($w=3, v=40$)** | 0 | 10 | 15 | **40** | **50** | **55** |

**Optimal Value:** $dp[3, 5] = 55$ (Items 2 and 3).`;
    }

    return `### Academic Analysis — ${selectedCourse}

For your question *"${prompt.slice(0, 80)}"*:

1. **Core Principle:** Break the problem into base cases and a recurrence relation. For divide-and-conquer recurrences of the form:
   $$T(n) = aT\\left(\\frac{n}{b}\\right) + f(n)$$
   compare $f(n)$ against $n^{\\log_b a}$ using the **Master Theorem**.

2. **Quick Example:**
   $$T(n) = 2T\\left(\\frac{n}{2}\\right) + \\Theta(n) \\implies T(n) = \\Theta(n \\log n)$$

\`\`\`python
def binary_search(arr, target):
    lo, hi = 0, len(arr) - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        if arr[mid] == target:
            return mid
        elif arr[mid] < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return -1
\`\`\`

> Want **real live AI responses** for any arbitrary question? Click **Connect API Key** in the top-right to plug in your Gemini API key.`;
  };

  const runAssistantReply = async (
    sessionSnapshot: ChatSession,
    promptText: string,
    fileSnapshot?: { name: string; content: string } | null
  ) => {
    setIsGenerating(true);

    if (apiKey) {
      try {
        const controller = new AbortController();
        abortControllerRef.current = controller;

        const contents = sessionSnapshot.messages.map((m) => ({
          role: m.role === 'user' ? 'user' : 'model',
          parts: [
            {
              text: m.attachment
                ? `${m.content}\n\n[Attached file: ${m.attachment.name}]\n\`\`\`\n${m.attachment.content}\n\`\`\``
                : m.content,
            },
          ],
        }));

        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: controller.signal,
            body: JSON.stringify({
              systemInstruction: { parts: [{ text: buildSystemInstruction() }] },
              contents,
              generationConfig: { temperature: 0.4 },
            }),
          }
        );

        const data = await res.json();
        if (!res.ok) {
          throw new Error(data?.error?.message || `HTTP ${res.status}`);
        }

        const text =
          data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join('') ||
          'No response returned from Gemini API.';

        const assistantMessage: ChatMessage = {
          id: 'ast-' + Date.now(),
          role: 'assistant',
          content: text,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        };

        setSessions((prev) =>
          prev.map((s) =>
            s.id === sessionSnapshot.id
              ? { ...s, messages: [...s.messages, assistantMessage], updatedAt: 'Just now' }
              : s
          )
        );
      } catch (err: any) {
        if (err?.name !== 'AbortError') {
          const errorMsg: ChatMessage = {
            id: 'err-' + Date.now(),
            role: 'assistant',
            content: `### ⚠️ Live API Error\n\n\`${err?.message || 'Request failed'}\`\n\nCheck your Gemini API key in **Settings**, or clear the key to use offline Demo Mode.`,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          };
          setSessions((prev) =>
            prev.map((s) =>
              s.id === sessionSnapshot.id
                ? { ...s, messages: [...s.messages, errorMsg] }
                : s
            )
          );
        }
      } finally {
        abortControllerRef.current = null;
        setIsGenerating(false);
      }
      return;
    }

    // Offline / Demo fallback
    demoTimerRef.current = window.setTimeout(() => {
      const reply = generateFallbackResponse(promptText, fileSnapshot);
      const assistantMessage: ChatMessage = {
        id: 'ast-' + Date.now(),
        role: 'assistant',
        content: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setSessions((prev) =>
        prev.map((s) =>
          s.id === sessionSnapshot.id
            ? { ...s, messages: [...s.messages, assistantMessage], updatedAt: 'Just now' }
            : s
        )
      );
      demoTimerRef.current = null;
      setIsGenerating(false);
    }, 600);
  };

  const handleSendPrompt = (promptToSend?: string) => {
    const prompt = (promptToSend ?? inputPrompt).trim();
    if ((!prompt && !attachedFile) || isGenerating) return;

    const finalPrompt = prompt || `Analyze attached file: ${attachedFile?.name}`;
    const userMessage: ChatMessage = {
      id: 'usr-' + Date.now(),
      role: 'user',
      content: finalPrompt,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      attachment: attachedFile || undefined,
    };

    let baseMessages = activeSession.messages;
    if (editingMessageId) {
      const idx = baseMessages.findIndex((m) => m.id === editingMessageId);
      if (idx !== -1) baseMessages = baseMessages.slice(0, idx);
      setEditingMessageId(null);
    }

    const updatedSession: ChatSession = {
      ...activeSession,
      courseCode: selectedCourse,
      title: baseMessages.length === 0 ? finalPrompt.slice(0, 38) : activeSession.title,
      updatedAt: 'Just now',
      messages: [...baseMessages, userMessage],
    };

    const fileSnap = attachedFile;
    setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? updatedSession : s)));

    if (!promptToSend) {
      setInputPrompt('');
      if (textareaRef.current) textareaRef.current.style.height = 'auto';
    }
    setAttachedFile(null);

    runAssistantReply(updatedSession, finalPrompt, fileSnap);
  };

  const handleRegenerate = () => {
    if (isGenerating || activeSession.messages.length === 0) return;
    const msgs = [...activeSession.messages];
    if (msgs[msgs.length - 1].role === 'assistant') {
      msgs.pop();
    }
    const lastUser = [...msgs].reverse().find((m) => m.role === 'user');
    if (!lastUser) return;

    const updatedSession: ChatSession = { ...activeSession, messages: msgs };
    setSessions((prev) => prev.map((s) => (s.id === activeSession.id ? updatedSession : s)));
    runAssistantReply(updatedSession, lastUser.content, lastUser.attachment);
  };

  const handleEditMessage = (msg: ChatMessage) => {
    setEditingMessageId(msg.id);
    setInputPrompt(msg.content);
    setTimeout(() => textareaRef.current?.focus(), 30);
  };

  const handleCopyMessage = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedMessageId(id);
    setTimeout(() => setCopiedMessageId(null), 2000);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendPrompt();
    }
  };

  const filteredSessions = sessions.filter(
    (s) =>
      s.title.toLowerCase().includes(searchHistory.toLowerCase()) ||
      s.courseCode.toLowerCase().includes(searchHistory.toLowerCase())
  );

  return (
    <div className="flex-1 flex min-w-0 h-full overflow-hidden bg-white text-slate-900 relative">
      {/* 1. LEFT CHAT HISTORY SIDEBAR (Drawer on mobile, docked on md+) */}
      {isSidebarOpen && (
        <>
          <div
            className="md:hidden fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-30"
            onClick={() => setIsSidebarOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 rtl:left-auto rtl:right-0 z-40 md:static flex w-64 bg-slate-50 border-r rtl:border-r-0 rtl:border-l border-slate-200 flex-col h-full shrink-0 select-none shadow-lg md:shadow-none">
          <div className="p-3 border-b border-slate-200 space-y-2">
            <button
              type="button"
              onClick={handleCreateNewChat}
              className="w-full py-2 px-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-semibold text-xs flex items-center justify-center gap-2 shadow-xs transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>{isAr ? 'محادثة جديدة' : 'New Chat'}</span>
            </button>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 rtl:right-2.5 rtl:left-auto top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchHistory}
                onChange={(e) => setSearchHistory(e.target.value)}
                placeholder={isAr ? 'بحث في المحادثات...' : 'Search chats...'}
                className="w-full pl-8 rtl:pr-8 rtl:pl-2.5 pr-2.5 py-1.5 text-xs bg-white text-slate-800 placeholder-slate-400 rounded-xl border border-slate-200 focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-2 space-y-1">
            <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center justify-between">
              <span>{isAr ? 'سجل المحادثات' : 'Recent Chats'}</span>
              <span className="font-mono">{filteredSessions.length}</span>
            </div>

            {filteredSessions.map((s) => {
              const isActive = s.id === activeSession.id;
              return (
                <div
                  key={s.id}
                  onClick={() => {
                    setActiveSessionId(s.id);
                    setSelectedCourse(s.courseCode || 'CS301');
                  }}
                  className={`group flex items-center justify-between p-2.5 rounded-xl cursor-pointer transition-all text-xs border ${
                    isActive
                      ? 'bg-white border-teal-300 text-slate-900 font-bold shadow-2xs'
                      : 'border-transparent text-slate-600 hover:bg-slate-200/60 hover:text-slate-900'
                  }`}
                >
                  <div className="min-w-0 flex-1 flex items-center gap-2">
                    <span className="text-[10px] bg-teal-50 text-teal-700 border border-teal-200 font-mono font-bold px-1.5 py-0.5 rounded shrink-0">
                      {s.courseCode}
                    </span>
                    <span className="truncate">{s.title}</span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleDeleteSession(e, s.id)}
                    className="opacity-0 group-hover:opacity-100 p-1 text-slate-400 hover:text-rose-600 rounded transition-all cursor-pointer shrink-0"
                    title={isAr ? 'حذف' : 'Delete chat'}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-3 border-t border-slate-200 bg-white/70 flex items-center gap-2.5">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200"
            />
            <div className="min-w-0 flex-1">
              <p className="font-bold text-xs text-slate-800 truncate">
                {isAr && currentUser.nameAr ? currentUser.nameAr : currentUser.name}
              </p>
              <p className="text-[10px] text-slate-500 truncate">{currentUser.department}</p>
            </div>
          </div>
        </aside>
        </>
      )}

      {/* 2. MAIN CO-PILOT STAGE */}
      <div className="flex-1 min-w-0 flex flex-col h-full overflow-hidden bg-white">
        {/* Top Bar */}
        <header className="h-14 px-4 bg-white border-b border-slate-200 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <button
              type="button"
              onClick={() => setIsSidebarOpen((v) => !v)}
              className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
              title={isSidebarOpen ? 'Hide sidebar' : 'Show sidebar'}
            >
              {isSidebarOpen ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeftOpen className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-teal-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4" />
              </div>
              <span className="font-black text-sm text-slate-900 hidden sm:inline">
                {isAr ? 'المساعد الأكاديمي' : 'AI Co-Pilot'}
              </span>
            </div>

            <select
              value={selectedCourse}
              onChange={(e) => setSelectedCourse(e.target.value)}
              aria-label="Select course context"
              className="max-w-[140px] sm:max-w-none truncate text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200 rounded-xl px-2.5 py-1.5 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              {COURSES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.code} — {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5">
            {/* Mode Switcher */}
            <div className="hidden xl:flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 gap-0.5 text-xs">
              {[
                { id: 'general', label: isAr ? 'شرح' : 'Tutor' },
                { id: 'debugger', label: isAr ? 'تصحيح كود' : 'Bug Doctor' },
                { id: 'tracer', label: isAr ? 'تتبع خوارزميات' : 'Algo Tracer' },
                { id: 'quizzer', label: isAr ? 'اختبار' : 'Quizzer' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setCopilotMode(m.id as CoPilotMode)}
                  className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer text-[11px] ${
                    copilotMode === m.id
                      ? 'bg-white text-teal-700 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {activeSession.messages.length > 0 && (
              <button
                type="button"
                onClick={handleExportMarkdown}
                className="p-1.5 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                title={isAr ? 'تصدير كملف Markdown' : 'Export chat as .md'}
              >
                <Download className="w-4 h-4" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                setTempKey(apiKey);
                setIsSettingsOpen(true);
              }}
              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-all cursor-pointer ${
                apiKey
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100'
                  : 'bg-slate-100 text-slate-700 border-slate-200 hover:bg-slate-200'
              }`}
              title="Configure live Gemini API key"
            >
              <Key className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {apiKey ? 'Live Gemini' : 'Connect API Key'}
              </span>
            </button>
          </div>
        </header>

        {/* Mobile/Tablet Mode Switcher */}
        <div className="xl:hidden px-4 py-1.5 bg-slate-50 border-b border-slate-200 flex items-center gap-1 overflow-x-auto shrink-0">
          {[
            { id: 'general', label: isAr ? 'شرح' : 'Tutor' },
            { id: 'debugger', label: isAr ? 'تصحيح كود' : 'Bug Doctor' },
            { id: 'tracer', label: isAr ? 'تتبع خوارزميات' : 'Algo Tracer' },
            { id: 'quizzer', label: isAr ? 'اختبار' : 'Quizzer' },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setCopilotMode(m.id as CoPilotMode)}
              className={`px-2.5 py-1 rounded-lg font-bold transition-all cursor-pointer text-[11px] shrink-0 ${
                copilotMode === m.id
                  ? 'bg-white text-blue-700 border border-blue-200 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        {/* Conversation Canvas */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          {activeSession.messages.length === 0 ? (
            <div className="max-w-2xl mx-auto py-10 text-center space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-teal-600 to-emerald-500 flex items-center justify-center text-white shadow-lg shadow-teal-500/20 mx-auto">
                <Sparkles className="w-7 h-7" />
              </div>

              <div>
                <h2 className="text-xl md:text-2xl font-black text-slate-900 tracking-tight">
                  {isAr ? 'كيف أساعدك في مذاكرتك اليوم؟' : 'How can I help with your coursework?'}
                </h2>
                <p className="text-xs text-slate-500 mt-1.5 max-w-md mx-auto leading-relaxed">
                  {isAr
                    ? 'يدعم كتابة المعادلات الرياضية بـ LaTeX والجداول والأكواد البرمجية ورفع الملفات.'
                    : 'Full Markdown, GFM tables, KaTeX LaTeX equations, code blocks, and real file uploads.'}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-left rtl:text-right">
                {[
                  {
                    title: 'LCS Recurrence & Table',
                    prompt: 'Derive the mathematical recurrence for Longest Common Subsequence and show the space complexity optimization.',
                    course: 'CS301',
                  },
                  {
                    title: 'xv6 Context Switch',
                    prompt: 'Explain the assembly in swtch.S and how registers are saved on the kernel stack.',
                    course: 'CS302',
                  },
                  {
                    title: 'Bellman-Ford Exam Quiz',
                    prompt: 'Generate a midterm exam question on Bellman-Ford negative cycle detection with mathematical proof.',
                    course: 'CS301',
                  },
                  {
                    title: '0/1 Knapsack DP Trace',
                    prompt: 'Trace the 2D DP matrix for 0/1 Knapsack with values [10, 15, 40], weights [1, 2, 3], W = 5.',
                    course: 'CS301',
                  },
                ].map((card, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => handleSendPrompt(card.prompt)}
                    className="p-3.5 bg-slate-50 hover:bg-teal-50/60 border border-slate-200 hover:border-teal-300 rounded-2xl transition-all cursor-pointer group text-xs"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-slate-900 group-hover:text-teal-700">
                        {card.title}
                      </span>
                      <span className="text-[10px] font-mono text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded border border-teal-200">
                        {card.course}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-2 leading-relaxed">
                      {card.prompt}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="max-w-3xl mx-auto space-y-6">
              {activeSession.messages.map((msg, idx) => {
                const isUser = msg.role === 'user';
                const isLastAssistant = !isUser && idx === activeSession.messages.length - 1;

                return (
                  <div
                    key={msg.id}
                    className={`flex items-start gap-3.5 group ${isUser ? 'flex-row-reverse' : ''}`}
                  >
                    {isUser ? (
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.name}
                        className="w-8 h-8 rounded-xl object-cover ring-1 ring-slate-200 shrink-0 mt-1"
                      />
                    ) : (
                      <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 shadow-xs mt-1">
                        <Bot className="w-4 h-4" />
                      </div>
                    )}

                    <div className={`flex-1 min-w-0 ${isUser ? 'flex flex-col items-end' : ''}`}>
                      <div className="flex items-center gap-2 mb-1 text-[11px] text-slate-400">
                        <span className="font-bold text-slate-600">
                          {isUser ? (isAr ? 'أنت' : 'You') : 'StudySync Co-Pilot'}
                        </span>
                        <span className="font-mono text-[10px]">{msg.timestamp}</span>
                      </div>

                      {msg.attachment && (
                        <div className="mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-mono bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200">
                          <FileText className="w-3.5 h-3.5 text-teal-600" />
                          <span>{msg.attachment.name}</span>
                        </div>
                      )}

                      <div
                        className={`rounded-2xl transition-all ${
                          isUser
                            ? 'bg-slate-100 border border-slate-200 px-4 py-3 max-w-xl text-slate-900'
                            : 'bg-white border border-slate-200/80 p-4 md:p-5 w-full shadow-2xs'
                        }`}
                      >
                        <MarkdownRenderer content={msg.content} />
                      </div>

                      {/* Message Actions */}
                      <div className="flex items-center gap-1 mt-1.5 opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity">
                        <button
                          type="button"
                          onClick={() => handleCopyMessage(msg.id, msg.content)}
                          className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                        >
                          {copiedMessageId === msg.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                              <span className="text-emerald-600 font-semibold">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy</span>
                            </>
                          )}
                        </button>

                        {isUser && (
                          <button
                            type="button"
                            onClick={() => handleEditMessage(msg)}
                            className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <Pencil className="w-3 h-3" />
                            <span>Edit</span>
                          </button>
                        )}

                        {isLastAssistant && !isGenerating && (
                          <button
                            type="button"
                            onClick={handleRegenerate}
                            className="flex items-center gap-1 text-[11px] text-slate-500 hover:text-slate-900 px-2 py-1 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            <span>Regenerate</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {isGenerating && (
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                    <Bot className="w-4 h-4 animate-pulse" />
                  </div>
                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-600 text-xs flex items-center gap-2.5">
                    <Sparkles className="w-4 h-4 text-teal-600 animate-spin" />
                    <span>{apiKey ? `Thinking with ${modelName}...` : 'Formulating Markdown & KaTeX response...'}</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </div>

        {/* Bottom Prompt Composer */}
        <div className="p-3 md:p-4 bg-white border-t border-slate-200 shrink-0">
          <div className="max-w-3xl mx-auto space-y-2">
            {editingMessageId && (
              <div className="flex items-center justify-between text-xs bg-amber-50 text-amber-800 border border-amber-200 px-3 py-1.5 rounded-xl">
                <span className="font-semibold">Editing message — submitting will branch from this turn</span>
                <button
                  type="button"
                  onClick={() => {
                    setEditingMessageId(null);
                    setInputPrompt('');
                  }}
                  className="font-bold hover:underline cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            )}

            {attachedFile && (
              <div className="flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-800 text-xs px-3 py-1.5 rounded-xl w-fit">
                <FileText className="w-3.5 h-3.5 text-teal-600" />
                <span className="font-mono font-semibold">{attachedFile.name}</span>
                <button
                  type="button"
                  onClick={() => setAttachedFile(null)}
                  className="text-teal-600 hover:text-rose-600 font-bold cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            <div className="bg-slate-50 border border-slate-300 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100 rounded-2xl p-2.5 transition-all">
              <textarea
                ref={textareaRef}
                rows={1}
                value={inputPrompt}
                onChange={handleTextareaInput}
                onKeyDown={handleKeyDown}
                placeholder={
                  isAr
                    ? `اسأل المساعد الأكاديمي عن ${selectedCourse}... (يدعم LaTeX و Markdown)`
                    : `Ask Co-Pilot about ${selectedCourse}... (Markdown & $LaTeX$ supported, Shift+Enter for newline)`
                }
                className="w-full bg-transparent text-xs md:text-sm text-slate-900 placeholder-slate-400 focus:outline-none resize-none px-1.5 max-h-44 min-h-[32px] leading-relaxed"
              />

              <input
                ref={fileInputRef}
                type="file"
                accept=".txt,.md,.cpp,.c,.h,.py,.js,.ts,.tsx,.java,.sql,.json,.csv"
                onChange={handleFileUpload}
                className="hidden"
              />

              <div className="flex items-center justify-between pt-2 mt-1 border-t border-slate-200/80">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-1.5 text-[11px] font-semibold text-slate-600 hover:text-teal-700 hover:bg-slate-200/60 px-2 py-1 rounded-lg transition-colors cursor-pointer"
                    title="Attach source code or notes (.cpp, .py, .md, .txt)"
                  >
                    <Paperclip className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إرفاق ملف' : 'Attach code/notes'}</span>
                  </button>
                  <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                    $inline$ • $$block$$ • ```code```
                  </span>
                </div>

                {isGenerating ? (
                  <button
                    type="button"
                    onClick={handleStopGenerating}
                    className="px-3 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Square className="w-3 h-3 fill-white" />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => handleSendPrompt()}
                    disabled={!inputPrompt.trim() && !attachedFile}
                    className="p-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-all shadow-xs cursor-pointer"
                    aria-label="Send message"
                  >
                    <Send className="w-4 h-4 rtl:rotate-180" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Live API Settings Modal */}
      {isSettingsOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
        >
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Settings2 className="w-5 h-5 text-teal-600" />
                <h3 className="font-bold text-slate-900 text-base">AI Co-Pilot Settings</h3>
              </div>
              <button
                type="button"
                onClick={() => setIsSettingsOpen(false)}
                className="p-1 text-slate-400 hover:text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSettings} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">
                  Gemini API Key (Stored locally in your browser)
                </label>
                <input
                  type="password"
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  placeholder="AIza... (leave empty for offline demo mode)"
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 font-mono"
                />
                <p className="text-[11px] text-slate-400 mt-1">
                  When provided, questions, uploaded code, and course context are sent directly to Google's Gemini API.
                </p>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Model</label>
                <select
                  value={modelName}
                  onChange={(e) => setModelName(e.target.value)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl font-bold focus:outline-none focus:border-teal-500"
                >
                  <option value="gemini-2.5-flash">Gemini 2.5 Flash (Fast & Capable)</option>
                  <option value="gemini-2.5-pro">Gemini 2.5 Pro (Deep Reasoning & Proofs)</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsSettingsOpen(false)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold cursor-pointer"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
