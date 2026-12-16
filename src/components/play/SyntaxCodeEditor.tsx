import React, { useRef } from 'react';

interface SyntaxCodeEditorProps {
  value: string;
  activeLine: number | null;
  errorLine: number | null;
  onChange: (value: string) => void;
}

const KEYWORDS = new Set(['import', 'from', 'def', 'for', 'in', 'if', 'else', 'elif', 'return', 'pass']);
const BUILTINS = new Set(['print', 'range', 'player', 'move_forward', 'turn_left', 'turn_right', 'collect', 'push', 'build']);

const highlightLine = (line: string): React.ReactNode[] => {
  const commentIdx = (() => {
    let inSingle = false;
    let inDouble = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === "'" && !inDouble && line[i - 1] !== '\\') inSingle = !inSingle;
      else if (ch === '"' && !inSingle && line[i - 1] !== '\\') inDouble = !inDouble;
      else if (ch === '#' && !inSingle && !inDouble) return i;
    }
    return -1;
  })();

  const codePart = commentIdx >= 0 ? line.slice(0, commentIdx) : line;
  const commentPart = commentIdx >= 0 ? line.slice(commentIdx) : '';

  const tokens: React.ReactNode[] = [];
  const regex = /(".*?"|'.*?'|\b\d+\b|\b[a-zA-Z_][a-zA-Z0-9_]*\b)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = regex.exec(codePart)) !== null) {
    if (match.index > lastIndex) {
      tokens.push(
        <span key={`plain-${lastIndex}`} className="text-slate-200">
          {codePart.slice(lastIndex, match.index)}
        </span>
      );
    }

    const token = match[0];
    let cls = 'text-slate-100';
    if (token.startsWith('"') || token.startsWith("'")) {
      cls = 'text-emerald-300';
    } else if (/^\d+$/.test(token)) {
      cls = 'text-amber-300';
    } else if (KEYWORDS.has(token)) {
      cls = 'text-purple-300 font-semibold';
    } else if (BUILTINS.has(token)) {
      cls = 'text-cyan-300';
    }

    tokens.push(
      <span key={`tok-${match.index}`} className={cls}>
        {token}
      </span>
    );
    lastIndex = match.index + token.length;
  }

  if (lastIndex < codePart.length) {
    tokens.push(
      <span key={`tail-${lastIndex}`} className="text-slate-200">
        {codePart.slice(lastIndex)}
      </span>
    );
  }

  if (commentPart) {
    tokens.push(
      <span key="comment" className="italic text-slate-500">
        {commentPart}
      </span>
    );
  }

  return tokens.length > 0 ? tokens : [<span key="empty">&nbsp;</span>];
};

export const SyntaxCodeEditor: React.FC<SyntaxCodeEditorProps> = ({
  value,
  activeLine,
  errorLine,
  onChange,
}) => {
  const preRef = useRef<HTMLPreElement | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const lines = value.split('\n');
  const gutterCount = Math.max(lines.length, 10);

  const handleScroll = () => {
    if (preRef.current && textareaRef.current) {
      preRef.current.scrollTop = textareaRef.current.scrollTop;
      preRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const nextValue = value.slice(0, start) + '    ' + value.slice(end);
      onChange(nextValue);
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  return (
    <div className="relative flex min-h-[290px] bg-[#060D1E] font-mono text-[13px] leading-6">
      {/* Line Number Gutter */}
      <div
        aria-hidden="true"
        className="select-none border-r border-slate-800 bg-[#091229] px-3 py-4 text-right tabular-nums"
      >
        {Array.from({ length: gutterCount }).map((_, idx) => {
          const lineNum = idx + 1;
          const isErr = errorLine === lineNum;
          const isAct = activeLine === lineNum;
          return (
            <div
              key={lineNum}
              className={
                isErr
                  ? 'font-bold text-rose-400'
                  : isAct
                    ? 'font-bold text-cyan-300'
                    : 'text-slate-500'
              }
            >
              {lineNum}
            </div>
          );
        })}
      </div>

      {/* Synchronized Highlighted Layer + Editable Textarea */}
      <div className="relative flex-1 overflow-hidden">
        <pre
          ref={preRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden whitespace-pre p-4 font-mono text-[13px] leading-6"
          style={{ tabSize: 4 }}
        >
          {lines.map((ln, idx) => {
            const lineNum = idx + 1;
            const isAct = activeLine === lineNum;
            const isErr = errorLine === lineNum;
            return (
              <div
                key={lineNum}
                className={
                  isErr
                    ? 'bg-rose-500/15 -mx-4 px-4'
                    : isAct
                      ? 'bg-cyan-500/15 -mx-4 px-4'
                      : ''
                }
              >
                {highlightLine(ln)}
              </div>
            );
          })}
        </pre>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onScroll={handleScroll}
          onKeyDown={handleKeyDown}
          spellCheck={false}
          autoCapitalize="off"
          autoComplete="off"
          aria-label="Python code editor"
          className="relative z-10 min-h-[290px] w-full resize-none whitespace-pre bg-transparent p-4 font-mono text-[13px] leading-6 text-transparent caret-cyan-300 selection:bg-cyan-400/25 focus:outline-none"
          style={{ tabSize: 4 }}
        />
      </div>
    </div>
  );
};
