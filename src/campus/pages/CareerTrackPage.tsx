import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  ExternalLink,
  Search,
  Heart,
  MessageCircle,
  Share2,
  Building2,
} from 'lucide-react';
import { useTranslation } from '../../shared/LanguageContext';
import { CAREER_OPPORTUNITY_POSTS as POSTS } from '../data/campusExtendedData';

export const CareerTrackPage: React.FC = () => {
  const { t } = useTranslation('campus');

  const [viewTab, setViewTab] = useState<'all' | 'saved'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [savedIds, setSavedIds] = useState<string[]>(['op-1']);

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const visiblePosts = useMemo(() => {
    return POSTS.filter((p) => {
      if (viewTab === 'saved' && !savedIds.includes(p.id)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay =
          `${t(p.titleKey)} ${t(p.bodyKey)} ${p.authorName} ${p.groupName || ''} ${p.platform}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [viewTab, savedIds, searchQuery]);

  return (
    <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-6 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto space-y-5">
        <div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
            {t('ui.campus_pages_CareerTrackPage.opportunities_announcements')}
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            {t('ui.campus_pages_CareerTrackPage.updates_and_opportunities_shared')}
          </p>
        </div>

        {/* Search & Saved Filter Bar */}
        <div className="bg-white border border-slate-200 rounded-2xl p-3.5 flex flex-col sm:flex-row gap-3 sm:items-center justify-between shadow-2xs">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t('ui.campus_pages_CareerTrackPage.search_posts_groups_or_sources')}
              className="w-full h-9 pl-9 pr-3 rtl:pr-9 rtl:pl-3 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:bg-white focus:border-blue-500"
            />
          </div>

          <div className="inline-flex bg-slate-100 p-1 rounded-xl text-xs font-semibold self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setViewTab('all')}
              className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                viewTab === 'all' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
              }`}
            >
              {t('ui.campus_pages_CareerTrackPage.all_posts')}
            </button>
            <button
              type="button"
              onClick={() => setViewTab('saved')}
              className={`px-3.5 py-1.5 rounded-lg cursor-pointer ${
                viewTab === 'saved' ? 'bg-white text-slate-900 shadow-2xs font-bold' : 'text-slate-600'
              }`}
            >
              {t('ui.campus_pages_CareerTrackPage.saved', { v0: savedIds.length })}
            </button>
          </div>
        </div>

        {/* Feed */}
        {visiblePosts.length === 0 ? (
          <div className="bg-white border border-slate-200 rounded-2xl p-10 text-center text-xs text-slate-500">
            {t('ui.campus_pages_CareerTrackPage.no_matching_posts')}
          </div>
        ) : (
          <div className="space-y-3.5">
            {visiblePosts.map((post) => {
              const isSaved = savedIds.includes(post.id);
              const isGroupPost = Boolean(post.groupName);

              return (
                <article
                  key={post.id}
                  className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs space-y-3"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Avatar: Square group image + corner poster avatar, or standard round avatar */}
                      {isGroupPost ? (
                        <div className="relative w-11 h-11 shrink-0">
                          {post.groupAvatar ? (
                            <img
                              src={post.groupAvatar}
                              alt={post.groupName}
                              className="w-11 h-11 rounded-xl object-cover ring-1 ring-slate-200"
                            />
                          ) : (
                            <div className="w-11 h-11 rounded-xl bg-slate-100 ring-1 ring-slate-200 flex items-center justify-center">
                              <Building2 className="w-5 h-5 text-slate-500" />
                            </div>
                          )}
                          {post.authorAvatar && (
                            <img
                              src={post.authorAvatar}
                              alt={post.authorName}
                              className="w-5 h-5 rounded-full object-cover ring-2 ring-white absolute -bottom-1 -right-1"
                            />
                          )}
                        </div>
                      ) : post.authorAvatar ? (
                        <img
                          src={post.authorAvatar}
                          alt={post.authorName}
                          className="w-10 h-10 rounded-full object-cover ring-1 ring-slate-200 shrink-0"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4 text-slate-500" />
                        </div>
                      )}

                      <div className="min-w-0">
                        {isGroupPost ? (
                          <>
                            <p className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                              {post.groupName}
                            </p>
                            <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-slate-500 mt-0.5">
                              <span className="font-semibold text-slate-700">{post.authorName}</span>
                              <span>•</span>
                              <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                                <Share2 className="w-3 h-3 text-blue-600" />
                                {post.platform}
                              </span>
                              <span>•</span>
                              <span>{post.postedAt}</span>
                            </div>
                          </>
                        ) : (
                          <>
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="text-xs sm:text-sm font-bold text-slate-900 truncate">
                                {post.authorName}
                              </span>
                              {post.authorHandle && (
                                <span className="text-[11px] text-slate-400 truncate">
                                  {post.authorHandle}
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5 flex-wrap text-[11px] text-slate-500 mt-0.5">
                              <span className="inline-flex items-center gap-1 font-semibold text-slate-600">
                                <Share2 className="w-3 h-3 text-blue-600" />
                                {post.platform}
                              </span>
                              <span>•</span>
                              <span>{post.postedAt}</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleSave(post.id)}
                      aria-label="Save post"
                      className={`p-2 rounded-xl border cursor-pointer shrink-0 ${
                        isSaved
                          ? 'bg-amber-50 border-amber-200 text-amber-600'
                          : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-slate-700'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                    </button>
                  </div>

                  <div>
                    <h2 className="text-sm sm:text-base font-bold text-slate-900">
                      {t(post.titleKey)}
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mt-1">
                      {t(post.bodyKey)}
                    </p>
                  </div>

                  {(post.likes !== undefined || post.comments !== undefined || post.link) && (
                    <div className="flex items-center justify-between gap-3 pt-2.5 border-t border-slate-100 text-xs text-slate-500">
                      <div className="flex items-center gap-4">
                        {post.likes !== undefined && (
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <Heart className="w-3.5 h-3.5 text-rose-500" />
                            {post.likes}
                          </span>
                        )}
                        {post.comments !== undefined && (
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <MessageCircle className="w-3.5 h-3.5 text-slate-400" />
                            {post.comments}
                          </span>
                        )}
                      </div>

                      {post.link && (
                        <a
                          href={post.link}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 font-bold text-blue-600 hover:underline"
                        >
                          <span>{t('ui.campus_pages_CareerTrackPage.open_post')}</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
