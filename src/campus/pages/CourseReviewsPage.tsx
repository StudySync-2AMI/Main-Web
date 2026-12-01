import React, { useState } from 'react';
import { mockCourseReviews } from '../data/campusExtendedData';
import { CourseReview } from '../types/campusLife';
import { useTranslation } from '../../shared/LanguageContext';
import { 
  Sparkles, 
  ThumbsUp, 
  Star, 
  BookOpen, 
  HelpCircle, 
  AlertCircle,
  Award
} from 'lucide-react';

export const CourseReviewsPage: React.FC = () => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const [reviews, setReviews] = useState<CourseReview[]>(mockCourseReviews);

  const handleUpvote = (id: string) => {
    setReviews(
      reviews.map((r) => (r.id === id ? { ...r, upvotes: r.upvotes + 1 } : r))
    );
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6 bg-slate-50">
      {/* Top Banner */}
      <div className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200">
            {t('ui.campus_pages_CourseReviewsPage.senior_wisdom_course_insights')}
          </span>
          <h2 className="text-xl md:text-2xl font-black text-slate-900 mt-2">
            {t('ui.campus_pages_CourseReviewsPage.course_reviews_senior_advice')}
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            {t('ui.campus_pages_CourseReviewsPage.real_survival_advice_difficulty_')}
          </p>
        </div>
      </div>

      {/* Reviews Feed */}
      <div className="space-y-4">
        {reviews.map((rev) => (
          <div
            key={rev.id}
            className="bg-white border border-slate-200 rounded-3xl p-6 shadow-xs space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={rev.author.avatar}
                  alt={rev.author.name}
                  className="w-10 h-10 rounded-2xl object-cover ring-2 ring-slate-200"
                />
                <div>
                  <h4 className="font-bold text-sm text-slate-900">{rev.author.name}</h4>
                  <p className="text-xs text-teal-600 font-semibold">{rev.seniorYear}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="flex items-center gap-1 text-xs font-black text-amber-600 bg-amber-50 px-2.5 py-1 rounded-xl border border-amber-200">
                  <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                  <span>{rev.rating.toFixed(1)}</span>
                </span>
                <span
                  className={`text-xs font-bold px-2.5 py-1 rounded-xl border ${
                    rev.difficulty === 'Hardcore'
                      ? 'bg-rose-50 text-rose-700 border-rose-200'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-200'
                  }`}
                >
                  {rev.difficulty}
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-50 border border-slate-200/80 rounded-2xl text-xs space-y-2">
              <span className="font-bold text-blue-800 font-mono text-[11px] block">
                {rev.courseCode} - {rev.courseName}
              </span>
              <p className="text-slate-700 leading-relaxed">{rev.adviceText}</p>
            </div>

            {/* Exam Tips Box */}
            <div className="p-3 bg-amber-50/70 border border-amber-200 rounded-2xl text-xs space-y-1 text-amber-950">
              <span className="font-bold text-[11px] uppercase tracking-wider block text-amber-900 flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                <span>{t('ui.campus_pages_CourseReviewsPage.exam_secret_tips')}</span>
              </span>
              <p className="leading-relaxed">{rev.examTips}</p>
            </div>

            <div className="pt-2 flex items-center justify-between text-xs text-slate-400">
              <span>{rev.postedDate}</span>

              <button
                onClick={() => handleUpvote(rev.id)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold transition-colors cursor-pointer"
              >
                <ThumbsUp className="w-3.5 h-3.5 text-teal-600" />
                <span>{t('ui.campus_pages_CourseReviewsPage.helpful')} ({rev.upvotes})</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

