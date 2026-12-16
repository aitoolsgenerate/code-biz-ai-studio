import React, { useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  Briefcase,
  Code2,
  CreditCard,
  FolderKanban,
  GraduationCap,
  Home,
  Image as ImageIcon,
  LogOut,
  Menu,
  Settings,
  Share2,
  Shield,
  Users,
  X,
} from 'lucide-react';
import {
  BUILD_STAGES,
  BUSINESS_INTAKE_FIELDS,
  COURSE_TRACKS,
  IMAGE_FORMAT_PRESETS,
  PRICING_TIERS,
  WORKSPACE_NAV_ITEMS,
} from '../../data/platformCatalog';
import {
  BillingCycle,
  CurrencyCode,
  UserSession,
  WorkspaceSectionId,
} from '../../types/platform';

interface WorkspaceShellProps {
  activeSection: WorkspaceSectionId;
  session: UserSession | null;
  currency: CurrencyCode;
  billingCycle: BillingCycle;
  onSelectSection: (section: WorkspaceSectionId) => void;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  onReturnToWebsite: () => void;
  onSignOut: () => void;
}

const SECTION_ICONS: Record<WorkspaceSectionId, React.ComponentType<{ className?: string }>> = {
  home: Home,
  'python-studio': Code2,
  'learn-python': BookOpen,
  'ai-business-studio': Briefcase,
  'ai-image-generator': ImageIcon,
  'social-media-manager': Share2,
  'my-projects': FolderKanban,
  'my-courses': GraduationCap,
  students: Users,
  teachers: Users,
  pricing: CreditCard,
  settings: Settings,
  'admin-panel': Shield,
};

