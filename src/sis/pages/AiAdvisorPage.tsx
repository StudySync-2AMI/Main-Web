import React, { useState, useRef, useEffect } from 'react';
import { initialAiAdvisorMessages } from '../data/academicExtendedData';
import { AiAdvisorMessage } from '../types/academicDetails';
import { mockStudentProfile } from '../data/sisData';
import { useTranslation } from '../../shared/LanguageContext';
import { 
  Bot, 
  Send, 
  Sparkles, 
  UserCheck, 
  TrendingUp, 
  AlertTriangle, 
  BookOpen, 
  CheckCircle2, 
  Clock,
  RotateCcw
} from 'lucide-react';

export const AiAdvisorPage: React.FC = () => {
  const { t, language } = useTranslation('sis');
  const [messages, setMessages] = useState<AiAdvisorMessage[]>(initialAiAdvisorMessages);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const isAr = language === 'ar';

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend?: string) => {
    const text = (textToSend || inputText).trim();
    if (!text) return;

    const userMsg: AiAdvisorMessage = {
      id: 'msg-' + Date.now(),
      sender: 'student',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Simulate smart AI Advisor reasoning based on student's actual transcript & bylaws
    setTimeout(() => {
      let aiResponseText = '';
      let actions: { label: string; action: string }[] | undefined = undefined;

      const lower = text.toLowerCase();

      if (text.includes(t('ui.sis_pages_AiAdvisorPage.kw_spring')) || lower.includes('spring') || lower.includes('recommend')) {
        aiResponseText = t('ui.sis_pages_AiAdvisorPage.based_on_your_academic_record_yo');
        actions = [
          { label: t('ui.sis_pages_AiAdvisorPage.go_to_course_registration'), action: 'go_reg' },
          { label: t('ui.sis_pages_AiAdvisorPage.how_to_reach_3_6_gpa'), action: 'boost_gpa' },
        ];
      } else if (text.includes(t('ui.sis_pages_AiAdvisorPage.kw_graduation')) || lower.includes('senior project') || lower.includes('graduation')) {
        aiResponseText = t('ui.sis_pages_AiAdvisorPage.according_to_article_24_of_the_f');
      } else if (text.includes(t('ui.sis_pages_AiAdvisorPage.kw_gpa')) || lower.includes('gpa') || lower.includes('boost')) {
        aiResponseText = t('ui.sis_pages_AiAdvisorPage.your_cumulative_gpa_is_currently');
      } else if (text.includes(t('ui.sis_pages_AiAdvisorPage.kw_attendance')) || lower.includes('attendance')) {
        aiResponseText = t('ui.sis_pages_AiAdvisorPage.urgent_absence_audit_is305_cloud');
      } else {
        aiResponseText = t('ui.sis_pages_AiAdvisorPage.i_have_analyzed_your_query_accor');
      }

      const aiMsg: AiAdvisorMessage = {
        id: 'msg-' + Date.now(),
        sender: 'advisor_ai',
        text: aiResponseText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        suggestedActions: actions,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsTyping(false);
    }, 900);
  };

  const handleReset = () => {
    setMessages(initialAiAdvisorMessages);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-slate-50 overflow-hidden">
      {/* Top Banner */}
      <div className="p-6 bg-white border-b border-slate-200 shrink-0">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-700 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-500/20">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-slate-900">
                  {t('ui.sis_pages_AiAdvisorPage.ai_academic_advisor')}
                </h2>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                  {t('ui.sis_pages_AiAdvisorPage.bylaws_verified')}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {t('ui.sis_pages_AiAdvisorPage.your_automated_advisor_for_curri')}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs">
              <span className="text-slate-400 block text-[10px]">{t('ui.sis_pages_AiAdvisorPage.student')}</span>
              <span className="font-bold text-slate-800">{mockStudentProfile.fullNameAr} (GPA 3.42)</span>
            </div>
            <button
              onClick={handleReset}
              className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              title="Reset Chat"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Messages Stream */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-4">
        {messages.map((msg) => {
          const isAdvisor = msg.sender === 'advisor_ai';

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isAdvisor ? '' : 'flex-row-reverse'}`}
            >
              <div
                className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
                  isAdvisor
                    ? 'bg-blue-700 text-white'
                    : 'bg-slate-900 text-white'
                }`}
              >
                {isAdvisor ? <Bot className="w-5 h-5" /> : <UserCheck className="w-5 h-5" />}
              </div>

              <div
                className={`max-w-2xl rounded-2xl p-4 shadow-xs text-xs leading-relaxed ${
                  isAdvisor
                    ? 'bg-white border border-slate-200 text-slate-800 rounded-tl-xs'
                    : 'bg-blue-700 text-white rounded-tr-xs'
                }`}
              >
                <div className="flex items-center justify-between gap-3 mb-1.5 opacity-70 text-[10px]">
                  <span className="font-bold">
                    {isAdvisor ? (t('ui.sis_pages_AiAdvisorPage.ai_academic_advisor')) : (t('ui.sis_pages_AiAdvisorPage.you'))}
                  </span>
                  <span>{msg.timestamp}</span>
                </div>

                <p className="whitespace-pre-wrap">{msg.text}</p>

                {/* Quick Action Chips */}
                {msg.suggestedActions && (
                  <div className="mt-3 pt-2 border-t border-slate-100 flex flex-wrap gap-1.5">
                    {msg.suggestedActions.map((act, i) => (
                      <button
                        key={i}
                        onClick={() => handleSendMessage(act.label)}
                        className="px-3 py-1 bg-blue-50 hover:bg-blue-100 text-blue-800 rounded-xl text-[11px] font-bold border border-blue-200 transition-colors cursor-pointer flex items-center gap-1"
                      >
                        <Sparkles className="w-3 h-3 text-blue-600" />
                        <span>{act.label}</span>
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
            <div className="w-7 h-7 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <Bot className="w-4 h-4" />
            </div>
            <div className="flex items-center gap-1 bg-white border border-slate-200 px-3 py-1.5 rounded-full shadow-2xs">
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-blue-600 rounded-full animate-bounce [animation-delay:0.4s]" />
              <span className="text-[11px] font-medium text-slate-500 ml-1">
                {t('ui.sis_pages_AiAdvisorPage.analyzing_transcript_bylaws')}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="p-4 bg-white border-t border-slate-200"
      >
        <div className="flex items-center gap-2 bg-slate-50 border border-slate-300 rounded-2xl p-2 focus-within:border-blue-600 focus-within:ring-2 focus-within:ring-blue-100 transition-all">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={
              t('ui.sis_pages_AiAdvisorPage.ask_your_ai_academic_advisor_e_g')
            }
            className="flex-1 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none px-2"
          />

          <button
            type="submit"
            disabled={!inputText.trim() || isTyping}
            className="p-2.5 bg-blue-700 hover:bg-blue-800 disabled:opacity-40 text-white rounded-xl transition-all shadow-sm cursor-pointer"
          >
            <Send className="w-4 h-4 rtl:rotate-180" />
          </button>
        </div>
      </form>
    </div>
  );
};

