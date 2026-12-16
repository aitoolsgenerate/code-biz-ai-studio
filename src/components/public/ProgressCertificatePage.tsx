import React from 'react';
import { Award, CheckCircle2, Download, Lock, Printer, RotateCcw } from 'lucide-react';
import mascotIcon from '../../assets/images/kids_robot_mascot_1797428695305.jpg';
import { BONUS_CHALLENGES, PYTHON_LEVELS } from '../../data/pythonLevels';
import { PlayerProgress } from '../../types/platform';

interface ProgressCertificatePageProps {
  progress: PlayerProgress;
  onUpdateName: (name: string) => void;
  onPlayLevel: (levelIndex: number) => void;
  onRestartProgress: () => void;
}

export const ProgressCertificatePage: React.FC<ProgressCertificatePageProps> = ({
  progress,
  onUpdateName,
  onPlayLevel,
  onRestartProgress,
}) => {
  const solvedLevels = PYTHON_LEVELS.filter((l) =>
    progress.completedLevelIds.includes(l.id)
  ).length;
  const solvedChallenges = BONUS_CHALLENGES.filter((c) =>
    progress.completedChallengeIds.includes(c.id)
  ).length;

  const pct = Math.round((solvedLevels / PYTHON_LEVELS.length) * 100);
  const certificateUnlocked = progress.completedLevelIds.includes('intro-level7');

  const handleDownloadCertificate = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 980;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Background navy gradient
    const bg = ctx.createLinearGradient(0, 0, 1400, 980);
    bg.addColorStop(0, '#081024');
    bg.addColorStop(1, '#102046');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1400, 980);

    // Outer & inner border
    ctx.strokeStyle = '#22D3EE';
    ctx.lineWidth = 8;
    ctx.strokeRect(44, 44, 1312, 892);
    ctx.strokeStyle = '#FBBF24';
    ctx.lineWidth = 3;
    ctx.strokeRect(64, 64, 1272, 852);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#22D3EE';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('CODING FOR KIDS · PYTHON ADVENTURE', 700, 165);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 62px sans-serif';
    ctx.fillText('Certificate of Completion', 700, 260);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '28px sans-serif';
    ctx.fillText('This certifies that', 700, 350);

    ctx.fillStyle = '#FBBF24';
    ctx.font = 'bold 58px sans-serif';
    ctx.fillText(progress.studentName.trim() || 'Python Explorer', 700, 445);

    ctx.fillStyle = '#E2E8F0';
    ctx.font = '26px sans-serif';
    ctx.fillText(
      'has successfully completed all 7 Python Learning Levels including functions,',
      700,
      540
    );
    ctx.fillText(
      'item collection, object pushing, print output, bridge building, and the Final Mission.',
      700,
      584
    );

    ctx.fillStyle = '#34D399';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`Completed ${solvedLevels} / 7 Core Levels`, 700, 680);

    const today = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    ctx.fillStyle = '#94A3B8';
    ctx.font = '22px sans-serif';
    ctx.fillText(`Awarded on ${today} · Coding for Kids`, 700, 815);

    const link = document.createElement('a');
    link.download = `coding-for-kids-certificate.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  return (
    <section className="mx-auto max-w-[1440px] px-6 py-12 lg:px-10">
      <div className="flex flex-col gap-4 border-b border-slate-800 pb-8 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium text-cyan-300">Student Tracker</p>
          <h1 className="font-display mt-2 text-3xl font-bold text-white">My Progress</h1>
          <p className="mt-1.5 text-sm text-slate-300">
            Track your completed levels, bonus challenges, and unlock your Python Explorer
            Certificate.
          </p>
        </div>

        <button
          type="button"
          onClick={onRestartProgress}
          className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-[#0F1933] px-4 py-2 text-xs font-medium text-slate-300 hover:border-rose-500/50 hover:text-rose-200 self-start"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Restart All Progress
        </button>
      </div>

      {/* Metrics Summary Strip */}
      <div className="mt-8 grid grid-cols-1 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#0F1933] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
        <div className="p-6">
          <p className="text-xs text-slate-400">Overall Completion</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-cyan-300 tabular-nums">{pct}%</p>
        </div>
        <div className="p-6">
          <p className="text-xs text-slate-400">Core Levels Solved</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-white tabular-nums">
            {solvedLevels} / {PYTHON_LEVELS.length}
          </p>
        </div>
        <div className="p-6">
          <p className="text-xs text-slate-400">Bonus Challenges</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-emerald-300 tabular-nums">
            {solvedChallenges} / {BONUS_CHALLENGES.length}
          </p>
        </div>
        <div className="p-6">
          <p className="text-xs text-slate-400">Code Runs Executed</p>
          <p className="mt-1.5 font-mono text-2xl font-bold text-amber-300 tabular-nums">
            {progress.totalRuns}
          </p>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Level Checklist */}
        <div className="rounded-xl border border-slate-800 bg-[#0F1933] p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-white">Level Checklist</h2>
          <div className="mt-4 space-y-2.5">
            {PYTHON_LEVELS.map((lvl, idx) => {
              const solved = progress.completedLevelIds.includes(lvl.id);
              return (
                <div
                  key={lvl.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-slate-800 bg-[#081024] px-4 py-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {solved ? (
                      <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                    ) : (
                      <span className="font-mono text-xs text-slate-500 tabular-nums">
                        {lvl.number}.
                      </span>
                    )}
                    <span className="truncate text-sm text-slate-200">{lvl.title}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPlayLevel(idx)}
                    className="text-xs font-medium text-cyan-300 hover:underline shrink-0"
                  >
                    {solved ? 'Replay' : 'Play'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Personalized Certificate Card */}
        <div className="rounded-xl border border-slate-800 bg-[#0F1933] p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-lg font-bold text-white">
                Python Explorer Certificate
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Complete Level 7 – Apply What You&apos;ve Learned to unlock your certificate.
              </p>
            </div>

            {certificateUnlocked && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadCertificate}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-amber-400 px-3.5 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download PNG
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
                >
                  <Printer className="h-3.5 w-3.5" />
                  Print
                </button>
              </div>
            )}
          </div>

          <div className="mt-5">
            <label htmlFor="student-name" className="block text-xs font-medium text-slate-300">
              Student Name on Certificate
            </label>
            <input
              id="student-name"
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateName(e.target.value)}
              placeholder="Enter student name..."
              className="mt-1.5 w-full max-w-sm rounded-lg border border-slate-700 bg-[#081024] px-3.5 py-2 text-sm text-white focus:border-cyan-400 focus:outline-none"
            />
          </div>

          {/* Certificate Preview */}
          <div
            className={`mt-6 rounded-2xl border-2 p-8 text-center ${
              certificateUnlocked
                ? 'border-amber-400/70 bg-gradient-to-br from-[#0A1633] to-[#13254D]'
                : 'border-slate-800 bg-[#081024]'
            }`}
          >
            {certificateUnlocked ? (
              <div>
                <img
                  src={mascotIcon}
                  alt="Coding for Kids emblem"
                  referrerPolicy="no-referrer"
                  className="mx-auto h-14 w-14 rounded-full border-2 border-amber-400 object-cover"
                />
                <p className="mt-4 font-mono text-xs uppercase tracking-widest text-cyan-300">
                  Coding for Kids · Achievement Award
                </p>
                <h3 className="font-display mt-2 text-2xl font-extrabold text-white">
                  Certificate of Completion
                </h3>
                <p className="mt-3 text-xs text-slate-300">Proudly awarded to</p>
                <p className="font-display mt-1 text-2xl font-bold text-amber-300">
                  {progress.studentName.trim() || 'Python Explorer'}
                </p>
                <p className="mx-auto mt-3 max-w-md text-xs leading-relaxed text-slate-300">
                  For mastering sequential movement, Python functions, item collection, puzzle
                  pushing, screen printing, building objects, and completing Level 7.
                </p>
                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-emerald-300">
                  <Award className="h-4 w-4" />
                  <span>{solvedLevels} / 7 Levels Verified</span>
                </div>
              </div>
            ) : (
              <div className="py-10">
                <Lock className="mx-auto h-8 w-8 text-slate-500" />
                <p className="mt-3 font-display text-base font-semibold text-slate-200">
                  Certificate Locked
                </p>
                <p className="mx-auto mt-1 max-w-sm text-xs text-slate-400">
                  Solve Level 7 (&ldquo;Apply What You&apos;ve Learned&rdquo;) in Learn Python to
                  unlock your downloadable certificate.
                </p>
                <button
                  type="button"
                  onClick={() => onPlayLevel(PYTHON_LEVELS.length - 1)}
                  className="mt-5 rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
                >
                  Go to Level 7
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
