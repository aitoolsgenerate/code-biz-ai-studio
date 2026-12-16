import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Lock, Play, Sparkles } from 'lucide-react';
import heroIllustration from '../../assets/images/kids_python_hero_1797428693295.jpg';
import { PYTHON_LEVELS } from '../../data/pythonLevels';
import { NavPageId } from '../../types/platform';

interface HomePageProps {
  completedLevelIds: string[];
  unlockAllMode: boolean;
  onPlayLevel: (levelIndex: number) => void;
  onNavigate: (page: NavPageId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  completedLevelIds,
  unlockAllMode,
  onPlayLevel,
  onNavigate,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  const nextPlayableIndex = (() => {
    const firstUnsolved = PYTHON_LEVELS.findIndex((lvl) => !completedLevelIds.includes(lvl.id));
    return firstUnsolved === -1 ? 0 : firstUnsolved;
  })();

  const solvedCount = PYTHON_LEVELS.filter((l) => completedLevelIds.includes(l.id)).length;

  return (
    <div className="bg-[#081024] text-slate-100">
      {/* Hero Section */}
      <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-14 lg:px-10 lg:pt-14 lg:pb-16">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-semibold text-cyan-300">
                Learn Python Through Fun Interactive Games!
              </p>
              <h1
                className="font-display mt-3 text-balance font-extrabold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Play puzzle adventures, write real Python code, and master programming step by step.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300">
                Designed for kids and beginners. Guide your friendly robot explorer through 7
                interactive levels—moving forward, defining functions, collecting coins, pushing
                boxes, printing messages, and building bridges.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onPlayLevel(nextPlayableIndex)}
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition-colors hover:bg-emerald-300 whitespace-nowrap shrink-0"
              >
                <Play className="h-4 w-4 fill-current" />
                {solvedCount > 0 ? `Continue Level ${nextPlayableIndex + 1}` : 'Start Level 1'}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('coding-levels')}
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-[#0F1933] px-5 py-3.5 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                Explore All 7 Levels
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] overflow-hidden rounded-2xl border border-slate-800 bg-[#0F1933]">
              {!heroImgError ? (
                <img
                  src={heroIllustration}
                  alt="Cute coding robot explorer standing on colorful puzzle tiles with golden stars and wooden crates"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center bg-gradient-to-br from-[#0F1933] to-[#17284E] p-8 text-center">
                  <Sparkles className="h-10 w-10 text-cyan-300" />
                  <p className="mt-3 font-display text-lg font-bold text-white">
                    Coding for Kids Python Adventure
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* 4-Column Feature Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#0F1933] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5">
            <p className="font-mono text-xs text-cyan-300 tabular-nums">01 · Real Python</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Syntax-Highlighted Editor
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Kids write real Python commands like player.move_forward() and print().
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-xs text-emerald-300 tabular-nums">02 · 7 Game Levels</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Progressive Puzzle Maps
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              From Starting Out to functions, boxes, bridges, and a final mission.
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-xs text-amber-300 tabular-nums">03 · Instant Feedback</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Step-by-Step Animation
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Watch your robot turn, collect coins, and clear paths with helpful hints.
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-xs text-purple-300 tabular-nums">04 · Reward Certificate</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Python Explorer Award
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Finish Level 7 to unlock and download a personalized certificate.
            </p>
          </div>
        </div>
      </section>

      {/* 7-Level Adventure Map Preview */}
      <section className="border-t border-slate-800/80 bg-[#0B142B]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-cyan-300">7-Stage Curriculum</p>
              <h2 className="font-display mt-1.5 text-2xl font-bold text-white sm:text-3xl">
                Your Python Learning Adventure
              </h2>
            </div>
            <p className="font-mono text-xs text-slate-300 tabular-nums">
              {solvedCount} / {PYTHON_LEVELS.length} Levels Completed
            </p>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {PYTHON_LEVELS.map((lvl, idx) => {
              const solved = completedLevelIds.includes(lvl.id);
              const unlocked =
                unlockAllMode ||
                idx === 0 ||
                completedLevelIds.includes(PYTHON_LEVELS[idx - 1].id);
              return (
                <div
                  key={lvl.id}
                  className={`flex flex-col justify-between rounded-xl border p-5 ${
                    solved
                      ? 'border-emerald-500/40 bg-[#0E1E32]'
                      : unlocked
                        ? 'border-slate-700 bg-[#0F1933]'
                        : 'border-slate-800/70 bg-[#0A1124] opacity-85'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-mono text-cyan-300 tabular-nums">
                        Level {lvl.number}
                      </span>
                      {solved ? (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                      ) : !unlocked ? (
                        <Lock className="h-3.5 w-3.5 text-slate-500" />
                      ) : (
                        <span className="text-emerald-300">Unlocked</span>
                      )}
                    </div>
                    <h3 className="font-display mt-2.5 text-base font-bold text-white">
                      {lvl.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {lvl.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={!unlocked}
                    onClick={() => onPlayLevel(idx)}
                    className={`mt-5 w-full rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                      unlocked
                        ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                        : 'cursor-not-allowed border border-slate-800 bg-slate-900/50 text-slate-500'
                    }`}
                  >
                    {solved ? 'Play Again' : unlocked ? `Play Level ${lvl.number}` : 'Complete Previous'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
