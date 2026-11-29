import React, { useState, useMemo } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { Copy, Check } from 'lucide-react';

interface MarkdownRendererProps {
  content: string;
  className?: string;
}

/**
 * Normalizes common LLM LaTeX delimiters (\[...\] and \(...\)) into
 * remark-math compatible $$...$$ and $...$ delimiters while preserving code blocks.
 */
function normalizeMathDelimiters(text: string): string {
  // Split by fenced code blocks or inline code so we don't touch code snippets
  const parts = text.split(/(```[\s\S]*?```|`[^`\n]+`)/g);
  return parts
    .map((part, idx) => {
      // Odd indices are code blocks / inline code
      if (idx % 2 === 1) return part;
      return part
        .replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner) => `\n$$\n${inner.trim()}\n$$\n`)
        .replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner) => `$${inner}$`);
    })
    .join('');
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content, className = '' }) => {
  const [copiedCodeIndex, setCopiedCodeIndex] = useState<number | null>(null);

  const normalizedContent = useMemo(() => normalizeMathDelimiters(content), [content]);

  const handleCopyCode = (code: string, index: number) => {
    navigator.clipboard.writeText(code);
    setCopiedCodeIndex(index);
    setTimeout(() => setCopiedCodeIndex(null), 2000);
  };

  let codeBlockCounter = 0;

  return (
    <div className={`text-[13px] md:text-sm leading-relaxed text-slate-800 space-y-2 ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm, remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ node, ...props }) => (
            <h1 className="text-lg font-black text-slate-900 mt-4 mb-2 pb-1.5 border-b border-slate-200" {...props} />
          ),
          h2: ({ node, ...props }) => (
            <h2 className="text-base font-extrabold text-slate-900 mt-3.5 mb-1.5" {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 className="text-sm font-bold text-slate-900 mt-3 mb-1" {...props} />
          ),
          h4: ({ node, ...props }) => (
            <h4 className="text-xs font-bold uppercase tracking-wide text-slate-700 mt-2.5 mb-1" {...props} />
          ),
          p: ({ node, ...props }) => <p className="mb-2.5 leading-relaxed last:mb-0" {...props} />,
          strong: ({ node, ...props }) => <strong className="font-bold text-slate-950" {...props} />,
          em: ({ node, ...props }) => <em className="italic text-slate-700" {...props} />,
          del: ({ node, ...props }) => <del className="line-through text-slate-400" {...props} />,
          hr: ({ node, ...props }) => <hr className="my-4 border-slate-200" {...props} />,
          a: ({ node, ...props }) => (
            <a
              
              className="text-teal-700 font-semibold underline decoration-teal-400/60 hover:text-teal-900"
              {...props}
            />
          ),
          ul: ({ node, ...props }) => (
            <ul className="list-disc pl-5 rtl:pl-0 rtl:pr-5 mb-2.5 space-y-1" {...props} />
          ),
          ol: ({ node, ...props }) => (
            <ol className="list-decimal pl-5 rtl:pl-0 rtl:pr-5 mb-2.5 space-y-1" {...props} />
          ),
          li: ({ node, ...props }) => <li className="leading-relaxed" {...props} />,
          blockquote: ({ node, ...props }) => (
            <blockquote
              className="border-l-4 rtl:border-l-0 rtl:border-r-4 border-teal-500 bg-teal-50/70 text-slate-700 px-3.5 py-2.5 rounded-r-xl rtl:rounded-r-none rtl:rounded-l-xl my-3 text-xs md:text-[13px]"
              {...props}
            />
          ),
          table: ({ node, ...props }) => (
            <div className="overflow-x-auto my-3 border border-slate-200 rounded-xl shadow-2xs bg-white">
              <table className="w-full text-left rtl:text-right border-collapse text-xs" {...props} />
            </div>
          ),
          thead: ({ node, ...props }) => (
            <thead className="bg-slate-100 text-slate-900 font-bold border-b border-slate-200" {...props} />
          ),
          tbody: ({ node, ...props }) => <tbody className="divide-y divide-slate-100" {...props} />,
          th: ({ node, ...props }) => <th className="px-3 py-2 font-bold whitespace-nowrap" {...props} />,
          td: ({ node, ...props }) => <td className="px-3 py-2 text-slate-700" {...props} />,
          code: ({ node, className: codeClassName, children, ...props }: any) => {
            const match = /language-(\w+)/.exec(codeClassName || '');
            const isInline = !match && !String(children).includes('\n');

            if (isInline) {
              return (
                <code
                  className="bg-slate-100 text-teal-800 font-mono text-[12px] px-1.5 py-0.5 rounded-md border border-slate-200"
                  {...props}
                >
                  {children}
                </code>
              );
            }

            const codeString = String(children).replace(/\n$/, '');
            const lang = match ? match[1] : 'code';
            const blockIndex = codeBlockCounter++;

            return (
              <div className="my-3 rounded-xl overflow-hidden border border-slate-800 shadow-sm bg-slate-950 text-slate-100 text-xs font-mono" dir="ltr">
                <div className="px-3.5 py-1.5 bg-slate-900 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-400 select-none">
                  <span className="uppercase font-bold tracking-wider text-teal-400">{lang}</span>
                  <button
                    type="button"
                    onClick={() => handleCopyCode(codeString, blockIndex)}
                    className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer"
                  >
                    {copiedCodeIndex === blockIndex ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy code</span>
                      </>
                    )}
                  </button>
                </div>
                <div className="p-3.5 overflow-x-auto leading-relaxed">
                  <pre className="m-0 p-0 bg-transparent">
                    <code>{children}</code>
                  </pre>
                </div>
              </div>
            );
          },
        }}
      >
        {normalizedContent}
      </ReactMarkdown>
    </div>
  );
};
