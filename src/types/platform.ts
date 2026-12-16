export type PublicPageId =
  | 'home'
  | 'play'
  | 'about'
  | 'features'
  | 'courses'
  | 'business-tools'
  | 'pricing'
  | 'contact'
  | 'login'
  | 'register';

export type WorkspaceSectionId =
  | 'home'
  | 'python-studio'
  | 'learn-python'
  | 'ai-business-studio'
  | 'ai-image-generator'
  | 'social-media-manager'
  | 'my-projects'
  | 'my-courses'
  | 'students'
  | 'teachers'
  | 'pricing'
  | 'settings'
  | 'admin-panel';

export type UserRole = 'student' | 'teacher' | 'business' | 'admin';

export type CurrencyCode = 'PKR' | 'USD';

export type BillingCycle = 'monthly' | 'yearly';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  planId: 'free' | 'pro' | 'academy';
  createdAt: string;
}

export interface PricingTier {
  id: 'free' | 'pro' | 'academy';
  name: string;
  audience: string;
  monthlyUsd: number;
  yearlyUsd: number;
  monthlyPkr: number;
  yearlyPkr: number;
  highlight?: boolean;
  limits: {
    label: string;
    value: string;
  }[];
  ctaLabel: string;
}

export interface CourseTrackSummary {
  id: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  summary: string;
  lessonsCount: number;
  exercisesCount: number;
  durationHours: number;
  sampleCode: string;
}

export interface WorkspaceNavItem {
  id: WorkspaceSectionId;
  label: string;
  group: 'Core' | 'Learning' | 'Business' | 'Platform';
  stage: number;
  summary: string;
  apiRequired: 'None (Local / Free Runtime)' | 'Optional External Key' | 'Optional Meta OAuth';
}

export interface BuildStageItem {
  stage: number;
  title: string;
  status: 'completed' | 'upcoming';
  scope: string;
}
