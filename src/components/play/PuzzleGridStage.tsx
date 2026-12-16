import React from 'react';
import {
  Award,
  Box,
  CircleDollarSign,
  DoorOpen,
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
  speedMs: number;
  muted: boolean;
  hasNextLevel: boolean;
  isFinalLevel: boolean;
  onChangeSpeed: (ms: number) => void;
  onToggleMute: () => void;
  onResetStage: () => void;
  onNextLevel: () => void;
  onOpenCertificate?: () => void;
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
  isFinalLevel,
  onChangeSpeed,
  onToggleMute,
  onResetStage,
  onNextLevel,
  onOpenCertificate,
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
    <div className="flex flex-col overflow-hidden rounded-xl border border-slate-800 bg-[#0F1933]">
      {/* Stage Top HUD */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 bg-[#121F3E] px-5 py-3">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <span className="font-mono font-semibold text-cyan-300 tabular-nums">
            Level {level.number} / 7
          </span>
          {level.requiredItemsCount > 0 && (
            <span className="text-slate-300">
              Collected:{' '}
              <strong className="font-mono text-amber-300 tabular-nums">
                {snapshot.collectedIds.length}/{level.requiredItemsCount}
              </strong>
            </span>
          )}
          {level.requiredPrintKeyword && (
            <span className="text-slate-300">
              Laser Door:{' '}
              <strong className={snapshot.gateUnlocked ? 'text-emerald-400' : 'text-amber-300'}>
                {snapshot.gateUnlocked ? 'Unlocked' : 'Locked'}
              </strong>
            </span>
          )}
          {snapshot.woodCount > 0 && (
            <span className="text-slate-300">
              Timber:{' '}
              <strong className="font-mono text-amber-300 tabular-nums">
                {snapshot.woodCount}
              </strong>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-slate-700 bg-[#081024] p-0.5 text-xs">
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
                    ? 'bg-cyan-400 text-slate-950 font-semibold'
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
            aria-label={muted ? 'Unmute game sounds' : 'Mute game sounds'}
            className="rounded-lg border border-slate-700 bg-[#081024] p-1.5 text-slate-300 hover:text-white"
          >
            {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onResetStage}
            aria-label="Reset puzzle level"
            className="rounded-lg border border-slate-700 bg-[#081024] p-1.5 text-slate-300 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Colorful 2D Adventure Grid */}
      <div className="relative flex flex-col items-center justify-center bg-gradient-to-b from-[#0A1328] to-[#081024] p-5 sm:p-6">
        <div
          className="grid gap-1.5 rounded-2xl border-2 border-slate-700/80 bg-[#0E1B36] p-3 shadow-xl"
          style={{
            gridTemplateColumns: `repeat(${level.cols}, minmax(0, 1fr))`,
            width: '100%',
            maxWidth: `${Math.min(level.cols * 62, 540)}px`,
          }}
        >
          {level.grid.map((rowTiles, r) =>
            rowTiles.map((tile, c) => {
              const isPlayerHere = snapshot.playerRow === r && snapshot.playerCol === c;
              const bridgeHere = hasBridge(r, c);
              const crateHere = hasCrate(r, c);
              const itemHere = activeItemAt(r, c);
              const isCheckerAlt = (r + c) % 2 === 1;

              let tileClasses =
                'relative aspect-square rounded-xl flex items-center justify-center border transition-colors duration-150 ';

              if (tile === 'wall') {
                tileClasses += 'border-emerald-800/70 bg-emerald-950 text-emerald-400';
              } else if (tile === 'water' && !bridgeHere) {
                tileClasses += 'border-sky-600/70 bg-sky-900/75 text-sky-300';
              } else if (tile === 'water' && bridgeHere) {
                tileClasses += 'border-amber-600/80 bg-amber-800/50 text-amber-300';
              } else if (tile === 'pad') {
                tileClasses += crateHere
                  ? 'border-emerald-400 bg-emerald-900/50'
                  : 'border-purple-400/70 bg-purple-900/40';
              } else if (tile === 'gate') {
                tileClasses += snapshot.gateUnlocked
                  ? 'border-emerald-500/40 bg-emerald-950/30'
                  : 'border-amber-400/80 bg-amber-950/60 text-amber-300';
              } else if (tile === 'star') {
                tileClasses += 'border-amber-400/70 bg-amber-500/15';
              } else {
                tileClasses += isCheckerAlt
                  ? 'border-slate-700/70 bg-[#18294F]'
                  : 'border-slate-700/70 bg-[#1D315C]';
              }

              return (
                <div key={`${r}-${c}`} className={tileClasses}>
                  {tile === 'wall' && <Trees className="h-5 w-5 sm:h-6 sm:w-6" />}

                  {tile === 'water' && !bridgeHere && (
                    <Waves className="h-5 w-5 sm:h-6 sm:w-6 opacity-90" />
                  )}

                  {tile === 'water' && bridgeHere && (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-1 p-1.5">
                      <div className="h-1.5 w-full rounded bg-amber-400" />
                      <div className="h-1.5 w-full rounded bg-amber-500" />
                      <div className="h-1.5 w-full rounded bg-amber-400" />
                    </div>
                  )}

                  {tile === 'pad' && !crateHere && (
                    <div className="h-5 w-5 rounded-md border-2 border-dashed border-purple-300" />
                  )}

                  {tile === 'gate' && !isPlayerHere && (
                    <div className="flex flex-col items-center">
                      {snapshot.gateUnlocked ? (
                        <LockOpen className="h-4 w-4 text-emerald-400" />
                      ) : (
                        <Lock className="h-4 w-4 text-amber-300" />
                      )}
                    </div>
                  )}

                  {tile === 'star' && !isPlayerHere && (
                    <div className="flex flex-col items-center justify-center">
                      <DoorOpen className="h-5 w-5 text-amber-300 sm:h-6 sm:w-6" />
                      <Star className=" -mt-1.5 h-3.5 w-3.5 fill-amber-400 text-amber-300" />
                    </div>
                  )}

                  {itemHere && !isPlayerHere && (
                    itemHere.kind === 'gem' ? (
                      <Gem className="h-5 w-5 text-cyan-300 drop-shadow" />
                    ) : itemHere.kind === 'coin' ? (
                      <CircleDollarSign className="h-5 w-5 text-amber-300 drop-shadow" />
                    ) : (
                      <div className="flex flex-col items-center">
                        <div className="h-2 w-6 rounded-sm border border-amber-200/70 bg-amber-500" />
                        <div className="mt-0.5 h-2 w-5 rounded-sm border border-amber-200/70 bg-amber-600" />
                      </div>
                    )
                  )}

                  {crateHere && (
                    <div className="flex h-4/5 w-4/5 items-center justify-center rounded-lg border-2 border-amber-300/80 bg-amber-600 text-amber-100 shadow-md">
                      <Box className="h-4 w-4 sm:h-5 sm:w-5" />
                    </div>
                  )}

                  {/* Cute Cartoon Robot Explorer */}
                  {isPlayerHere && (
                    <div
                      className="z-10 flex h-[86%] w-[86%] items-center justify-center rounded-full border-2 border-white bg-gradient-to-b from-cyan-300 to-sky-500 text-slate-950 shadow-lg transition-transform duration-200"
                      style={{ transform: `rotate(${DIR_ROTATION[snapshot.playerDir]}deg)` }}
                      title={`Explorer Robot facing ${snapshot.playerDir}`}
                    >
                      <svg viewBox="0 0 32 32" className="h-6 w-6" aria-hidden="true">
                        {/* Direction pointer cap at top */}
                        <polygon points="16,2 22,10 10,10" fill="#0F172A" />
                        {/* Cute robot face */}
                        <rect x="7" y="10" width="18" height="14" rx="6" fill="#0F172A" />
                        <circle cx="12.5" cy="16" r="2" fill="#38BDF8" />
                        <circle cx="19.5" cy="16" r="2" fill="#38BDF8" />
                        <path
                          d="M12.5 20.5 Q16 22.8 19.5 20.5"
                          stroke="#38BDF8"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          fill="none"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Live Mission Feedback & Victory Controls */}
        <div
          className={`mt-4 w-full max-w-[540px] rounded-xl border px-4 py-3 text-xs ${
            isWin
              ? 'border-emerald-400/60 bg-emerald-950/50 text-emerald-100'
              : isError
                ? 'border-rose-500/60 bg-rose-950/50 text-rose-100'
                : 'border-slate-700 bg-[#111D3B] text-slate-200'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-medium">{snapshot.message}</span>

            {isWin && (
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={onResetStage}
                  className="rounded-lg border border-emerald-400/50 px-3 py-1.5 text-xs font-medium text-emerald-200 hover:bg-emerald-900/50"
                >
                  Replay
                </button>
                {hasNextLevel && (
                  <button
                    type="button"
                    onClick={onNextLevel}
                    className="rounded-lg bg-emerald-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-300"
                  >
                    Next Level
                  </button>
                )}
                {isFinalLevel && onOpenCertificate && (
                  <button
                    type="button"
                    onClick={onOpenCertificate}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-1.5 text-xs font-semibold text-slate-950 hover:bg-amber-300"
                  >
                    <Award className="h-3.5 w-3.5" />
                    View Certificate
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
