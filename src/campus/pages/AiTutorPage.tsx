import React, { useState, useRef, useEffect } from 'react';
import { initialAiTutorChat } from '../data/campusExtendedData';
import { AiTutorMessage } from '../types/campusLife';
import { useTranslation } from '../../shared/LanguageContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  Code2, 
  BookOpen, 
  RotateCcw,
  CheckCircle2,
  HelpCircle
} from 'lucide-react';

export const AiTutorPage: React.FC = () => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const [messages, setMessages] = useState<AiTutorMessage[]>(initialAiTutorChat);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg: AiTutorMessage = {
      id: 'tut-' + Date.now(),
      sender: 'student',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    setTimeout(() => {
      let reply = '';
      const lower = text.toLowerCase();

      if (text.includes('dynamic programming') || text.includes(t('ui.campus_pages_AiTutorPage.kw_dp')) || lower.includes('memoization')) {
        reply = t('ui.campus_pages_AiTutorPage.dynamic_programming_memoization_');
      } else if (text.includes('xv6') || lower.includes('context switch') || text.includes(t('ui.campus_pages_AiTutorPage.kw_context'))) {
        reply = t('ui.campus_pages_AiTutorPage.xv6_context_switch_reply');
      } else {
        reply = t('ui.campus_pages_AiTutorPage.great_question_i_have_referenced');
      }

      const botMsg: AiTutorMessage = {
        id: 'tut-' + Date.now(),
        sender: 'ai_tutor',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 850);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Header */}
      <div className="p-6 bg-white border-b border-slate-200 shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-500 to-emerald-400 text-slate-950 flex items-center justify-center font-black shadow-md shadow-teal-500/20">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900">
                  {t('ui.campus_pages_AiTutorPage.ai_course_tutor_companion')}
                </h2>
                <span className="text-[10px] bg-teal-50 text-teal-800 font-bold px-2 py-0.5 rounded-full border border-teal-200">
                  {t('ui.campus_pages_AiTutorPage.trained_on_faculty_slides')}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('ui.campus_pages_AiTutorPage.explains_complex_algorithms_os_i')}
              </p>
            </div>
          </div>

          <button
            onClick={() => setMessages(initialAiTutorChat)}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            title="Reset Chat"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Message Feed */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((m) => {
          const isTutor = m.sender === 'ai_tutor';

          return (
            <div
              key={m.id}
              className={`flex items-start gap-3 ${isTutor ? '' : 'flex-row-reverse'}`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
                  isTutor ? 'bg-teal-600 text-white' : 'bg-slate-900 text-white'
                }`}
              >
                {isTutor ? <Bot className="w-5 h-5" /> : <BookOpen className="w-5 h-5" />}
              </div>

              <div
                className={`max-w-2xl rounded-2xl p-4 shadow-xs text-xs leading-relaxed ${
                  isTutor
                    ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs'
                    : 'bg-teal-600 text-white rounded-tr-xs'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5 opacity-70 text-[10px]">
                  <span className="font-bold">
                    {isTutor ? (t('ui.campus_pages_AiTutorPage.ai_study_companion')) : (t('ui.campus_pages_AiTutorPage.you'))}
                  </span>
                  <span>{m.timestamp}</span>
                </div>

                <p className="whitespace-pre-wrap">{m.text}</p>

                {m.suggestedTopics && (
                  <div className="mt-3 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {m.suggestedTopics.map((topic, i) => (
                      <button
                        key={i}
                        onClick={() => handleSend(topic)}
                        className="px-3 py-1 bg-teal-50 hover:bg-teal-100 text-teal-800 rounded-xl text-[11px] font-bold border border-teal-200 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-teal-600" />
                        <span>{topic}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex items-center gap-2 text-xs text-slate-400 py-2">
            <div className="w-7 h-7 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-2xs">
              <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-teal-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="text-[11px] font-medium text-slate-500 ml-1">
                {t('ui.campus_pages_AiTutorPage.tutor_searching_lecture_slides')}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSend();
        }}
        className="p-4 bg-white border-t border-slate-200"
      >
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-2xl p-2 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              t('ui.campus_pages_AiTutorPage.ask_about_any_lecture_concept_or')
            }
            className="flex-1 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none px-2"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="p-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white rounded-xl transition-all shadow-sm cursor-pointer"
          >
            <Send className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </form>
    </div>
  );
};

