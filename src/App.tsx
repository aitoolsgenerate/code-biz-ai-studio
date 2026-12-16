import { useEffect, useState } from 'react';
import { BONUS_CHALLENGES, CodingForKidsPlay } from './components/play/CodingForKidsPlay';
import { AboutPage } from './components/public/AboutPage';
import { CodingLevelsPage } from './components/public/CodingLevelsPage';
import { HomePage } from './components/public/HomePage';
import { ProgressCertificatePage } from './components/public/ProgressCertificatePage';
import { PublicFooter } from './components/public/PublicFooter';
import { PublicHeader } from './components/public/PublicHeader';
import { PYTHON_LEVELS } from './data/pythonLevels';
import { NavPageId, PlayerProgress } from './types/platform';

const PROGRESS_STORAGE_KEY = 'coding_for_kids_progress_v1';

const DEFAULT_PROGRESS: PlayerProgress = {
  completedLevelIds: [],
  completedChallengeIds: [],
  unlockAllMode: false,
  totalRuns: 0,
  studentName: 'Alex Explorer',
};

export default function App() {
  const [activePage, setActivePage] = useState<NavPageId>('home');
  const [selectedLevelIdx, setSelectedLevelIdx] = useState(0);
  const [progress, setProgress] = useState<PlayerProgress>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
      return saved ? { ...DEFAULT_PROGRESS, ...(JSON.parse(saved) as Partial<PlayerProgress>) } : DEFAULT_PROGRESS;
    } catch {
      return DEFAULT_PROGRESS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [activePage]);

  const handlePlayLevel = (idx: number) => {
    setSelectedLevelIdx(idx);
    setActivePage('learn-python');
  };

  const handleLevelSolved = (levelId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedLevelIds: prev.completedLevelIds.includes(levelId)
        ? prev.completedLevelIds
        : [...prev.completedLevelIds, levelId],
    }));
  };

  const handleChallengeSolved = (challengeId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedChallengeIds: prev.completedChallengeIds.includes(challengeId)
        ? prev.completedChallengeIds
        : [...prev.completedChallengeIds, challengeId],
    }));
  };

  const handleCodeRun = () => {
    setProgress((prev) => ({ ...prev, totalRuns: prev.totalRuns + 1 }));
  };

  const handleToggleUnlockAll = () => {
    setProgress((prev) => ({ ...prev, unlockAllMode: !prev.unlockAllMode }));
  };

  const handleRestartProgress = () => {
    setProgress((prev) => ({
      ...DEFAULT_PROGRESS,
      studentName: prev.studentName,
    }));
    setSelectedLevelIdx(0);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#081024] text-slate-100">
      <PublicHeader
        activePage={activePage}
        onNavigate={setActivePage}
        onStartPlaying={() => {
          const nextIdx = PYTHON_LEVELS.findIndex(
            (l) => !progress.completedLevelIds.includes(l.id)
          );
          handlePlayLevel(nextIdx === -1 ? 0 : nextIdx);
        }}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            completedLevelIds={progress.completedLevelIds}
            unlockAllMode={progress.unlockAllMode}
            onPlayLevel={handlePlayLevel}
            onNavigate={setActivePage}
          />
        )}

        {activePage === 'learn-python' && (
          <CodingForKidsPlay
            levels={PYTHON_LEVELS}
            initialLevelIndex={selectedLevelIdx}
            completedIds={progress.completedLevelIds}
            unlockAllMode={progress.unlockAllMode}
            onToggleUnlockAll={handleToggleUnlockAll}
            onLevelSolved={handleLevelSolved}
            onCodeRun={handleCodeRun}
            onRestartGame={handleRestartProgress}
            onOpenCertificate={() => setActivePage('my-progress')}
          />
        )}

        {activePage === 'coding-levels' && (
          <CodingLevelsPage
            completedLevelIds={progress.completedLevelIds}
            unlockAllMode={progress.unlockAllMode}
            onToggleUnlockAll={handleToggleUnlockAll}
            onPlayLevel={handlePlayLevel}
          />
        )}

        {activePage === 'challenges' && (
          <CodingForKidsPlay
            levels={BONUS_CHALLENGES}
            initialLevelIndex={0}
            completedIds={progress.completedChallengeIds}
            unlockAllMode={true}
            isChallengeMode={true}
            onLevelSolved={handleChallengeSolved}
            onCodeRun={handleCodeRun}
          />
        )}

        {activePage === 'my-progress' && (
          <ProgressCertificatePage
            progress={progress}
            onUpdateName={(studentName) => setProgress((prev) => ({ ...prev, studentName }))}
            onPlayLevel={handlePlayLevel}
            onRestartProgress={handleRestartProgress}
          />
        )}

        {activePage === 'about' && (
          <AboutPage onStartPlaying={() => handlePlayLevel(0)} />
        )}
      </main>

      <PublicFooter onNavigate={setActivePage} />
    </div>
  );
}
