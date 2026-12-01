import React from 'react';
import { ArrowRight, FlaskConical, Sparkles } from 'lucide-react';
import { useSharedLanguage } from '../../shared/LanguageContext';
import { UserRole } from '../../shared/RoleContext';
import { TEST_ROLES } from './rolePickerData';

interface QuickDemoPanelProps {
  onSelectPersona: (role: UserRole, studentPortal?: 'campus' | 'sis') => void;
}

export const QuickDemoPanel: React.FC<QuickDemoPanelProps> = ({ onSelectPersona }) => {
  const { language, t } = useSharedLanguage();
  const isAr = language === 'ar';

  return (
    <aside className="lg:col-span-5 space-y-4">
      <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-sm border border-slate-800 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-blue-500/20 border border-blue-400/30 flex items-center justify-center">
              <FlaskConical className="w-4 h-4 text-blue-300" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white leading-tight">
                {t('auth.sandbox.title')}
              </h2>
              <p className="text-[11px] text-slate-400 mt-0.5">{t('auth.sandbox.subtitle')}</p>
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider bg-white/10 text-slate-200 px-2.5 py-1 rounded-full border border-white/10">
            <Sparkles className="w-3 h-3 text-blue-300" />
            {t('auth.sandbox.demoBadge')}
          </span>
        </div>

        <div className="space-y-2.5">
          {TEST_ROLES.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPersona(item.role, item.studentPortal)}
                className="w-full p-3.5 rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/10 hover:border-blue-400/50 transition-all flex items-center justify-between gap-3 text-left rtl:text-right cursor-pointer group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-xl font-bold text-xs flex items-center justify-center shrink-0 shadow-xs ${item.avatarClass}`}
                  >
                    {item.initials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white group-hover:text-blue-200 truncate">
                        {isAr ? item.nameAr : item.name}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${item.pillClass}`}
                      >
                        {isAr ? item.roleTagAr : item.roleTag}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                      <Icon className="w-3.5 h-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">{isAr ? item.portalAr : item.portal}</span>
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-blue-300 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 transition-all shrink-0 rtl:rotate-180" />
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-slate-400 leading-relaxed pt-1 border-t border-white/10">
          {t('auth.sandbox.footer')}
        </p>
      </div>
    </aside>
  );
};

