import React, { useState, useRef, useEffect } from 'react';
import { initialAiAdvisorMessages } from '../data/academicExtendedData';
import { AiAdvisorMessage } from '../types/academicDetails';
import { mockStudentProfile } from '../data/sisData';
import { useTranslation } from '../context/LanguageContext';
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
  const { t, language } = useTranslation();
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

      if (text.includes('ربيع 2027') || lower.includes('spring') || lower.includes('recommend')) {
        aiResponseText = isAr
          ? `بناءً على تحليلي لسجلك الأكاديمي، لقد اجتزت هياكل البيانات (CS201) وهندسة الحاسب (CS202). أنصحك بالجدول التالي لفصل ربيع 2027 بإجمالي 15 ساعة معتمدة متوازنة:
1. بناء المترجمات (CS311) - 3 ساعات (إجباري تخصص)
2. شبكات الحاسب (CS312) - 3 ساعات (إجباري تخصص)
3. معالجة اللغات الطبيعية (AI314) - 3 ساعات (اختياري تخصص)
4. حوسبة ديف أوبس (SE315) - 3 ساعات (اختياري تخصص)
5. أخلاقيات وتواصل مهني (HUM201) - 2 ساعة (متطلب جامعة خفيف يرفع المعدل).
💡 تنبيه المرشد: تجنب تسجيل أكثر من 3 مواد ذات معامل برمجة ثقيلة في نفس الفصل.`
          : `Based on your academic record, you have passed CS201 Data Structures and CS202 Architecture. I recommend a balanced 15-credit load for Spring 2027:
1. CS311: Compiler Construction (3 hrs - Core)
2. CS312: Computer Networks (3 hrs - Core)
3. AI314: Natural Language Processing (3 hrs - Elective)
4. SE315: Cloud DevOps (3 hrs - Elective)
5. HUM201: Professional Ethics (2 hrs - University Req to boost GPA).
💡 Advisor Tip: Avoid pairing more than 3 heavy lab courses in the same semester.`;
        actions = [
          { label: isAr ? 'الانتقال لصفحة تسجيل المقررات' : 'Go to Course Registration', action: 'go_reg' },
          { label: isAr ? 'كيف أرفع معدلي إلى امتياز؟' : 'How to reach 3.6+ GPA?', action: 'boost_gpa' },
        ];
      } else if (text.includes('مشروع التخرج') || lower.includes('senior project') || lower.includes('graduation')) {
        aiResponseText = isAr
          ? `وفقاً للمادة 24 من لائحة الساعات المعتمدة لكلية الحاسبات والذكاء الاصطناعي:
• شرط تسجيل مشروع التخرج (CS491): اجتياز ما لا يقل عن 100 ساعة معتمدة بنجاح.
• موقفك الحالي: أنجزت 84 ساعة معتمدة + 16 ساعة مسجلة حالياً بفصل خريف 2026.
• النتيجة: بنهاية الفصل الحالي سيكون مجموعك 100 ساعة بالضبط! وبالتالي **ستكون مؤهلاً رسمياً لبدء مشروع التخرج في خريف 2027 القادم**.
🎯 نصيحة: ابدأ بتكوين فريقك المكون من 4 طلاب من الآن عبر ميزة (شركاء المشاريع) في بوابة الحرم الجامعي!`
          : `According to Article 24 of the FCAI Credit Hour Bylaws:
• Prerequisite for Senior Graduation Project (CS491): Successful completion of at least 100 credit hours.
• Your current status: 84 hours earned + 16 hours in progress this Fall 2026.
• Outcome: By the end of this semester, you will hit exactly 100 hours, making you officially eligible to register for Senior Project in Fall 2027!`;
      } else if (text.includes('رفع') || text.includes('امتياز') || lower.includes('gpa') || lower.includes('boost')) {
        aiResponseText = isAr
          ? `معدلك الحالي هو 3.42 من 84 ساعة (تقدير جيد جداً مرتفع).
لرفع معدلك التراكمي إلى مرتبة الامتياز (3.60+):
• تحتاج إلى تحقيق معدل فصلي 3.85 (تقديرات A و A+) في فصلي ربيع 2027 وخريف 2027 القادمين.
• إذا حصلت على A في 15 ساعة القادمة، سيرتفع معدلك التراكمي فوراً إلى 3.51!
• وإذا كررتها في الفصل التالي ستتخرج بمعدل 3.62 مع مرتبة الشرف الأولى 🎓.`
          : `Your cumulative GPA is currently 3.42 across 84 hours (Very Good with Honors).
To reach First-Class Honors (3.60+ GPA):
• You need a term GPA of ~3.85 (A and A+ grades) across the next two semesters (Spring & Fall 2027).
• Achieving straight As in your next 15 hours will raise your GPA to 3.51 immediately!`;
      } else if (text.includes('غياب') || text.includes('حرمان') || lower.includes('attendance')) {
        aiResponseText = isAr
          ? `⚠️ تقرير فحص الغياب والحرمان العاجل:
• مادة قواعد البيانات السحابية (IS305): سجلت غياب 4 محاضرات (28.5%) وتجاوزت نسبة الـ 25%!
• الإجراء العاجل المطلوب: تقديم عذر طبي رسمي أو عذر قهري معتمد من شؤون الطلاب فوراً قبل إصدار قرار الحرمان النهائي من الدكتور طارق يوسف.
• بقية المقررات في نطاق آمن وممتاز (0% إلى 14%).`
          : `⚠️ Urgent Absence Audit:
• IS305 Cloud Database Systems: You have 4 missed lectures (28.5%), exceeding the 25% threshold!
• Action Required: Submit an official medical excuse via Student Affairs immediately before final debarment is confirmed by Dr. Tarek Youssef.`;
      } else {
        aiResponseText = isAr
          ? `لقد حللت سؤالك في ضوء اللائحة الأكاديمية ونظام الساعات المعتمدة. وضعك الأكاديمي ممتاز (المعدل 3.42، لا توجد إنذارات، وحققت 84 ساعة). يمكنك دائماً استشارتي بخصوص معايير التخرج، معادلة المقررات، أو تنظيم الساعات الفردية والعملية.`
          : `I have analyzed your query according to university credit hour regulations. Your standing is solid (GPA 3.42, 0 warnings, 84 credits). Feel free to ask about prerequisites, GPA boost plans, or exam policies!`;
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
                  {isAr ? 'المرشد الأكاديمي الذكي (AI Academic Advisor)' : 'AI Academic Advisor'}
                </h2>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                  {isAr ? 'مدعوم بلائحة الكلية' : 'Bylaws Verified'}
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                {isAr
                  ? 'مساعدك الذكي لتخطيط مسارك الدراسي، فحص المتطلبات السابقة، وحسابات رفع المعدل التراكمي والتخرج.'
                  : 'Your automated advisor for curriculum planning, prerequisite audits, and GPA optimization.'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="text-right px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs">
              <span className="text-slate-400 block text-[10px]">{isAr ? 'الطالب المسترشد' : 'Student'}</span>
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
                    {isAdvisor ? (isAr ? 'المرشد الأكاديمي الذكي' : 'AI Academic Advisor') : (isAr ? 'أنت' : 'You')}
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
                {isAr ? 'المرشد يحلل سجلك الأكاديمي واللائحة...' : 'Analyzing transcript & bylaws...'}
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
              isAr
                ? 'اسأل المرشد الأكاديمي الذكي (مثال: هل يمكنني سحب مادة؟ ما هي الخطة المقترحة؟)...'
                : 'Ask your AI Academic Advisor (e.g. Can I withdraw a course? What is my best schedule?)...'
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

