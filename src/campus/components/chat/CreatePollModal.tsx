import React, { useState, useEffect, useRef } from 'react';
import { Poll } from '../../types/chat';
import { useTranslation } from '../../../shared/LanguageContext';
import { X, BarChart2, Plus, Trash2 } from 'lucide-react';

interface CreatePollModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCreatePoll: (poll: Omit<Poll, 'id'>) => void;
}

export const CreatePollModal: React.FC<CreatePollModalProps> = ({
  isOpen,
  onClose,
  onCreatePoll,
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const firstInputRef = useRef<HTMLInputElement>(null);

  const [question, setQuestion] = useState('');
  const [options, setOptions] = useState<string[]>(['', '']);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => firstInputRef.current?.focus(), 50);
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleAddOption = () => {
    if (options.length < 5) {
      setOptions([...options, '']);
    }
  };

  const handleRemoveOption = (index: number) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleOptionChange = (index: number, val: string) => {
    const updated = [...options];
    updated[index] = val;
    setOptions(updated);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validOptions = options.map((o) => o.trim()).filter(Boolean);
    if (!question.trim() || validOptions.length < 2) return;

    onCreatePoll({
      question: question.trim(),
      options: validOptions.map((text, idx) => ({
        id: `opt-${Date.now()}-${idx}`,
        text,
        votes: [],
      })),
    });

    setQuestion('');
    setOptions(['', '']);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-poll-title"
      className="fixed inset-0 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 z-50 animate-in fade-in duration-150"
    >
      <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-slate-200 relative text-slate-800">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-teal-50 text-teal-700 rounded-xl">
              <BarChart2 className="w-5 h-5" />
            </div>
            <div>
              <h3 id="create-poll-title" className="font-bold text-slate-900 text-base">
                {t('ui.campus_components_chat_CreatePollModal.create_group_poll')}
              </h3>
              <p className="text-xs text-slate-500">
                {t('ui.campus_components_chat_CreatePollModal.gather_quick_team_feedback_or_sc')}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('ui.campus_components_chat_CreatePollModal.close')}
            className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">
              {t('ui.campus_components_chat_CreatePollModal.poll_question')} <span className="text-rose-500">*</span>
            </label>
            <input
              ref={firstInputRef}
              type="text"
              required
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder={t('ui.campus_components_chat_CreatePollModal.e_g_when_should_we_hold_the_revi')}
              className="w-full p-2.5 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 font-medium"
            />
          </div>

          <div className="space-y-2">
            <label className="block font-bold text-slate-700">
              {t('ui.campus_components_chat_CreatePollModal.options_minimum_2')}
            </label>
            {options.map((opt, i) => (
              <div key={i} className="flex items-center gap-2">
                <input
                  type="text"
                  required
                  value={opt}
                  onChange={(e) => handleOptionChange(i, e.target.value)}
                  placeholder={`${t('ui.campus_components_chat_CreatePollModal.option')} ${i + 1}`}
                  className="flex-1 p-2 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:border-teal-500 font-medium"
                />
                {options.length > 2 && (
                  <button
                    type="button"
                    onClick={() => handleRemoveOption(i)}
                    className="p-2 text-slate-400 hover:text-rose-600 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                )}
              </div>
            ))}

            {options.length < 5 && (
              <button
                type="button"
                onClick={handleAddOption}
                className="flex items-center gap-1.5 text-xs text-teal-700 hover:text-teal-900 font-bold px-2 py-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>{t('ui.campus_components_chat_CreatePollModal.add_option')}</span>
              </button>
            )}
          </div>

          <div className="pt-3 border-t border-slate-100 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-bold cursor-pointer transition-colors"
            >
              {t('ui.campus_components_chat_CreatePollModal.cancel')}
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold cursor-pointer shadow-sm transition-all"
            >
              {t('ui.campus_components_chat_CreatePollModal.post_poll')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

