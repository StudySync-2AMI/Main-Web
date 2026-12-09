import React, { Suspense } from 'react';
import { Check, Copy, FileText, RotateCcw, Volume2 } from 'lucide-react';
import { lazyNamed } from '../../../app/routes/lazyNamed';
import { CopilotChatMessage } from '../../data/campusExtendedData';

const MarkdownRenderer = lazyNamed(
  () => import('../common/MarkdownRenderer'),
  'MarkdownRenderer'
);

interface CopilotMessageBubbleProps {
  message: CopilotChatMessage;
  isCopied: boolean;
  onCopy: (id: string, content: string) => void;
  onRetry: () => void;
  onOpenLightbox: (url: string) => void;
}

export const CopilotMessageBubble: React.FC<CopilotMessageBubbleProps> = React.memo(
  ({ message, isCopied, onCopy, onRetry, onOpenLightbox }) => {
    const isUser = message.role === 'user';

    return (
      <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
        <div
          className={`max-w-[92%] sm:max-w-[85%] rounded-2xl px-4 py-3 text-sm space-y-2.5 ${
            isUser
              ? 'bg-blue-600 text-white'
              : 'bg-white border border-slate-200 text-slate-800 shadow-2xs'
          }`}
        >
          {message.attachments && message.attachments.length > 0 && (
            <div className="space-y-2">
              {message.attachments.map((att) => {
                if (att.kind === 'image' && att.url) {
                  return (
                    <button
                      key={att.id}
                      type="button"
                      onClick={() => onOpenLightbox(att.url!)}
                      className="block overflow-hidden rounded-xl border border-white/20 cursor-pointer"
                    >
                      <img
                        src={att.url}
                        alt={att.name}
                        className="max-h-60 w-auto object-cover rounded-xl"
                      />
                    </button>
                  );
                }
                if (att.kind === 'audio') {
                  return (
                    <div
                      key={att.id}
                      className={`p-2 rounded-xl flex items-center gap-2 text-xs ${
                        isUser ? 'bg-blue-700/80 text-white' : 'bg-slate-100 text-slate-800'
                      }`}
                    >
                      <Volume2 className="w-4 h-4 shrink-0" />
                      {att.url ? (
                        <audio controls src={att.url} className="h-8 max-w-[240px]" />
                      ) : (
                        <span className="font-mono truncate">
                          {att.name} ({att.size})
                        </span>
                      )}
                    </div>
                  );
                }
                return (
                  <div
                    key={att.id}
                    className={`inline-flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-mono ${
                      isUser ? 'bg-blue-700/80 text-white' : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    <FileText className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate max-w-[200px]">{att.name}</span>
                    <span className="opacity-75">({att.size})</span>
                  </div>
                );
              })}
            </div>
          )}

          {isUser ? (
            <p className="whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
              {message.content}
            </p>
          ) : (
            <div className="prose prose-sm max-w-none text-xs sm:text-sm">
              <Suspense
                fallback={
                  <p className="whitespace-pre-wrap leading-relaxed text-xs sm:text-sm">
                    {message.content}
                  </p>
                }
              >
                <MarkdownRenderer content={message.content} />
              </Suspense>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mt-1 px-1 text-[11px] text-slate-400">
          <span>{message.timestamp}</span>
          {!isUser && (
            <>
              <button
                type="button"
                onClick={() => onCopy(message.id, message.content)}
                className="hover:text-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                {isCopied ? (
                  <Check className="w-3 h-3 text-emerald-600" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
                <span>{isCopied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={onRetry}
                className="hover:text-slate-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Retry</span>
              </button>
            </>
          )}
        </div>
      </div>
    );
  }
);

