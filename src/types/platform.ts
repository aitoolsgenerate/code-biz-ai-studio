export type NavPageId =
  | 'home'
  | 'learn-python'
  | 'coding-levels'
  | 'challenges'
  | 'my-progress'
  | 'about';

export interface PlayerProgress {
  completedLevelIds: string[];
  completedChallengeIds: string[];
  unlockAllMode: boolean;
  totalRuns: number;
  studentName: string;
}
