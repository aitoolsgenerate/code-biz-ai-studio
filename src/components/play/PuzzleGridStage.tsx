import React from 'react';
import {
  Box,
  Gem,
  Lock,
  LockOpen,
  RotateCcw,
  Star,
  Trees,
  Volume2,
  VolumeX,
  Waves,
} from 'lucide-react';
import { Direction, PythonLevel } from '../../data/pythonLevels';
import { ExecutionSnapshot } from '../../lib/pythonPuzzleEngine';

interface PuzzleGridStageProps {
  level: PythonLevel;
  snapshot: ExecutionSnapshot;
  isPlaying: boolean;
  speedMs: number;
  muted: boolean;
  hasNextLevel: boolean;
  onChangeSpeed: (ms: number) => void;
  onToggleMute: () => void;
  onResetStage: () => void;
  onNextLevel: () => void;
}

const DIR_ROTATION: Record<Direction, number> = {
  N: 0,
  E: 90,
  S: 180,
  W: 270,
};

export const PuzzleGridStage: React.FC<PuzzleGridStageProps> = ({
  level,
  snapshot,
  speedMs,
  muted,
  hasNextLevel,
  onChangeSpeed,
  onToggleMute,
  onResetStage,
  onNextLevel,
}) => {
  const isWin = snapshot.event === 'win';
  const isError = snapshot.event === 'error';

  const hasBridge = (r: number, c: number) =>
    snapshot.bridges.some((b) => b.row === r && b.col === c);

  const hasCrate = (r: number, c: number) =>
    snapshot.crates.some((cr) => cr.row === r && cr.col === c);

  const activeItemAt = (r: number, c: number) =>
    level.items.find(
      (it) => it.row === r && it.col === c && !snapshot.collectedIds.includes(it.id)
    );

  return (
    <div className="flex flex-col rounded-xl border border-slate-800 bg-[#0B1328]">
      {/* Stage Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="font-mono font-semibold text-cyan-300 tabular-nums">
            Level {level.number} / 7
          </span>
          <span className="text-slate-400">
            Items:{' '}
            <strong className="font-mono text-white tabular-nums">
              {snapshot.collectedIds.length}/{level.requiredItemsCount}
            </strong>
          </span>
          {level.requiredPrintKeyword && (
            <span className="text-slate-400">
              Gate:{' '}
              <strong
                className={
                  snapshot.gateUnlocked ? 'text-emerald-400' : 'text-amber-300'
                }
              >
                {snapshot.gateUnlocked ? 'Unlocked' : 'Locked'}
              </strong>
            </span>
          )}
          {snapshot.woodCount > 0 && (
            <span className="text-slate-400">
              Timber:{' '}
              <strong className="font-mono text-amber-300 tabular-nums">
                {snapshot.woodCount}
              </strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-800 bg-[#060B18] p-0.5 text-xs">
            {[
              { label: '1x', ms: 340 },
              { label: '2x', ms: 160 },
              { label: 'Fast', ms: 55 },
            ].map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => onChangeSpeed(opt.ms)}
                className={`rounded-md px-2.5 py-1 font-medium transition-colors ${
                  speedMs === opt.ms
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={muted ? 'Unmute sound effects' : 'Mute sound effects'}
            className="rounded-lg border border-slate-800 bg-[#060B18] p-1.5 text-slate-300 hover:text-white"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onResetStage}
            aria-label="Reset puzzle stage"
            className="rounded-lg border border-slate-800 bg-[#060B18] p-1.5 text-slate-300 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* 2D Grid Arena */}
      <div className="relative flex flex-col items-center justify-center bg-[#060B18] p-5 sm:p-7">
        <div
          className="grid gap-1.5 rounded-xl border border-slate-800 bg-[#091226] p-3 shadow-inner"
          style={{
            gridTemplateColumns: `repeat(${level.cols}, minmax(0, 1fr))`,
            width: '100%',
            maxWidth: `${Math.min(level.cols * 62, 560)}px`,
          }}
        >
          {level.grid.map((rowTiles, r) =>
            rowTiles.map((tile, c) => {
              const isPlayerHere = snapshot.playerRow === r && snapshot.playerCol === c;
              const bridgeHere = hasBridge(r, c);
              const crateHere = hasCrate(r, c);
              const itemHere = activeItemAt(r, c);

              let tileClasses =
                'relative aspect-square rounded-lg flex items-center justify-center border transition-colors duration-150 ';

              if (tile === 'wall') {
                tileClasses += 'border-emerald-950/80 bg-[#0D1E22] text-emerald-600/80';
              } else if (tile === 'water' && !bridgeHere) {
                tileClasses += 'border-sky-800/70 bg-sky-950/80 text-sky-400';
              } else if (tile === 'water' && bridgeHere) {
                tileClasses += 'border-amber-700/80 bg-amber-900/50 text-amber-300';
              } else if (tile === 'pad') {
                tileClasses += crateHere
                  ? 'border-emerald-500/80 bg-emerald-950/50'
                  : 'border-purple-500/50 bg-purple-950/30';
              } else if (tile === 'gate') {
                tileClasses += snapshot.gateUnlocked
                  ? 'border-emerald-500/40 bg-[#12203F]'
                  : 'border-amber-500/70 bg-amber-950/40 text-amber-300';
              } else if (tile === 'star') {
                tileClasses += 'border-cyan-400/50 bg-cyan-950/35';
              } else {
                tileClasses += 'border-slate-800/80 bg-[#111C38]';
              }

              return (
                <div key={`${r}-${c}`} className={tileClasses}>
                  {/* Wall / Forest Tree */}
                  {tile === 'wall' && <Trees className="h-5 w-5 sm:h-6 sm:w-6" />}

                  {/* Water or Built Bridge */}
                  {tile === 'water' && !bridgeHere && (
                    <Waves className="h-5 w-5 sm:h-6 sm:w-6 opacity-80" />
                  )}
                  {tile === 'water' && bridgeHere && (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-1.5">
                      <div className="h-1.5 w-full rounded bg-amber-500/80" />
                      <div className="h-1.5 w-full rounded bg-amber-600/80" />
                      <div className="h-1.5 w-full rounded bg-amber-500/80" />
                    </div>
                  )}

                  {/* Pressure Pad */}
                  {tile === 'pad' && !crateHere && (
                    <div className="h-5 w-5 rounded border-2 border-dashed border-purple-400/80" />
                  )}

                  {/* Laser Security Gate */}
                  {tile === 'gate' && !isPlayerHere && (
                    <div className="flex flex-col items-center">
                      {snapshot.gateUnlocked ? (
                        <LockOpen className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Lock className="h-4 w-4 text-amber-300" />
                      )}
                    </div>
                  )}

                  {/* Star Goal */}
                  {tile === 'star' && !isPlayerHere && (
                    <Star className="h-6 w-6 fill-amber-400 text-amber-300 drop-shadow" />
                  )}

                  {/* Collectible Gem or Timber */}
                  {itemHere && !isPlayerHere && (
                    itemHere.kind === 'gem' ? (
                      <Gem className="h-5 w-5 text-cyan-300 drop-shadow" />
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="h-2 w-6 rounded-sm bg-amber-500 border border-amber-300/60" />
                        <div className="mt-0.5 h-2 w-5 rounded-sm bg-amber-600 border border-amber-300/60" />
                      </div>
                    )
                  )}

                  {/* Pushable Crate */}
                  {crateHere && (
                    <div className="flex h-4/5 w-4/5 items-center justify-center rounded-md border border-amber-400/60 bg-amber-700/80 text-amber-100 shadow">
                      <Box className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  )}

                  {/* Explorer Robot Character */}
                  {isPlayerHere && (
                    <div
                      className="z-10 flex h-4/5 w-4/5 items-center justify-center rounded-full border-2 border-cyan-300 bg-cyan-500 text-slate-950 shadow-lg transition-transform duration-150"
                      style={{ transform: `rotate(${DIR_ROTATION[snapshot.playerDir]}deg)` }}
                      title={`Explorer facing ${snapshot.playerDir}`}
                    >
                      <svg
                        viewBox="0 0 24 24"
                        className="h-5 w-5"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M12 3l7 15-7-3.5L5 18l7-15z" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Status Bar directly beneath the grid */}
        <div
          className={`mt-4 w-full max-w-[560px] rounded-lg border px-4 py-2.5 text-xs ${
            isWin
              ? 'border-emerald-500/50 bg-emerald-950/40 text-emerald-200'
              : isError
                ? 'border-rose-500/50 bg-rose-950/40 text-rose-200'
                : 'border-slate-800 bg-[#0B1328] text-slate-300'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span>{snapshot.message}</span>
            {isWin && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onResetStage}
                  className="rounded border border-emerald-400/40 px-2.5 py-1 text-xs font-medium text-emerald-200 hover:bg-emerald-900/40"
                >
                  Replay
                </button>
                {hasNextLevel && (
                  <button
                    type="button"
                    onClick={onNextLevel}
                    className="rounded bg-emerald-400 px-3 py-1 text-xs font-semibold text-slate-950 hover:bg-emerald-300"
                  >
                    Next Level
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
