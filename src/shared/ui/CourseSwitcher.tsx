import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BookOpen, Check, ChevronDown, Search } from 'lucide-react';
import { useTranslation } from '../LanguageContext';

export interface CourseSwitcherOption {
  code: string;
  title: string;
  subtitle?: string;
}

interface CourseSwitcherProps {
  options: CourseSwitcherOption[];
  selectedCode: string;
  onSelect: (code: string) => void;
}

export const CourseSwitcher: React.FC<CourseSwitcherProps> = ({
  options,
  selectedCode,
  onSelect,
}) => {
  const { t } = useTranslation('faculty');
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  const selected = useMemo(
    () => options.find((o) => o.code === selectedCode) || options[0],
    [options, selectedCode]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return options;
    return options.filter(
      (o) =>
        o.title.toLowerCase().includes(q) ||
        o.code.toLowerCase().includes(q) ||
        (o.subtitle && o.subtitle.toLowerCase().includes(q))
    );
  }, [options, query]);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => searchInputRef.current?.focus(), 0);

    const handleOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!selected) return null;

  return (
    <div ref={containerRef} className="relative min-w-0 w-full lg:w-auto max-w-full">
      <button
        type="button"
        onClick={() => {
          setOpen((prev) => !prev);
          setQuery('');
        }}
        aria-expanded={open}
        aria-label={t('ui.faculty_pages_CourseWorkspacePage.switch_course')}
        className="group w-full lg:w-auto flex items-center justify-between lg:justify-start gap-2.5 px-2.5 py-1.5 rounded-xl border border-slate-200/90 bg-slate-50/60 hover:border-slate-300 hover:bg-slate-100/70 transition-all cursor-pointer text-left rtl:text-right max-w-full"
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-7 h-7 rounded-lg bg-blue-600 text-white flex items-center justify-center shrink-0">
            <BookOpen className="w-3.5 h-3.5" />
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs sm:text-sm font-bold text-slate-900 truncate max-w-[200px] sm:max-w-[240px] xl:max-w-[300px]">
                {selected.title}
              </span>
              <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-white border border-slate-200/80 text-slate-600 shrink-0">
                {selected.code}
              </span>
            </div>
            {selected.subtitle && (
              <p className="text-[10px] text-slate-500 truncate max-w-[240px] sm:max-w-[280px] xl:max-w-[340px]">
                {selected.subtitle}
              </p>
            )}
          </div>
        </div>

        <ChevronDown
          className={`w-4 h-4 text-slate-400 group-hover:text-slate-600 shrink-0 transition-transform ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="absolute left-0 rtl:left-auto rtl:right-0 mt-1.5 w-[320px] sm:w-[380px] max-w-[calc(100vw-2rem)] bg-white border border-slate-200 rounded-2xl shadow-xl z-40 overflow-hidden">
          {options.length > 3 && (
            <div className="p-2.5 border-b border-slate-100 bg-slate-50/60">
              <div className="relative">
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 rtl:left-auto rtl:right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('ui.faculty_pages_CourseWorkspacePage.search_courses')}
                  className="w-full h-8 pl-8 pr-3 rtl:pr-8 rtl:pl-3 bg-white border border-slate-200 rounded-lg text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>
          )}

          <div className="max-h-72 overflow-y-auto py-1.5 divide-y divide-slate-100/80">
            {filtered.length === 0 ? (
              <p className="px-4 py-6 text-center text-xs text-slate-400">
                {t('ui.faculty_pages_CourseWorkspacePage.no_courses_found')}
              </p>
            ) : (
              filtered.map((option) => {
                const active = option.code === selected.code;
                return (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => {
                      onSelect(option.code);
                      setOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-3 text-left rtl:text-right transition-colors cursor-pointer ${
                      active ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-xs sm:text-sm font-semibold truncate ${
                            active ? 'text-blue-700' : 'text-slate-900'
                          }`}
                        >
                          {option.title}
                        </span>
                        <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 shrink-0">
                          {option.code}
                        </span>
                      </div>
                      {option.subtitle && (
                        <p className="text-[11px] text-slate-500 truncate mt-0.5">
                          {option.subtitle}
                        </p>
                      )}
                    </div>
                    {active && <Check className="w-4 h-4 text-blue-600 shrink-0" />}
                  </button>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};

