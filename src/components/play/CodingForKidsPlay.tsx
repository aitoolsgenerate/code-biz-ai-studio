import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Eraser,
  Lightbulb,
  Lock,
  Play,
  RotateCcw,
  StepForward,
  Terminal,
  Unlock,
} from 'lucide-react';
import { BONUS_CHALLENGES, PYTHON_LEVELS, PythonLevel } from '../../data/pythonLevels';
import { executePythonLevel, ExecutionSnapshot } from '../../lib/pythonPuzzleEngine';
import { playStepSound } from '../../lib/soundEffects';
import { PuzzleGridStage } from './PuzzleGridStage';
import { SyntaxCodeEditor } from './SyntaxCodeEditor';

interface CodingForKidsPlayProps {
  levels?: PythonLevel[];
  initialLevelIndex?: number;
  completedIds: string[];
  unlockAllMode: boolean;
  isChallengeMode?: boolean;
  onToggleUnlockAll?: () => void;
  onLevelSolved: (levelId: string) => void;
  onCodeRun?: () => void;
  onRestartGame?: () => void;
  onOpenCertificate?: () => void;
}

export const CodingForKidsPlay: React.FC<CodingForKidsPlayProps> = ({
  levels = PYTHON_LEVELS,
  initialLevelIndex = 0,
  completedIds,
  unlockAllMode,
  isChallengeMode = false,
  onToggleUnlockAll,
  onLevelSolved,
  onCodeRun,
  onRestartGame,
  onOpenCertificate,
}) => {
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(initialLevelIndex);
  const [codeByLevel, setCodeByLevel] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    levels.forEach((lvl) => {
      initial[lvl.id] = lvl.starterCode;
    });
    return initial;
  });

  const [deckTab, setDeckTab] = useState<'objectives' | 'commands' | 'hint'>('objectives');
  const [speedMs, setSpeedMs] = useState(340);
  const [muted, setMuted] = useState(false);

  const safeIdx = Math.min(selectedLevelIdx, levels.length - 1);
  const currentLevel: PythonLevel = levels[safeIdx];
  const currentCode = codeByLevel[currentLevel.id] ?? currentLevel.starterCode;

  const [snapshots, setSnapshots] = useState<ExecutionSnapshot[]>(() => [
    executePythonLevel(currentLevel, '').snapshots[0],
  ]);
  const [stepCursor, setStepCursor] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [errorBanner, setErrorBanner] = useState<{ line: number | null; msg: string } | null>(null);

  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setSelectedLevelIdx(initialLevelIndex);
  }, [initialLevelIndex]);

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
  }, [safeIdx, currentLevel.id]);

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
        onLevelSolved(currentLevel.id);
      }
      if (nextSnap.event === 'error') {
        setErrorBanner({ line: nextSnap.line, msg: nextSnap.message });
      }
    }, speedMs);

    return () => clearTimer();
  }, [isPlaying, stepCursor, snapshots, speedMs, muted, currentLevel.id, onLevelSolved]);

  const isLevelUnlocked = (idx: number): boolean => {
    if (isChallengeMode || unlockAllMode || idx === 0) return true;
    const prevLevel = levels[idx - 1];
    return prevLevel ? completedIds.includes(prevLevel.id) : true;
  };

  const solvedCount = levels.filter((l) => completedIds.includes(l.id)).length;
  const progressPct = Math.round((solvedCount / levels.length) * 100);

  const handleRunCode = () => {
    clearTimer();
    setErrorBanner(null);
    onCodeRun?.();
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
        if (nextSnap.event === 'win') onLevelSolved(currentLevel.id);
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
      if (nextSnap.event === 'win') onLevelSolved(currentLevel.id);
      if (nextSnap.event === 'error') {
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

  const handleClearCode = () => {
    setCodeByLevel((prev) => ({
      ...prev,
      [currentLevel.id]: 'import player\n\n',
    }));
    resetToInitialSnapshot(currentLevel);
  };

  const handleInsertSnippet = (snippet: string) => {
    const updated = currentCode.trimEnd() + '\n' + snippet + '\n';
    setCodeByLevel((prev) => ({
      ...prev,
      [currentLevel.id]: updated,
    }));
  };

  const handleShowHint = () => {
    setDeckTab('hint');
  };

  const handleRestartAll = () => {
    setSelectedLevelIdx(0);
    const resetMap: Record<string, string> = {};
    levels.forEach((lvl) => {
      resetMap[lvl.id] = lvl.starterCode;
    });
    setCodeByLevel(resetMap);
    onRestartGame?.();
    resetToInitialSnapshot(levels[0]);
  };

  const activeSnapshot = snapshots[stepCursor] ?? snapshots[0];
  const activeEditorLine = isPlaying || stepCursor > 0 ? activeSnapshot.line : null;

  return (
    <section className="mx-auto max-w-[1440px] px-4 py-6 sm:px-6 lg:px-8">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
        {/* LEFT SIDEBAR: 7 Levels, Lock/Unlock State, Completion & Progress % */}
        <aside className="rounded-xl border border-slate-800 bg-[#0F1933] p-4 lg:col-span-3">
          <div className="border-b border-slate-800 pb-4">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-white">
                {isChallengeMode ? 'Bonus Challenges' : 'Python Adventure'}
              </span>
              <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                {progressPct}%
              </span>
            </div>

            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <p className="mt-2 text-xs text-slate-400 tabular-nums">
              {solvedCount} of {levels.length} {isChallengeMode ? 'challenges' : 'levels'} completed
            </p>
          </div>

          <nav aria-label="Coding levels" className="mt-4 space-y-1.5">
            {levels.map((lvl, idx) => {
              const unlocked = isLevelUnlocked(idx);
              const solved = completedIds.includes(lvl.id);
              const active = idx === safeIdx;
              return (
                <button
                  key={lvl.id}
                  type="button"
                  disabled={!unlocked}
                  onClick={() => setSelectedLevelIdx(idx)}
                  className={`flex w-full items-center justify-between gap-2 rounded-lg border px-3 py-2.5 text-left text-xs transition-colors ${
                    active
                      ? 'border-cyan-400 bg-cyan-500/15 text-white font-semibold'
                      : !unlocked
                        ? 'cursor-not-allowed border-slate-800/60 bg-[#0A1226] text-slate-500'
                        : solved
                          ? 'border-emerald-500/35 bg-emerald-950/25 text-emerald-200 hover:border-emerald-400/60'
                          : 'border-slate-800 bg-[#0B142C] text-slate-200 hover:border-slate-600'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate font-mono text-[10px] text-slate-400">{lvl.chapter}</p>
                    <p className="truncate text-xs">
                      {lvl.number}. {lvl.title}
                    </p>
                  </div>

                  {solved ? (
                    <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                  ) : !unlocked ? (
                    <Lock className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                  ) : (
                    <ChevronRight className="h-3.5 w-3.5 text-slate-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </nav>

          {!isChallengeMode && (
            <div className="mt-4 space-y-2 border-t border-slate-800 pt-4">
              {onToggleUnlockAll && (
                <button
                  type="button"
                  onClick={onToggleUnlockAll}
                  className="flex w-full items-center justify-center gap-2 rounded-lg border border-slate-700 bg-[#081024] px-3 py-2 text-xs font-medium text-slate-300 hover:border-slate-500 hover:text-white"
                >
                  {unlockAllMode ? (
                    <>
                      <Lock className="h-3.5 w-3.5 text-amber-300" />
                      Lock Sequential Mode
                    </>
                  ) : (
                    <>
                      <Unlock className="h-3.5 w-3.5 text-cyan-300" />
                      Unlock All 7 Levels
                    </>
                  )}
                </button>
              )}

              {onRestartGame && (
                <button
                  type="button"
                  onClick={handleRestartAll}
                  className="w-full rounded-lg border border-slate-800 px-3 py-2 text-xs text-slate-400 hover:bg-slate-800/60 hover:text-white"
                >
                  Restart Game
                </button>
              )}
            </div>
          )}
        </aside>

        {/* CENTER GAME AREA: Mission Title, 2D Grid Stage, Controls & Lesson Deck */}
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-xl border border-slate-800 bg-[#0F1933] px-5 py-4">
            <p className="text-xs font-medium text-cyan-300">
              {currentLevel.chapter} · {currentLevel.concept}
            </p>
            <h1 className="font-display mt-1 text-xl font-bold text-white sm:text-2xl">
              Level {currentLevel.number} – {currentLevel.title}
            </h1>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">{currentLevel.subtitle}</p>
          </div>

          <PuzzleGridStage
            level={currentLevel}
            snapshot={activeSnapshot}
            speedMs={speedMs}
            muted={muted}
            hasNextLevel={safeIdx < levels.length - 1}
            isFinalLevel={!isChallengeMode && safeIdx === levels.length - 1}
            onChangeSpeed={setSpeedMs}
            onToggleMute={() => setMuted((prev) => !prev)}
            onResetStage={() => resetToInitialSnapshot(currentLevel)}
            onNextLevel={() => setSelectedLevelIdx((prev) => Math.min(prev + 1, levels.length - 1))}
            onOpenCertificate={onOpenCertificate}
          />

          {/* Game Controls + Instructions / Commands / Hint Deck */}
          <div className="rounded-xl border border-slate-800 bg-[#0F1933]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
              <div className="flex gap-1">
                {(
                  [
                    { id: 'objectives', label: 'Instructions' },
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
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={handleShowHint}
                className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-300 hover:bg-amber-500/20"
              >
                <Lightbulb className="h-3.5 w-3.5" />
                Show Hint
              </button>
            </div>

            <div className="p-4 text-xs text-slate-300">
              {deckTab === 'objectives' && (
                <div className="space-y-3">
                  <div>
                    <p className="font-semibold text-white">Mission Objectives</p>
                    <ul className="mt-1.5 space-y-1">
                      {currentLevel.objectives.map((obj) => (
                        <li key={obj} className="flex items-center gap-2 text-slate-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 shrink-0" />
                          <span>{obj}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-slate-800 pt-3">
                    <p className="font-semibold text-white">How to Play</p>
                    <ol className="mt-1.5 space-y-1.5">
                      {currentLevel.instructions.map((step, i) => (
                        <li key={step} className="flex gap-2">
                          <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                            {i + 1}.
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>
              )}

              {deckTab === 'commands' && (
                <div className="grid gap-2 sm:grid-cols-2">
                  {currentLevel.commands.map((cmd) => (
                    <button
                      key={cmd.code}
                      type="button"
                      onClick={() => handleInsertSnippet(cmd.code)}
                      className="flex flex-col items-start rounded-lg border border-slate-800 bg-[#081024] p-2.5 text-left hover:border-cyan-400/60"
                    >
                      <code className="font-mono text-xs font-medium text-cyan-300">
                        {cmd.code}
                      </code>
                      <span className="mt-1 text-[11px] text-slate-400">{cmd.description}</span>
                    </button>
                  ))}
                </div>
              )}

              {deckTab === 'hint' && (
                <div className="flex items-start gap-2.5 leading-relaxed text-amber-200">
                  <Lightbulb className="mt-0.5 h-4 w-4 text-amber-400 shrink-0" />
                  <p>{currentLevel.hint}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* RIGHT ZONE: Syntax-Highlighted Python Editor & Output Console */}
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F1933]">
            {/* Editor Controls Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 px-4 py-3">
              <span className="font-mono text-xs font-medium text-slate-200">
                game_script.py
              </span>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleClearCode}
                  title="Clear editor"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <Eraser className="h-3.5 w-3.5" />
                  Clear
                </button>
                <button
                  type="button"
                  onClick={handleResetCode}
                  title="Reset level code"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:bg-slate-800 hover:text-white"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset
                </button>
                <button
                  type="button"
                  onClick={handleStepOnce}
                  title="Run one step"
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 px-2.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800"
                >
                  <StepForward className="h-3.5 w-3.5" />
                  Step
                </button>
                <button
                  type="button"
                  onClick={handleRunCode}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-1.5 text-xs font-bold text-slate-950 hover:bg-emerald-300 whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Run Code
                </button>
              </div>
            </div>

            <SyntaxCodeEditor
              value={currentCode}
              activeLine={activeEditorLine}
              errorLine={errorBanner?.line ?? null}
              onChange={(val) =>
                setCodeByLevel((prev) => ({
                  ...prev,
                  [currentLevel.id]: val,
                }))
              }
            />

            {/* Quick Insert Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800 bg-[#0A1226] px-4 py-2.5 text-xs">
              <div className="flex flex-wrap gap-1.5">
                {['player.move_forward()', 'player.turn_left()', 'player.turn_right()'].map(
                  (snippet) => (
                    <button
                      key={snippet}
                      type="button"
                      onClick={() => handleInsertSnippet(snippet)}
                      className="rounded border border-slate-700 bg-[#111D3B] px-2 py-1 font-mono text-[11px] text-cyan-300 hover:border-cyan-400"
                    >
                      + {snippet.replace('player.', '')}
                    </button>
                  )
                )}
              </div>
              <button
                type="button"
                onClick={() =>
                  setCodeByLevel((prev) => ({
                    ...prev,
                    [currentLevel.id]: currentLevel.solutionCode,
                  }))
                }
                className="text-[11px] text-purple-300 hover:underline"
              >
                Example Solution
              </button>
            </div>
          </div>

          {/* Output & Diagnostic Console */}
          <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0F1933]">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <div className="flex items-center gap-2 text-xs font-medium text-slate-200">
                <Terminal className="h-4 w-4 text-cyan-300" />
                <span>Console Output</span>
              </div>
              <span className="font-mono text-[11px] text-slate-400 tabular-nums">
                Step {stepCursor} / {Math.max(snapshots.length - 1, 0)}
              </span>
            </div>

            <div className="min-h-[130px] space-y-2 bg-[#060D1E] p-4 font-mono text-xs">
              {activeSnapshot.prints.length === 0 && !errorBanner && activeSnapshot.event !== 'win' && (
                <p className="text-slate-500">
                  # Output from print() and helpful tips appear here when you run your code.
                </p>
              )}

              {activeSnapshot.prints.map((line, i) => (
                <div key={`${line}-${i}`} className="flex items-center gap-2 text-emerald-300">
                  <ChevronRight className="h-3.5 w-3.5 text-emerald-400 shrink-0" />
                  <span>{line}</span>
                </div>
              ))}

              {errorBanner && (
                <div className="rounded-lg border border-rose-500/40 bg-rose-950/40 p-3 text-rose-200">
                  {errorBanner.line ? `Line ${errorBanner.line}: ` : ''}
                  {errorBanner.msg}
                </div>
              )}

              {activeSnapshot.event === 'win' && (
                <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/40 p-3 text-emerald-200">
                  Success! Level {currentLevel.number} completed.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export { BONUS_CHALLENGES };
