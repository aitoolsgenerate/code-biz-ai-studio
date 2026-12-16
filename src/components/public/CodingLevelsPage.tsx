import React from 'react';
import { CheckCircle2, Lock, Play, Unlock } from 'lucide-react';
import { PYTHON_LEVELS } from '../../data/pythonLevels';

interface CodingLevelsPageProps {
  completedLevelIds: string[];
  unlockAllMode: boolean;
  onToggleUnlockAll: () => void;
  onPlayLevel: (levelIndex: number) => void;
}

export const CodingLevelsPage: React.FC<CodingLevelsPageProps> = ({
  completedLevelIds,
  unlockAllMode,
  onToggleUnlockAll,
  onPlayLevel,
}) => {
  return (
    <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">Python Game Curriculum</p>
          <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white">
            Seven Python Learning Levels
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Progress from your very first line of Python to building bridges and solving multi-step
            missions to earn your certificate.
          </p>
        </div>

        <button
          type="button"
          onClick={onToggleUnlockAll}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1933] px-4 py-2 text-xs font-medium text-slate-200 hover:border-slate-500 self-start"
        >
          {unlockAllMode ? (
            <>
              <Lock className="h-3.5 w-3.5 text-amber-300" />
              Use Sequential Unlocking
            </>
          ) : (
            <>
              <Unlock className="h-3.5 w-3.5 text-cyan-300" />
              Unlock All 7 Levels
            </>
          )}
        </button>
      </div>

      <div className="mt-8 space-y-4">
        {PYTHON_LEVELS.map((lvl, idx) => {
          const solved = completedLevelIds.includes(lvl.id);
          const unlocked =
            unlockAllMode || idx === 0 || completedLevelIds.includes(PYTHON_LEVELS[idx - 1].id);

          return (
            <div
              key={lvl.id}
              className="flex flex-col justify-between gap-6 rounded-xl border border-slate-800 bg-[#0F1933] p-6 md:flex-row md:items-center"
            >
              <div className="max-w-3xl">
                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                  <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                    LEVEL {lvl.number}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lvl.concept}</span>
                  <span aria-hidden="true">·</span>
                  <span className={solved ? 'text-emerald-400 font-medium' : ''}>
                    {solved ? 'Completed' : unlocked ? 'Unlocked' : 'Locked'}
                  </span>
                </div>

                <h2 className="font-display mt-2 text-xl font-bold text-white">{lvl.title}</h2>
                <p className="mt-1.5 text-sm text-slate-300">{lvl.subtitle}</p>

                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1.5 text-xs text-slate-400">
                  {lvl.objectives.map((obj) => (
                    <li key={obj} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="shrink-0">
                <button
                  type="button"
                  disabled={!unlocked}
                  onClick={() => onPlayLevel(idx)}
                  className={`inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-xs font-bold transition-colors ${
                    unlocked
                      ? 'bg-emerald-400 text-slate-950 hover:bg-emerald-300'
                      : 'cursor-not-allowed border border-slate-800 bg-slate-900 text-slate-500'
                  }`}
                >
                  {unlocked ? <Play className="h-3.5 w-3.5 fill-current" /> : <Lock className="h-3.5 w-3.5" />}
                  {solved ? 'Replay Level' : unlocked ? `Start Level ${lvl.number}` : 'Locked'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
