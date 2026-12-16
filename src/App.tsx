import { useEffect, useState } from 'react';
import { CodingForKidsPlay } from './components/play/CodingForKidsPlay';
import { HomePage } from './components/public/HomePage';
import { PublicFooter } from './components/public/PublicFooter';
import { PublicHeader } from './components/public/PublicHeader';
import { PublicSubPages } from './components/public/PublicSubPages';
import { WorkspaceShell } from './components/workspace/WorkspaceShell';
import {
  BillingCycle,
  CurrencyCode,
  PublicPageId,
  UserSession,
  WorkspaceSectionId,
} from './types/platform';

const SESSION_STORAGE_KEY = 'codebiz_stage1_session';

export default function App() {
  const [viewMode, setViewMode] = useState<'public' | 'workspace'>('public');
  const [publicPage, setPublicPage] = useState<PublicPageId>('home');
  const [workspaceSection, setWorkspaceSection] = useState<WorkspaceSectionId>('home');
  const [currency, setCurrency] = useState<CurrencyCode>('PKR');
  const [billingCycle, setBillingCycle] = useState<BillingCycle>('monthly');
  const [session, setSession] = useState<UserSession | null>(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as UserSession) : null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [publicPage, viewMode, workspaceSection]);

  const handleOpenWorkspace = (section: WorkspaceSectionId = 'home') => {
    setWorkspaceSection(section);
    setViewMode('workspace');
  };

  const handleNavigatePublic = (page: PublicPageId) => {
    setPublicPage(page);
    setViewMode('public');
  };

  const handleAuthenticate = (newSession: UserSession) => {
    setSession(newSession);
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(newSession));
    } catch {
      // ignore storage quota failures
    }
    setWorkspaceSection('home');
    setViewMode('workspace');
  };

  const handleSignOut = () => {
    setSession(null);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // ignore
    }
    setPublicPage('home');
    setViewMode('public');
  };

  if (viewMode === 'workspace') {
    return (
      <WorkspaceShell
        activeSection={workspaceSection}
        session={session}
        currency={currency}
        billingCycle={billingCycle}
        onSelectSection={setWorkspaceSection}
        onCurrencyChange={setCurrency}
        onBillingCycleChange={setBillingCycle}
        onReturnToWebsite={() => setViewMode('public')}
        onSignOut={handleSignOut}
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#060B18] text-slate-100">
      <PublicHeader
        activePage={publicPage}
        session={session}
        onNavigate={handleNavigatePublic}
        onOpenWorkspace={() => handleOpenWorkspace('home')}
      />

      <main className="flex-1">
        {publicPage === 'home' ? (
          <HomePage
            currency={currency}
            billingCycle={billingCycle}
            onCurrencyChange={setCurrency}
            onBillingCycleChange={setBillingCycle}
            onNavigatePublic={handleNavigatePublic}
            onOpenWorkspace={handleOpenWorkspace}
          />
        ) : publicPage === 'play' ? (
          <CodingForKidsPlay onOpenFullWorkspace={() => handleOpenWorkspace('learn-python')} />
        ) : (
          <PublicSubPages
            page={publicPage}
            currency={currency}
            billingCycle={billingCycle}
            onCurrencyChange={setCurrency}
            onBillingCycleChange={setBillingCycle}
            onNavigatePublic={handleNavigatePublic}
            onOpenWorkspace={handleOpenWorkspace}
            onAuthenticate={handleAuthenticate}
          />
        )}
      </main>

      <PublicFooter
        onNavigate={handleNavigatePublic}
        onOpenWorkspace={() => handleOpenWorkspace('home')}
      />
    </div>
  );
}
