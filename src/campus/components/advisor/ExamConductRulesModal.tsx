import React, { useState } from 'react';
import { AlertTriangle, ShieldCheck, X } from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';
import { EXAM_CONDUCT_RULES } from '../../utils/bylawSolver';
import { ArchivalStampBadge } from '../../../shared/ui/AtelierPrimitives';

interface ExamConductRulesModalProps {
  onClose: () => void;
}

export const ExamConductRulesModal: React.FC<ExamConductRulesModalProps> = ({
  onClose,
}) => {
  const { t } = useTranslation('campus');
  const [filter, setFilter] = useState<'all' | 'critical'>('all');

  const visible =
    filter === 'critical'
      ? EXAM_CONDUCT_RULES.filter((r) => r.severity === 'critical')
      : EXAM_CONDUCT_RULES;

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 z-50">
      <div className="bg-white border border-slate-200 rounded-2xl max-w-2xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {t('ui.campus_components_Advisor.exam_rules_title')} ({EXAM_CONDUCT_RULES.length})
              </h3>
              <p className="text-[11px] text-slate-500">
                {t('ui.campus_components_Advisor.exam_rules_subtitle')}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1 text-slate-400 hover:text-slate-600 rounded cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-5 py-2.5 bg-slate-50 border-b border-slate-100 flex items-center gap-2 text-xs">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
              filter === 'all' ? 'bg-slate-900 text-white' : 'bg-white text-slate-600 border border-slate-200'
            }`}
          >
            {t('ui.campus_components_Vault.filter_all')} ({EXAM_CONDUCT_RULES.length})
          </button>
          <button
            type="button"
            onClick={() => setFilter('critical')}
            className={`px-3 py-1 rounded-lg font-semibold cursor-pointer ${
              filter === 'critical'
                ? 'bg-rose-600 text-white'
                : 'bg-white text-rose-700 border border-rose-200'
            }`}
          >
            {t('ui.campus_components_Advisor.critical_only')}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-2.5">
          {visible.map((rule) => (
            <div
              key={rule.rule_number}
              className={`p-3.5 rounded-xl border space-y-1 ${
                rule.severity === 'critical'
                  ? 'bg-rose-50/50 border-rose-200'
                  : 'bg-slate-50/70 border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                  {rule.severity === 'critical' && (
                    <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  )}
                  <span>
                    #{rule.rule_number} · {rule.short_title_ar}
                  </span>
                </span>
                <ArchivalStampBadge
                  label={rule.severity}
                  tone={rule.severity === 'critical' ? 'terracotta' : 'amber'}
                />
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">{rule.text_ar}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

