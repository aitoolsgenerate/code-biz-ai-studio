import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Lightbulb,
  Play,
  RotateCcw,
  StepForward,
  Terminal,
} from 'lucide-react';
import { PYTHON_LEVELS, PythonLevel } from '../../data/pythonLevels';
import {
  executePythonLevel,
  ExecutionSnapshot,
} from '../../lib/pythonPuzzleEngine';
import { playStepSound } from '../../lib/soundEffects';
import { PuzzleGridStage } from './PuzzleGridStage';

const COMPLETED_STORAGE_KEY = 'codebiz_python_completed_levels';

interface CodingForKidsPlayProps {
  onOpenFullWorkspace?: () => void;
}

export const CodingForKidsPlay: React.FC<CodingForKidsPlayProps> = ({
  onOpenFullWorkspace,
}) => {
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(0);
  const [codeByLevel, setCodeByLevel] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    PYTHON_LEVELS.forEach((lvl) => {
      initial[lvl.id] = lvl.starterCode;
    });
    return initial;
  });

  const [completedLevels, setCompletedLevels] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(COMPLETED_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [deckTab, setDeckTab] = useState<'instructions' | 'commands' | 'hint'>('instructions');
  const [speedMs, setSpeedMs] = useState(340);
  const [muted, setMuted] = useState(false);

  const currentLevel: PythonLevel = PYTHON_LEVELS[selectedLevelIdx];
  const currentCode = codeByLevel[currentLevel.id] ?? currentLevel.starterCode;

  const [snapshots, setSnapshots] = useState<ExecutionSnapshot[]>(() => [
    executePythonLevel(PYTHON_LEVELS[0], '').snapshots[0],
  ]);
  const [stepCursor, setStepCursor] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorBanner, setErrorBanner] = useState<{ line: number | null; msg: string } | null>(null);

  const timerRef = useRef<number | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const clearTimer = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const resetToInitialSnapshot = (lvl: PythonLevel) => {
    clearTimer();
    setIsPlaying(false);
    setErrorBanner(null);
    const initial = executePythonLevel(lvl, '').snapshots[0];
    setSnapshots([initial]);
    setStepCursor(0);
  };

  useEffect(() => {
    resetToInitialSnapshot(currentLevel);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLevelIdx]);

  useEffect(() => {
    if (!isPlaying) return;
    if (stepCursor >= snapshots.length - 1) {
      setIsPlaying(false);
      return;
    }

    timerRef.current = window.setTimeout(() => {
      const nextIdx = stepCursor + 1;
      const nextSnap = snapshots[nextIdx];
      setStepCursor(nextIdx);
      playStepSound(nextSnap.event, muted);

      if (nextSnap.event === 'win') {
        setCompletedLevels((prev) => {
          if (prev.includes(currentLevel.id)) return prev;
          const updated = [...prev, currentLevel.id];
          try {
            localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(updated));
          } catch {
            // ignore storage errors
          }
          return updated;
        });
      }
      if (nextSnap.event === 'error') {
        setErrorBanner({ line: nextSnap.line, msg: nextSnap.message });
      }
    }, speedMs);

    return () => clearTimer();
  }, [isPlaying, stepCursor, snapshots, speedMs, muted, currentLevel.id]);

  const handleRunCode = () => {
    clearTimer();
    setErrorBanner(null);
    const result = executePythonLevel(currentLevel, currentCode);
    setSnapshots(result.snapshots);
    setStepCursor(0);
    if (result.snapshots.length > 1) {
      setIsPlaying(true);
    } else if (result.errorMessage) {
      setErrorBanner({ line: result.errorLine, msg: result.errorMessage });
      playStepSound('error', muted);
    }
  };

  const handleStepOnce = () => {
    clearTimer();
    setIsPlaying(false);
    if (snapshots.length <= 1 || stepCursor === 0) {
      const result = executePythonLevel(currentLevel, currentCode);
      setSnapshots(result.snapshots);
      if (result.snapshots.length > 1) {
        const nextSnap = result.snapshots[1];
        setStepCursor(1);
        playStepSound(nextSnap.event, muted);
        if (nextSnap.event === 'error') {
          setErrorBanner({ line: nextSnap.line, msg: nextSnap.message });
        }
      }
      return;
    }

    if (stepCursor < snapshots.length - 1) {
      const nextIdx = stepCursor + 1;
      const nextSnap = snapshots[nextIdx];
      setStepCursor(nextIdx);
      playStepSound(nextSnap.event, muted);
      if (nextSnap.event === 'win') {
        setCompletedLevels((prev) =>
          prev.includes(currentLevel.id) ? prev : [...prev, currentLevel.id]
        );
      } else if (nextSnap.event === 'error') {
        setErrorBanner({ line: nextSnap.line, msg: nextSnap.message });
      }
    }
  };

  const handleResetCode = () => {
    setCodeByLevel((prev) => ({
      ...prev,
      [currentLevel.id]: currentLevel.starterCode,
    }));
    resetToInitialSnapshot(currentLevel);
  };

  const handleLoadSolution = () => {
    setCodeByLevel((prev) => ({
      ...prev,
      [currentLevel.id]: currentLevel.solutionCode,
    }));
    resetToInitialSnapshot(currentLevel);
  };

  const handleInsertSnippet = (snippet: string) => {
    const updated = currentCode.trimEnd() + '\n' + snippet + '\n';
    setCodeByLevel((prev) => ({
      ...prev,
      [currentLevel.id]: updated,
    }));
    textareaRef.current?.focus();
  };

  const handleEditorKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const target = e.currentTarget;
      const start = target.selectionStart;
      const end = target.selectionEnd;
      const updated = currentCode.slice(0, start) + '    ' + currentCode.slice(end);
      setCodeByLevel((prev) => ({ ...prev, [currentLevel.id]: updated }));
      window.requestAnimationFrame(() => {
        target.selectionStart = target.selectionEnd = start + 4;
      });
    }
  };

  const activeSnapshot = snapshots[stepCursor] ?? snapshots[0];
  const linesCount = Math.max(currentCode.split('\n').length, 10);

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-8 lg:px-10">
      {/* Chapter Header & 7-Level Progression Bar */}
      <div className="flex flex-col gap-5 border-b border-slate-800 pb-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-xs font-medium text-cyan-300">
              Coding for Kids · Chapter 1: Introduction to Python
            </p>
            <h1 className="font-display mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              {currentLevel.number}. {currentLevel.title}
            </h1>
            <p className="mt-1 text-sm text-slate-300">{currentLevel.subtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-slate-300 tabular-nums">
              Progress: {completedLevels.length} / {PYTHON_LEVELS.length} solved
            </span>
            {onOpenFullWorkspace && (
              <button
                type="button"
                onClick={onOpenFullWorkspace}
                className="rounded-lg border border-slate-700 bg-[#0B1328] px-3.5 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                Open SaaS Dashboard
              </button>
            )}
          </div>
        </div>

        {/* 7-Level Selector Strip */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {PYTHON_LEVELS.map((lvl, idx) => {
            const isActive = idx === selectedLevelIdx;
            const isSolved = completedLevels.includes(lvl.id);
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => setSelectedLevelIdx(idx)}
                className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'border-cyan-400 bg-cyan-500/15 text-cyan-200 font-semibold'
                    : isSolved
                      ? 'border-emerald-500/40 bg-emerald-950/25 text-emerald-300 hover:border-emerald-400/60'
                      : 'border-slate-800 bg-[#0B1328] text-slate-300 hover:border-slate-700 hover:text-white'
                }`}
              >
                {isSolved ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                    {lvl.number}.
                  </span>
                )}
                <span>{lvl.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split Sandbox: Stage (Left) + Code Editor & Console (Right) */}
      <div className="mt-6 grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Zone: Grid World + Guided Lesson Deck */}
        <div className="space-y-5 lg:col-span-7">
          <PuzzleGridStage
            level={currentLevel}
            snapshot={activeSnapshot}
            isPlaying={isPlaying}
            speedMs={speedMs}
            muted={muted}
            hasNextLevel={selectedLevelIdx < PYTHON_LEVELS.length - 1}
            onChangeSpeed={setSpeedMs}
            onToggleMute={() => setMuted((prev) => !prev)}
            onResetStage={() => resetToInitialSnapshot(currentLevel)}
            onNextLevel={() =>
              setSelectedLevelIdx((prev) => Math.min(prev + 1, PYTHON_LEVELS.length - 1))
            }
          />

          {/* Compact Lesson & Command Deck */}
          <div className="rounded-xl border border-slate-800 bg-[#0B1328]">
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-3">
              <div className="flex gap-1">
                {(
                  [
                    { id: 'instructions', label: 'Instructions' },
                    { id: 'commands', label: 'Commands' },
                    { id: 'hint', label: 'Hint' },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setDeckTab(tab.id)}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                      deckTab === tab.id
                        ? 'bg-slate-800 text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-400">{currentLevel.concept}</span>
            </div>

            <div className="p-5 text-sm text-slate-300">
              {deckTab === 'instructions' && (
                <ol className="space-y-2.5 text-xs leading-relaxed">
                  {currentLevel.instructions.map((step, idx) => (
                    <li key={step} className="flex items-start gap-2.5">
                      <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                        {idx + 1}.
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              )}

              {deckTab === 'commands' && (
                <div className="space-y-2">
                  <p className="text-xs text-slate-400">
                    Click any command below to append it to your Python script:
                  </p>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {currentLevel.commands.map((cmd) => (
                      <button
                        key={cmd.code}
                        type="button"
                        onClick={() => handleInsertSnippet(cmd.code)}
                        className="flex flex-col items-start rounded-lg border border-slate-800 bg-[#060B18] p-3 text-left transition-colors hover:border-cyan-500/50"
                      >
                        <code className="font-mono text-xs font-medium text-cyan-300">
                          {cmd.code}
                        </code>
                        <span className="mt-1 text-[11px] text-slate-400">{cmd.description}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {deckTab === 'hint' && (
                <div className="flex items-start gap-3 text-xs leading-relaxed text-amber-200">
                  <Lightbulb className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" />
                  <p>{currentLevel.hint}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Zone: Python Editor & Output Console */}
        <div className="flex flex-col gap-5 lg:col-span-5">
          <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0B1328]">
            {/* Editor Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-4 py-3">
              <span className="font-mono text-xs text-slate-300">
                main.py · Python 3 Sandbox
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleResetCode}
                  title="Reset code to starter template"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleStepOnce}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                >
                  <StepForward className="h-3.5 w-3.5" />
                  Step
                </button>
                <button
                  type="button"
                  onClick={handleRunCode}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-cyan-500 px-4 py-1.5 text-xs font-semibold text-slate-950 hover:bg-cyan-400 whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Run Code
                </button>
              </div>
            </div>

            {/* Line-Numbered Code Editor */}
            <div className="relative flex min-h-[300px] bg-[#050914] font-mono text-[13px] leading-6">
              <div
                aria-hidden="true"
                className="select-none border-r border-slate-800/80 bg-[#070C1A] px-3 py-4 text-right text-slate-500 tabular-nums"
              >
                {Array.from({ length: linesCount }).map((_, i) => {
                  const lineNum = i + 1;
                  const isActiveLine =
                    (isPlaying || stepCursor > 0) && activeSnapshot.line === lineNum;
                  return (
                    <div
                      key={lineNum}
                      className={
                        isActiveLine ? 'font-semibold text-cyan-300' : 'text-slate-600'
                      }
                    >
                      {lineNum}
                    </div>
                  );
                })}
              </div>

              <textarea
                ref={textareaRef}
                value={currentCode}
                onChange={(e) =>
                  setCodeByLevel((prev) => ({
                    ...prev,
                    [currentLevel.id]: e.target.value,
                  }))
                }
                onKeyDown={handleEditorKeyDown}
                spellCheck={false}
                aria-label="Python code editor"
                className="min-h-[300px] w-full resize-y bg-transparent p-4 font-mono text-[13px] leading-6 text-slate-100 focus:outline-none"
              />
            </div>

            <div className="flex items-center justify-between border-t border-slate-800 bg-[#080E1F] px-4 py-2.5 text-xs text-slate-400">
              <span>Zero API keys required · Runs locally</span>
              <button
                type="button"
                onClick={handleLoadSolution}
                className="text-purple-300 hover:text-purple-200 underline-offset-4 hover:underline"
              >
                Load example solution
              </button>
            </div>
          </div>

          {/* Output & Error Console */}
          <div className="rounded-xl border border-slate-800 bg-[#0B1328]">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                <Terminal className="h-4 w-4 text-cyan-300" />
                <span>Output Console</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                Step {stepCursor} / {Math.max(snapshots.length - 1, 0)}
              </span>
            </div>

            <div className="min-h-[130px] space-y-2 bg-[#050914] p-4 font-mono text-xs">
              {activeSnapshot.prints.length === 0 && !errorBanner && (
                <p className="text-slate-500">
                  # Program output from print() and runtime diagnostics appear here.
                </p>
              )}

              {activeSnapshot.prints.map((line, i) => (
                <div key={`${line}-${i}`} className="flex items-center gap-2 text-cyan-200">
                  <ChevronRight className="h-3.5 w-3.5 text-cyan-500 shrink-0" />
                  <span>{line}</span>
                </div>
              ))}

              {errorBanner && (
                <div className="mt-2 rounded-lg border border-rose-500/40 bg-rose-950/30 p-3 text-rose-200">
                  {errorBanner.line ? `Line ${errorBanner.line}: ` : ''}
                  {errorBanner.msg}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
