import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Smile, Mic, X, FileText, Check, MicOff } from 'lucide-react';
import { useTranslation } from '../../../shared/LanguageContext';

export interface ReplyingTo {
  id: string;
  senderName: string;
  content: string;
}

interface MessageInputProps {
  onSendMessage: (text: string, attachmentName?: string, replyingTo?: ReplyingTo) => void;
  placeholder?: string;
  replyingTo?: ReplyingTo | null;
  onCancelReply?: () => void;
  prefillText?: string;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  onSendMessage,
  placeholder,
  replyingTo,
  onCancelReply,
  prefillText = '',
}) => {
  const { t, language } = useTranslation('campus');
  const isAr = language === 'ar';
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const [text, setText] = useState(prefillText);
  const [attachedFile, setAttachedFile] = useState<string | null>(null);
  const [showFilePicker, setShowFilePicker] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);

  useEffect(() => {
    if (prefillText) {
      setText(prefillText);
      textareaRef.current?.focus();
    }
  }, [prefillText]);

  useEffect(() => {
    if (replyingTo) {
      textareaRef.current?.focus();
    }
  }, [replyingTo]);

  // Voice note timer simulation
  useEffect(() => {
    let timer: any;
    if (isRecording) {
      timer = setInterval(() => setRecordSeconds((s) => s + 1), 1000);
    } else {
      setRecordSeconds(0);
    }
    return () => clearInterval(timer);
  }, [isRecording]);

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!text.trim() && !attachedFile) return;

    onSendMessage(text, attachedFile || undefined, replyingTo || undefined);
    setText('');
    setAttachedFile(null);
    if (onCancelReply) onCancelReply();
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    } else if (e.key === 'Escape' && replyingTo && onCancelReply) {
      onCancelReply();
    }
  };

  const sampleAttachments = [
    { name: 'Lecture_07_Dynamic_Programming.pdf', size: '3.4 MB', type: 'PDF Document' },
    { name: 'Operating_Systems_xv6_Lab3.zip', size: '1.2 MB', type: 'Code Archive' },
    { name: 'Midterm_Revision_CheatSheet.pdf', size: '840 KB', type: 'Study Summary' },
    { name: 'PyTorch_CNN_MNIST_Colab.ipynb', size: '450 KB', type: 'Jupyter Notebook' },
  ];

  const handlePickAttachment = (name: string) => {
    setAttachedFile(name);
    setShowFilePicker(false);
  };

  const handleSendVoiceNote = () => {
    setIsRecording(false);
    onSendMessage(`🎙️ [Audio Voice Note — 00:${recordSeconds < 10 ? '0' + recordSeconds : recordSeconds}]`, undefined, replyingTo || undefined);
    if (onCancelReply) onCancelReply();
  };

  return (
    <div className="bg-white border-t border-slate-200 relative">
      {/* Replying Banner */}
      {replyingTo && (
        <div className="px-4 py-2 bg-teal-50/80 border-b border-teal-100 flex items-center justify-between text-xs text-teal-900 animate-in slide-in-from-bottom-1">
          <div className="flex items-center gap-2 truncate">
            <span className="font-bold text-teal-700">
              {t('ui.campus_components_chat_MessageInput.replying_to')} {replyingTo.senderName}
            </span>
            <span className="text-teal-800/80 truncate max-w-md italic">"{replyingTo.content}"</span>
          </div>
          <button
            type="button"
            onClick={onCancelReply}
            aria-label={t('ui.campus_components_chat_MessageInput.cancel_reply')}
            className="p-1 text-teal-700 hover:text-rose-600 rounded-md cursor-pointer font-bold"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Attached file chip */}
      {attachedFile && (
        <div className="px-4 pt-2.5">
          <div className="flex items-center gap-2 bg-teal-50 border border-teal-200 text-teal-900 text-xs px-3 py-1.5 rounded-xl w-fit animate-in fade-in">
            <Paperclip className="w-3.5 h-3.5 text-teal-700" />
            <span className="font-bold">{attachedFile}</span>
            <button
              type="button"
              onClick={() => setAttachedFile(null)}
              aria-label={t('ui.campus_components_chat_MessageInput.remove_attachment')}
              className="ml-2 text-teal-600 hover:text-rose-600 font-bold cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* File Picker Popover */}
      {showFilePicker && (
        <div className="absolute bottom-16 left-4 rtl:left-auto rtl:right-4 bg-white border border-slate-200 rounded-2xl shadow-xl p-3 w-80 z-30 animate-in fade-in zoom-in-95">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <span className="text-xs font-bold text-slate-800">
              {t('ui.campus_components_chat_MessageInput.attach_study_material')}
            </span>
            <button
              type="button"
              onClick={() => setShowFilePicker(false)}
              className="text-slate-400 hover:text-slate-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="mt-2 space-y-1.5">
            {sampleAttachments.map((f, i) => (
              <button
                key={i}
                type="button"
                onClick={() => handlePickAttachment(f.name)}
                className="w-full text-left rtl:text-right p-2 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-200 flex items-center justify-between text-xs cursor-pointer group"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <FileText className="w-4 h-4 text-teal-600 shrink-0" />
                  <div className="truncate">
                    <p className="font-semibold text-slate-800 truncate">{f.name}</p>
                    <p className="text-[10px] text-slate-400">{f.size} • {f.type}</p>
                  </div>
                </div>
                <Check className="w-3.5 h-3.5 text-teal-600 opacity-0 group-hover:opacity-100 shrink-0" />
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Main Input Box */}
      <div className="p-3">
        {isRecording ? (
          /* Live Voice Recording UI */
          <div className="flex items-center justify-between bg-rose-50 border border-rose-200 rounded-2xl px-4 py-2.5 text-xs text-rose-800 animate-pulse">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-600 animate-ping" />
              <span className="font-bold">
                {t('ui.campus_components_chat_MessageInput.recording_voice_note')}
              </span>
              <span className="font-mono font-bold text-rose-900">
                00:{recordSeconds < 10 ? '0' + recordSeconds : recordSeconds}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsRecording(false)}
                className="px-3 py-1 bg-white hover:bg-slate-100 text-slate-700 font-bold rounded-lg border border-slate-200 cursor-pointer"
              >
                {t('ui.campus_components_chat_MessageInput.cancel')}
              </button>
              <button
                type="button"
                onClick={handleSendVoiceNote}
                className="px-3 py-1 bg-rose-600 hover:bg-rose-700 text-white font-bold rounded-lg cursor-pointer"
              >
                {t('ui.campus_components_chat_MessageInput.send_audio')}
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-end gap-2 bg-slate-50 border border-slate-300 rounded-2xl p-2 focus-within:border-teal-500 focus-within:ring-2 focus-within:ring-teal-100 transition-all">
            <button
              type="button"
              onClick={() => setShowFilePicker(!showFilePicker)}
              aria-label={t('ui.campus_components_chat_MessageInput.attach_file')}
              className="p-2 text-slate-500 hover:text-teal-600 hover:bg-slate-200/80 rounded-xl transition-colors cursor-pointer shrink-0"
              title={t('ui.campus_components_chat_MessageInput.attach_file_code')}
            >
              <Paperclip className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => setIsRecording(true)}
              aria-label={t('ui.campus_components_chat_MessageInput.record_voice_note')}
              className="p-2 text-slate-500 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors cursor-pointer shrink-0"
              title={t('ui.campus_components_chat_MessageInput.record_voice_note')}
            >
              <Mic className="w-4 h-4" />
            </button>

            <textarea
              ref={textareaRef}
              rows={1}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder || (t('ui.campus_components_chat_MessageInput.type_a_message_enter_to_send_shi'))}
              className="flex-1 bg-transparent text-xs text-slate-800 placeholder-slate-400 focus:outline-none resize-none py-1.5 px-1 max-h-32 min-h-[28px] leading-relaxed"
            />

            <button
              type="button"
              onClick={() => handleSubmit()}
              disabled={!text.trim() && !attachedFile}
              aria-label={t('ui.campus_components_chat_MessageInput.send_message')}
              className="p-2 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-all shadow-sm flex items-center justify-center cursor-pointer shrink-0"
              title={t('ui.campus_components_chat_MessageInput.send')}
            >
              <Send className="w-4 h-4 rtl:rotate-180" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