export const WorkspaceShell: React.FC<WorkspaceShellProps> = ({
  activeSection,
  session,
  currency,
  billingCycle,
  onSelectSection,
  onCurrencyChange,
  onBillingCycleChange,
  onReturnToWebsite,
  onSignOut,
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [externalAiEnabled, setExternalAiEnabled] = useState(false);

  const currentItem =
    WORKSPACE_NAV_ITEMS.find((item) => item.id === activeSection) ?? WORKSPACE_NAV_ITEMS[0];

  const handleNavClick = (id: WorkspaceSectionId) => {
    setSidebarOpen(false);
    onSelectSection(id);
  };

  const renderSectionBody = () => {
    if (activeSection === 'home') {
      return (
        <div className="space-y-8">
          <div className="rounded-xl border border-slate-800 bg-[#0B1328] p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-xs font-medium text-cyan-300">Stage 1 Architecture Active</p>
                <h1 className="font-display mt-1 text-2xl font-bold text-white">
                  Welcome{session ? `, ${session.name}` : ' to CodeBiz AI Studio'}
                </h1>
                <p className="mt-1.5 max-w-2xl text-sm text-slate-300">
                  Learn Python, Build AI Tools, Grow Your Business. All core modules are wired into
                  the platform shell and operate without requiring paid AI API keys.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectSection('python-studio')}
                  className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400 whitespace-nowrap shrink-0"
                >
                  Inspect Python Studio
                </button>
                <button
                  type="button"
                  onClick={() => onSelectSection('settings')}
                  className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  Workspace Settings
                </button>
              </div>
            </div>
          </div>

          {/* Summary Metrics Row */}
          <div className="grid grid-cols-1 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#0B1328] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
            <div className="p-5">
              <p className="text-xs text-slate-400">Account Role</p>
              <p className="mt-1 font-display text-lg font-semibold capitalize text-white">
                {session?.role ?? 'Guest Preview'}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-400">Workspace Modules</p>
              <p className="mt-1 font-mono text-lg font-semibold text-cyan-300 tabular-nums">
                13 / 13 Wired
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-400">Paid API Keys Required</p>
              <p className="mt-1 font-mono text-lg font-semibold text-emerald-400 tabular-nums">
                0 (Optional Only)
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs text-slate-400">Active Billing Currency</p>
              <p className="mt-1 font-mono text-lg font-semibold text-white tabular-nums">
                {currency} · {billingCycle}
              </p>
            </div>
          </div>

          {/* 10-Stage Build Roadmap Table */}
          <div className="rounded-xl border border-slate-800 bg-[#0B1328]">
            <div className="flex items-center justify-between border-b border-slate-800 px-6 py-4">
              <div>
                <h2 className="font-display text-base font-semibold text-white">
                  10-Stage Implementation Roadmap
                </h2>
                <p className="text-xs text-slate-400">
                  Stage 1 is complete. Follow-up stages build each studio incrementally.
                </p>
              </div>
              <span className="font-mono text-xs text-cyan-300 tabular-nums">1 / 10 Complete</span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-800 text-xs text-slate-400">
                    <th className="px-6 py-3 font-medium">Stage</th>
                    <th className="px-6 py-3 font-medium">Module Milestone</th>
                    <th className="px-6 py-3 font-medium">Scope</th>
                    <th className="px-6 py-3 text-right font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-xs">
                  {BUILD_STAGES.map((row) => (
                    <tr key={row.stage} className="hover:bg-slate-900/40">
                      <td className="px-6 py-3.5 font-mono text-slate-300 tabular-nums whitespace-nowrap">
                        Stage {row.stage}
                      </td>
                      <td className="px-6 py-3.5 font-medium text-white whitespace-nowrap">
                        {row.title}
                      </td>
                      <td className="px-6 py-3.5 text-slate-400">{row.scope}</td>
                      <td className="px-6 py-3.5 text-right whitespace-nowrap">
                        <span
                          className={
                            row.status === 'completed'
                              ? 'font-medium text-emerald-400'
                              : 'text-slate-400'
                          }
                        >
                          {row.status === 'completed' ? 'Completed' : 'Pending'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      );
    }

    if (activeSection === 'pricing') {
      return (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-[#0B1328] p-6">
            <div>
              <h1 className="font-display text-xl font-bold text-white">
                Subscription & Currency Configuration
              </h1>
              <p className="mt-1 text-xs text-slate-400">
                Switch between Pakistan (PKR) and International (USD) plans.
              </p>
            </div>
            <div className="flex gap-3">
              <div className="inline-flex rounded-lg border border-slate-800 bg-[#060B18] p-1">
                <button
                  type="button"
                  onClick={() => onCurrencyChange('PKR')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    currency === 'PKR' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-300'
                  }`}
                >
                  PKR
                </button>
                <button
                  type="button"
                  onClick={() => onCurrencyChange('USD')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    currency === 'USD' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-300'
                  }`}
                >
                  USD
                </button>
              </div>
              <div className="inline-flex rounded-lg border border-slate-800 bg-[#060B18] p-1">
                <button
                  type="button"
                  onClick={() => onBillingCycleChange('monthly')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    billingCycle === 'monthly' ? 'bg-slate-700 text-white' : 'text-slate-300'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => onBillingCycleChange('yearly')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                    billingCycle === 'yearly' ? 'bg-slate-700 text-white' : 'text-slate-300'
                  }`}
                >
                  Yearly
                </button>
              </div>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {PRICING_TIERS.map((tier) => {
              const amount =
                currency === 'PKR'
                  ? billingCycle === 'monthly'
                    ? `PKR ${tier.monthlyPkr.toLocaleString('en-US')}`
                    : `PKR ${tier.yearlyPkr.toLocaleString('en-US')}`
                  : billingCycle === 'monthly'
                    ? `$${tier.monthlyUsd}`
                    : `$${tier.yearlyUsd}`;

              return (
                <div
                  key={tier.id}
                  className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1328] p-6"
                >
                  <div>
                    <h2 className="font-display text-base font-semibold text-white">{tier.name}</h2>
                    <p className="mt-1 text-xs text-slate-400">{tier.audience}</p>
                    <p className="mt-4 font-display text-2xl font-bold text-cyan-300 tabular-nums">
                      {amount}
                      <span className="ml-1 text-xs font-normal text-slate-400">
                        / {billingCycle === 'monthly' ? 'mo' : 'yr'}
                      </span>
                    </p>
                    <div className="mt-5 space-y-2.5 border-t border-slate-800 pt-4 text-xs">
                      {tier.limits.map((l) => (
                        <div key={l.label} className="flex justify-between gap-2">
                          <span className="text-slate-400">{l.label}</span>
                          <span className="font-medium text-slate-200 tabular-nums">{l.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <p className="mt-6 text-xs text-slate-400">
                    Real payment gateway webhooks and invoice history are scheduled for Stage 8.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      );
    }

    if (activeSection === 'settings') {
      return (
        <div className="max-w-3xl space-y-6">
          <div className="rounded-xl border border-slate-800 bg-[#0B1328] p-6">
            <h1 className="font-display text-xl font-bold text-white">Workspace Settings</h1>
            <p className="mt-1 text-xs text-slate-400">
              Configure local preferences and keep optional external AI keys disabled unless needed.
            </p>

            <div className="mt-6 space-y-5 border-t border-slate-800 pt-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-sm font-medium text-white">Default Pricing Currency</p>
                  <p className="text-xs text-slate-400">
                    Display subscription plans in Pakistan Rupee (PKR) or US Dollar (USD).
                  </p>
                </div>
                <div className="inline-flex rounded-lg border border-slate-800 bg-[#060B18] p-1">
                  <button
                    type="button"
                    onClick={() => onCurrencyChange('PKR')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                      currency === 'PKR' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-300'
                    }`}
                  >
                    PKR
                  </button>
                  <button
                    type="button"
                    onClick={() => onCurrencyChange('USD')}
                    className={`rounded-md px-3 py-1.5 text-xs font-medium ${
                      currency === 'USD' ? 'bg-cyan-500 text-slate-950 font-semibold' : 'text-slate-300'
                    }`}
                  >
                    USD
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 border-t border-slate-800 pt-5">
                <div>
                  <p className="text-sm font-medium text-white">
                    Optional External AI Provider Integration
                  </p>
                  <p className="text-xs text-slate-400">
                    Disabled by default so the platform runs completely free without API keys.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setExternalAiEnabled((prev) => !prev)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
                    externalAiEnabled
                      ? 'bg-purple-500 text-white'
                      : 'border border-slate-700 bg-[#060B18] text-slate-300 hover:text-white'
                  }`}
                >
                  {externalAiEnabled ? 'Optional Mode: Enabled' : 'Disabled (Template Mode)'}
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    // Structured Stage 1 Blueprint View for Stages 2-8 Modules
    return (
      <div className="space-y-6">
        <div className="rounded-xl border border-slate-800 bg-[#0B1328] p-7">
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span className="font-mono text-cyan-300 tabular-nums">
              Scheduled Delivery · Stage {currentItem.stage}
            </span>
            <span>Credential Requirement: {currentItem.apiRequired}</span>
          </div>

          <h1 className="font-display mt-3 text-2xl font-bold text-white">{currentItem.label}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-300">
            {currentItem.summary}
          </p>

          {activeSection === 'ai-business-studio' && (
            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs font-semibold text-slate-200">
                Stage 4 Planned 10-Field Intake Schema
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
                {BUSINESS_INTAKE_FIELDS.map((f) => (
                  <div
                    key={f}
                    className="rounded-lg border border-slate-800 bg-[#060B18] px-3 py-2 text-xs text-slate-300"
                  >
                    {f}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeSection === 'ai-image-generator' && (
            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs font-semibold text-slate-200">
                Stage 5 Supported Canvas Formats (Static PNG/JPG Only — No Video)
              </p>
              <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {IMAGE_FORMAT_PRESETS.map((p) => (
                  <div
                    key={p.ratio}
                    className="rounded-lg border border-slate-800 bg-[#060B18] p-3.5 text-xs"
                  >
                    <p className="font-mono font-semibold text-purple-300">{p.ratio}</p>
                    <p className="mt-1 font-medium text-white">{p.useCase}</p>
                    <p className="mt-0.5 font-mono text-slate-400 tabular-nums">{p.dimensions}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {(activeSection === 'python-studio' || activeSection === 'learn-python') && (
            <div className="mt-6 border-t border-slate-800 pt-5">
              <p className="text-xs font-semibold text-slate-200">
                Stage 2–3 Curriculum & Pyodide Runtime Tracks
              </p>
              <div className="mt-3 grid gap-4 md:grid-cols-3">
                {COURSE_TRACKS.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-lg border border-slate-800 bg-[#060B18] p-4 text-xs"
                  >
                    <p className="font-medium text-cyan-300">{t.level}</p>
                    <p className="mt-1 font-display text-sm font-semibold text-white">{t.title}</p>
                    <p className="mt-2 font-mono text-slate-400 tabular-nums">
                      {t.lessonsCount} lessons · {t.exercisesCount} exercises
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-800 pt-5">
            <button
              type="button"
              onClick={() => onSelectSection('home')}
              className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Back to Workspace Home
            </button>
            <button
              type="button"
              onClick={onReturnToWebsite}
              className="rounded-lg border border-slate-700 px-4 py-2 text-xs font-medium text-slate-200 hover:bg-slate-800"
            >
              View Public Website
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="flex min-h-screen bg-[#060B18] text-slate-100">
      {/* Desktop Sidebar */}
      <aside className="hidden w-[260px] shrink-0 flex-col border-r border-slate-800 bg-[#080E1F] lg:flex">
        <div className="flex h-16 items-center border-b border-slate-800 px-6">
          <button
            type="button"
            onClick={onReturnToWebsite}
            className="font-display text-base font-bold tracking-tight text-white whitespace-nowrap"
          >
            CodeBiz AI Studio
          </button>
        </div>

        <nav aria-label="Workspace navigation" className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {WORKSPACE_NAV_ITEMS.map((item) => {
              const Icon = SECTION_ICONS[item.id];
              const isActive = item.id === activeSection;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors whitespace-nowrap ${
                      isActive
                        ? 'bg-cyan-500/15 font-semibold text-cyan-300'
                        : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-slate-800 p-4 text-xs text-slate-400">
          {session ? (
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <p className="truncate font-medium text-white">{session.name}</p>
                <p className="truncate capitalize text-slate-400">{session.role}</p>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                title="Sign out"
                aria-label="Sign out"
                className="rounded-md p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <p>Guest Workspace Preview</p>
          )}
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/60"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative flex w-[260px] flex-col border-r border-slate-800 bg-[#080E1F]">
            <div className="flex h-16 items-center justify-between border-b border-slate-800 px-5">
              <span className="font-display text-base font-bold text-white">
                CodeBiz AI Studio
              </span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="rounded-lg p-1.5 text-slate-300 hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              <ul className="space-y-1">
                {WORKSPACE_NAV_ITEMS.map((item) => {
                  const Icon = SECTION_ICONS[item.id];
                  const isActive = item.id === activeSection;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm ${
                          isActive
                            ? 'bg-cyan-500/15 font-semibold text-cyan-300'
                            : 'text-slate-300 hover:bg-slate-800/60'
                        }`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between gap-4 border-b border-slate-800 bg-[#060B18] px-6">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open workspace navigation"
              className="rounded-lg border border-slate-800 p-2 text-slate-300 hover:bg-slate-800 lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="flex items-center gap-2 text-sm truncate">
              <span className="text-slate-400">Workspace</span>
              <span className="text-slate-600">/</span>
              <span className="font-medium text-white truncate">{currentItem.label}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onReturnToWebsite}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-3.5 py-1.5 text-xs font-medium text-slate-200 hover:bg-slate-800 whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Public Website
            </button>
          </div>
        </header>

        <main className="flex-1 p-6 lg:p-8">{renderSectionBody()}</main>
      </div>
    </div>
  );
};
