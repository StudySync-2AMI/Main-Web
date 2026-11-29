import React, { useState, useEffect, useRef } from 'react';
import { Bot, X, Send, Sparkles, Code2, BookOpen, ChevronUp, ChevronDown } from 'lucide-react';
import { useTranslation } from '../../context/LanguageContext';
import { MarkdownRenderer } from './MarkdownRenderer';

export const FloatingAiQuickCoPilot: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Toggle on Ctrl+J or Cmd+J
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        setIsOpen((prev) => !prev);
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsThinking(true);
    setResponse(null);

    setTimeout(() => {
      setIsThinking(false);
      const q = query.toLowerCase();
      if (q.includes('dijkstra') || q.includes('ديجكسترا') || q.includes('shortest path')) {
        setResponse(
          isAr
            ? '💡 خوارزمية دايجسترا (Dijkstra): تحسب أقصر مسار من عقدة البداية لجميع العقد في رسم بياني بأوزان غير سالبة. تستخدم Priority Queue بزمن تعقيد $O((V + E) \\log V)$.'
            : '💡 Dijkstra’s Algorithm: Finds single-source shortest paths on non-negative weighted graphs using a Min-Priority Queue in $O((V + E) \\log V)$ time.'
        );
      } else if (q.includes('kernel') || q.includes('xv6') || q.includes('page table')) {
        setResponse(
          isAr
            ? '💡 في جدول صفحات xv6، يتم تخزين عنوان الجذر في سجل `%cr3`. كل جدول صفحات يحول العناوين الافتراضية (Virtual) إلى فيزيائية (Physical) عبر شجرة ثنائية المستويات (Two-level page table).'
            : '💡 In xv6, virtual-to-physical address translation uses a two-level radix tree pointed to by the `%cr3` CPU register.'
        );
      } else {
        setResponse(
          isAr
            ? `💡 إجابة المرشد الأكاديمي: استفسارك بخصوص "${query}" مرتبط بمفاهيم الفصل الدراسي الثالث. يمكنك مراجعة شرائح المحاضرات في بنك المواد أو طلب شرح تفصيلي في صفحة محراب التركيز.`
            : `💡 Academic Co-Pilot: Regarding "${query}", review the slide notes in the Materials Drive or open the Focus Sanctuary for deep step-by-step tracing.`
        );
      }
    }, 700);
  };

  return (
    <>
      {/* Floating Pill Trigger */}
      <div className="fixed bottom-6 right-6 rtl:right-auto rtl:left-6 z-40 animate-in fade-in">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label={isAr ? 'المساعد الأكاديمي السريع' : 'Quick Academic Co-Pilot'}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-700 hover:to-emerald-700 text-white rounded-2xl shadow-xl hover:shadow-2xl font-bold text-xs transition-all cursor-pointer border border-teal-400/40"
        >
          <Bot className="w-4 h-4 animate-bounce" />
          <span>{isAr ? 'المرشد السريع (Ctrl+J)' : 'AI Co-Pilot (Ctrl+J)'}</span>
          {isOpen ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Floating Quick Drawer */}
      {isOpen && (
        <div className="fixed bottom-20 right-6 rtl:right-auto rtl:left-6 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-3xl shadow-2xl border border-slate-200 z-40 overflow-hidden animate-in slide-in-from-bottom-4 duration-200 text-slate-800">
          <div className="p-4 bg-gradient-to-r from-slate-900 via-teal-950 to-slate-900 text-white flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bot className="w-4 h-4 text-teal-400" />
              <div>
                <h4 className="font-bold text-xs">
                  {isAr ? 'المرشد الأكاديمي السريع' : 'Quick Academic Co-Pilot'}
                </h4>
                <p className="text-[10px] text-teal-300">Instant answers from any page</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 text-slate-400 hover:text-white rounded-lg cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 space-y-3 max-h-80 overflow-y-auto text-xs">
            {response ? (
              <div className="p-3 bg-teal-50 border border-teal-200 rounded-2xl text-teal-950 space-y-2 leading-relaxed">
                <MarkdownRenderer content={response} className="text-teal-950 text-xs" />
                <div className="pt-2 border-t border-teal-200/60 flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setResponse(null);
                      setQuery('');
                    }}
                    className="text-[10px] text-teal-700 hover:underline font-bold"
                  >
                    {isAr ? 'سؤال آخر' : 'Ask another question'}
                  </button>
                </div>
              </div>
            ) : isThinking ? (
              <div className="flex items-center gap-2 py-6 justify-center text-slate-400">
                <Bot className="w-4 h-4 text-teal-600 animate-spin" />
                <span className="text-xs">{isAr ? 'جاري التحليل الأكاديمي...' : 'Synthesizing syllabus notes...'}</span>
              </div>
            ) : (
              <div className="py-4 text-center text-slate-400 space-y-1">
                <Sparkles className="w-6 h-6 mx-auto text-teal-500" />
                <p className="font-bold text-xs text-slate-700">
                  {isAr ? 'اسأل عن أي مصطلح أو معادلة أو كود' : 'Ask any exam term, formula, or bug'}
                </p>
                <p className="text-[11px] text-slate-400">
                  {isAr ? 'مباشرة دون مغادرة الصفحة التي تتصفحها' : 'Without leaving your current screen'}
                </p>
              </div>
            )}
          </div>

          <form onSubmit={handleAsk} className="p-3 border-t border-slate-100 bg-slate-50">
            <div className="flex items-center gap-2 bg-white border border-slate-300 rounded-xl p-1.5 focus-within:border-teal-500">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isAr ? 'اسأل المرشد الأكاديمي...' : 'Ask a quick academic question...'}
                className="flex-1 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none px-2"
              />
              <button
                type="submit"
                disabled={!query.trim()}
                className="p-1.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-lg transition-all cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 rtl:rotate-180" />
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
};

