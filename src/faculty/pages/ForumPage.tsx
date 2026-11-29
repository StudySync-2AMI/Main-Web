import React, { useState } from 'react';
import { ShieldCheck, Send } from 'lucide-react';
import { mockFacultyForumItems } from '../data/facultyData';
import { FacultyForumItem } from '../types/faculty';
import { useTranslation } from '../context/LanguageContext';

export const ForumPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';

  const [questions, setQuestions] = useState<FacultyForumItem[]>(mockFacultyForumItems);
  const [draftAnswers, setDraftAnswers] = useState<Record<string, string>>({});

  const handleVerifyAnswer = (id: string) => {
    const answerText = draftAnswers[id]?.trim();
    setQuestions((prev) =>
      prev.map((q) => {
        if (q.id !== id) return q;
        return {
          ...q,
          isVerified: true,
          officialAnswer: answerText || q.officialAnswer || 'Verified by course instructor.',
        };
      })
    );
  };

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">
            {isAr ? 'مراجعة واعتماد إجابات المنتدى' : 'Q&A Endorsements & Verification'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isAr
              ? 'الإجابات المعتمدة تظهر بشارة التحقق الرسمية للطلاب في Campus Hub'
              : 'Verified answers appear with the official TA/Faculty badge in Student Campus Hub'}
          </p>
        </div>

        <div className="space-y-4">
          {questions.map((q) => (
            <div key={q.id} className="bg-white border border-slate-200 rounded-xl p-5 shadow-2xs space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono font-bold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded">
                    {q.courseCode}
                  </span>
                  <span className="text-xs text-slate-500">
                    {q.studentName} • {q.createdAt}
                  </span>
                </div>

                {q.isVerified && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{isAr ? 'إجابة معتمدة' : 'Faculty Verified'}</span>
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-sm font-bold text-slate-900">{q.title}</h3>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{q.content}</p>
              </div>

              {q.officialAnswer && (
                <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-lg text-xs text-slate-800">
                  <span className="font-bold text-emerald-800 block mb-0.5">
                    {isAr ? 'الرد المعتمد:' : 'Official Answer:'}
                  </span>
                  <p>{q.officialAnswer}</p>
                </div>
              )}

              {!q.isVerified && (
                <div className="flex gap-2 pt-1">
                  <input
                    type="text"
                    value={draftAnswers[q.id] || ''}
                    onChange={(e) => setDraftAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                    placeholder={isAr ? 'اكتب الإجابة الرسمية المعتمدة...' : 'Write official verified answer...'}
                    className="flex-1 px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleVerifyAnswer(q.id)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>{isAr ? 'اعتماد ونشر' : 'Verify & Post'}</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

