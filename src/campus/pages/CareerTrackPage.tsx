import React, { useState } from 'react';
import { Compass, CheckCircle2, Briefcase } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';

const TRACKS = [
  {
    id: 'ai',
    name: 'AI & Machine Learning Engineer',
    matchScore: 94,
    reason: 'Strong performance in AI304 (Deep Learning) & CS301 (Algorithms)',
    recommendedElectives: ['AI401: Natural Language Processing', 'AI405: Computer Vision & SLAM', 'CS412: Reinforcement Learning'],
    internships: 'Valeo Egypt AI Intern • Microsoft ATLC ML Track',
  },
  {
    id: 'systems',
    name: 'Distributed Systems & Backend',
    matchScore: 89,
    reason: 'Consistent lab scores in CS302 (xv6 OS) & IS305 (Cloud Databases)',
    recommendedElectives: ['CS408: Distributed Systems', 'CS415: Compiler Design', 'IS402: Big Data Engineering'],
    internships: 'Instabug Systems Intern • Paymob Backend Cohort',
  },
  {
    id: 'security',
    name: 'Cybersecurity & Kernel Engineering',
    matchScore: 82,
    reason: 'Solid foundation in C/C++ memory management & OS architecture',
    recommendedElectives: ['CS420: Network Security', 'CS422: Applied Cryptography', 'CS425: Reverse Engineering'],
    internships: 'CyShield Security Analyst • EG-CERT Youth Program',
  },
];

export const CareerTrackPage: React.FC = () => {
  const { language } = useTranslation();
  const isAr = language === 'ar';
  const [pinnedTrack, setPinnedTrack] = useState('ai');

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-slate-50">
      <div className="max-w-5xl mx-auto space-y-5">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">
            {isAr ? 'توجيه المسار المهني والمواد الاختيارية' : 'Career Track & Elective Recommender'}
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            {isAr
              ? 'توصيات مخصصة بناءً على درجاتك في المقررات الأساسية ومهاراتك التقنية'
              : 'Personalized senior elective and internship recommendations based on your GPA (3.68) and course strengths'}
          </p>
        </div>

        <div className="space-y-4">
          {TRACKS.map((track) => {
            const isPinned = pinnedTrack === track.id;
            return (
              <div
                key={track.id}
                className={`bg-white border rounded-xl p-5 shadow-2xs space-y-3 ${
                  isPinned ? 'border-blue-300 ring-1 ring-blue-100' : 'border-slate-200'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Compass className="w-5 h-5 text-blue-600 shrink-0" />
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{track.name}</h3>
                      <p className="text-xs text-slate-500">{track.reason}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg">
                      {track.matchScore}% Match
                    </span>
                    <button
                      type="button"
                      onClick={() => setPinnedTrack(track.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer ${
                        isPinned
                          ? 'bg-blue-600 text-white'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                      }`}
                    >
                      {isPinned ? (
                        <span className="inline-flex items-center gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Primary Track
                        </span>
                      ) : (
                        'Select Track'
                      )}
                    </button>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {track.recommendedElectives.map((el) => (
                    <span
                      key={el}
                      className="text-[11px] font-medium bg-slate-100 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200"
                    >
                      {el}
                    </span>
                  ))}
                </div>

                <p className="text-xs text-slate-600 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span><strong>Target Internships:</strong> {track.internships}</span>
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

