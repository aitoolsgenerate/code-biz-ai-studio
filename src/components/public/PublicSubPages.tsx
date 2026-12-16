import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import {
  BUILD_STAGES,
  BUSINESS_INTAKE_FIELDS,
  CORE_CAPABILITIES,
  COURSE_TRACKS,
  IMAGE_FORMAT_PRESETS,
  PRICING_TIERS,
} from '../../data/platformCatalog';
import {
  BillingCycle,
  CurrencyCode,
  PublicPageId,
  UserRole,
  UserSession,
  WorkspaceSectionId,
} from '../../types/platform';

interface PublicSubPagesProps {
  page: Exclude<PublicPageId, 'home' | 'play'>;
  currency: CurrencyCode;
  billingCycle: BillingCycle;
  onCurrencyChange: (c: CurrencyCode) => void;
  onBillingCycleChange: (b: BillingCycle) => void;
  onNavigatePublic: (page: PublicPageId) => void;
  onOpenWorkspace: (section?: WorkspaceSectionId) => void;
  onAuthenticate: (session: UserSession) => void;
}

export const PublicSubPages: React.FC<PublicSubPagesProps> = ({
  page,
  currency,
  billingCycle,
  onCurrencyChange,
  onBillingCycleChange,
  onNavigatePublic,
  onOpenWorkspace,
  onAuthenticate,
}) => {
  // Auth state
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('student');
  const [authError, setAuthError] = useState('');

  // Contact page state
  const [contactSubject, setContactSubject] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactBody, setContactBody] = useState('');
  const [contactStatus, setContactStatus] = useState<'idle' | 'error' | 'sent'>('idle');

  const handleAuthSubmit = (e: React.FormEvent, mode: 'login' | 'register') => {
    e.preventDefault();
    setAuthError('');
    if (!email.includes('@') || password.length < 6) {
      setAuthError('Enter a valid email address and a password of at least 6 characters.');
      return;
    }
    if (mode === 'register' && !name.trim()) {
      setAuthError('Please enter your full name to create an account.');
      return;
    }

    const displayName =
      mode === 'register' ? name.trim() : email.split('@')[0].replace(/[._-]/g, ' ');

    onAuthenticate({
      id: `usr_${Date.now()}`,
      name: displayName,
      email: email.trim().toLowerCase(),
      role,
      planId: 'free',
      createdAt: new Date().toISOString(),
    });
  };

  if (page === 'about') {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
        <p className="text-sm font-medium text-cyan-300">About CodeBiz AI Studio</p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Built to make Python education and practical business marketing accessible without paid API barriers.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300">
          Many software tools lock basic learning or content creation behind expensive third-party
          API keys. CodeBiz AI Studio is architected so Python runs directly in the browser,
          marketing copy uses structured built-in templates first, and graphic templates export
          locally.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {BUILD_STAGES.map((item) => (
            <div
              key={item.stage}
              className="rounded-xl border border-slate-800 bg-[#0B1328] p-6"
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-cyan-300 tabular-nums">Stage {item.stage}</span>
                <span
                  className={
                    item.status === 'completed' ? 'text-emerald-400 font-medium' : 'text-slate-400'
                  }
                >
                  {item.status === 'completed' ? 'Active in Build' : 'Planned Milestone'}
                </span>
              </div>
              <h2 className="font-display mt-3 text-base font-semibold text-white">{item.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-slate-400">{item.scope}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'features') {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
        <p className="text-sm font-medium text-purple-300">Platform Capabilities</p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Everything required to teach Python, create marketing campaigns, and sell SaaS plans.
        </h1>

        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {CORE_CAPABILITIES.map((cap) => (
            <div
              key={cap.index}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1328] p-7"
            >
              <div>
                <span className="font-mono text-xs text-cyan-300 tabular-nums">{cap.index}.</span>
                <h2 className="font-display mt-3 text-xl font-semibold text-white">{cap.title}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{cap.summary}</p>
                <p className="mt-4 text-xs text-slate-400">{cap.detail}</p>
              </div>
              <div className="mt-6 border-t border-slate-800 pt-4">
                <button
                  type="button"
                  onClick={() => onOpenWorkspace(cap.targetSection)}
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200"
                >
                  Inspect inside workspace
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'courses') {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
        <p className="text-sm font-medium text-cyan-300">Python Courses</p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Structured Python tracks from first syntax to production backend services
        </h1>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {COURSE_TRACKS.map((track) => (
            <div
              key={track.id}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1328] p-7"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span className="font-medium text-cyan-300">{track.level}</span>
                  <span className="tabular-nums">
                    {track.lessonsCount} lessons · {track.durationHours}h
                  </span>
                </div>
                <h2 className="font-display mt-3 text-lg font-semibold text-white">
                  {track.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{track.summary}</p>
                <pre className="mt-5 overflow-x-auto rounded-lg border border-slate-800 bg-[#050914] p-3.5 font-mono text-xs text-cyan-200">
                  <code>{track.sampleCode}</code>
                </pre>
              </div>

              <button
                type="button"
                onClick={() => onOpenWorkspace('learn-python')}
                className="mt-6 w-full rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
              >
                Open Track in Workspace
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'business-tools') {
    return (
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
        <p className="text-sm font-medium text-purple-300">AI Business & Design Tools</p>
        <h1 className="font-display mt-3 max-w-3xl text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Written marketing packs and static promotional graphics without video bloat
        </h1>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          <div className="rounded-xl border border-slate-800 bg-[#0B1328] p-7">
            <h2 className="font-display text-xl font-semibold text-white">
              10-Field Business Content Studio
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Works immediately via a built-in marketing template engine, with optional external AI
              provider connection in Settings.
            </p>
            <ul className="mt-5 grid grid-cols-2 gap-2.5 text-xs text-slate-300">
              {BUSINESS_INTAKE_FIELDS.map((f) => (
                <li key={f} className="flex items-center gap-2">
                  <Check className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => onOpenWorkspace('ai-business-studio')}
              className="mt-6 rounded-lg bg-purple-500 px-4 py-2.5 text-sm font-semibold text-white hover:bg-purple-400"
            >
              Open AI Business Studio
            </button>
          </div>

          <div className="rounded-xl border border-slate-800 bg-[#0B1328] p-7">
            <h2 className="font-display text-xl font-semibold text-white">
              Static Promotional Graphic Designer
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Customize logos, contact details, fonts, and brand colors across standard social sizes
              and export PNG or JPG files.
            </p>
            <div className="mt-5 space-y-3">
              {IMAGE_FORMAT_PRESETS.map((p) => (
                <div
                  key={p.ratio}
                  className="flex items-center justify-between border-b border-slate-800 pb-2.5 text-xs"
                >
                  <span className="font-mono font-semibold text-cyan-300">{p.ratio}</span>
                  <span className="text-slate-300">{p.useCase}</span>
                  <span className="font-mono text-slate-400 tabular-nums">{p.dimensions}</span>
                </div>
              ))}
            </div>
            <button
              type="button"
              onClick={() => onOpenWorkspace('ai-image-generator')}
              className="mt-6 rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
            >
              Open Image Designer
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (page === 'pricing') {
    const formatPrice = (tier: (typeof PRICING_TIERS)[number]) => {
      if (currency === 'PKR') {
        const val = billingCycle === 'monthly' ? tier.monthlyPkr : tier.yearlyPkr;
        return val === 0 ? 'PKR 0' : `PKR ${val.toLocaleString('en-US')}`;
      }
      const val = billingCycle === 'monthly' ? tier.monthlyUsd : tier.yearlyUsd;
      return val === 0 ? '$0' : `$${val}`;
    };

    return (
      <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-cyan-300">Subscription Plans</p>
            <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Configurable for Pakistan and international billing
            </h1>
          </div>

          <div className="flex flex-wrap gap-3">
            <div className="inline-flex rounded-lg border border-slate-800 bg-[#0B1328] p-1">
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
            <div className="inline-flex rounded-lg border border-slate-800 bg-[#0B1328] p-1">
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

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`flex flex-col justify-between rounded-xl border p-7 ${
                tier.highlight
                  ? 'border-cyan-500/60 bg-[#0E1936]'
                  : 'border-slate-800 bg-[#0B1328]'
              }`}
            >
              <div>
                <h2 className="font-display text-lg font-semibold text-white">{tier.name}</h2>
                <p className="mt-1 text-xs text-slate-400">{tier.audience}</p>
                <div className="mt-6 flex items-baseline gap-2">
                  <span className="font-display text-3xl font-bold text-white tabular-nums">
                    {formatPrice(tier)}
                  </span>
                  <span className="text-xs text-slate-400">
                    / {billingCycle === 'monthly' ? 'month' : 'year'}
                  </span>
                </div>
                <div className="mt-6 space-y-3 border-t border-slate-800 pt-5">
                  {tier.limits.map((l) => (
                    <div key={l.label} className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">{l.label}</span>
                      <span className="font-medium text-slate-200 tabular-nums">{l.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <button
                type="button"
                onClick={() => onNavigatePublic('register')}
                className="mt-8 w-full rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
              >
                {tier.ctaLabel}
              </button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (page === 'contact') {
    return (
      <div className="mx-auto max-w-3xl px-6 py-16 lg:px-10">
        <p className="text-sm font-medium text-cyan-300">Contact</p>
        <h1 className="font-display mt-2 text-3xl font-bold tracking-tight text-white">
          Reach the CodeBiz AI Studio team
        </h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!contactSubject.trim() || !contactEmail.includes('@') || !contactBody.trim()) {
              setContactStatus('error');
              return;
            }
            setContactStatus('sent');
            setContactSubject('');
            setContactEmail('');
            setContactBody('');
          }}
          className="mt-8 space-y-5 rounded-xl border border-slate-800 bg-[#0B1328] p-7"
        >
          <div>
            <label htmlFor="c-email" className="block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <input
              id="c-email"
              type="email"
              value={contactEmail}
              onChange={(e) => setContactEmail(e.target.value)}
              placeholder="you@company.com"
              className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label htmlFor="c-subject" className="block text-xs font-medium text-slate-300">
              Subject
            </label>
            <input
              id="c-subject"
              type="text"
              value={contactSubject}
              onChange={(e) => setContactSubject(e.target.value)}
              placeholder="Academy onboarding or business plan inquiry"
              className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          <div>
            <label htmlFor="c-body" className="block text-xs font-medium text-slate-300">
              Message
            </label>
            <textarea
              id="c-body"
              rows={4}
              value={contactBody}
              onChange={(e) => setContactBody(e.target.value)}
              className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white"
            />
          </div>
          {contactStatus === 'error' && (
            <p className="text-xs text-rose-400">Please complete all fields with a valid email.</p>
          )}
          {contactStatus === 'sent' && (
            <p className="text-xs text-emerald-400">Message received. We will reply shortly.</p>
          )}
          <button
            type="submit"
            className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            Submit Message
          </button>
        </form>
      </div>
    );
  }

  // Login or Register
  const isRegister = page === 'register';
  return (
    <div className="mx-auto max-w-md px-6 py-16">
      <div className="rounded-xl border border-slate-800 bg-[#0B1328] p-7">
        <p className="text-xs font-medium text-cyan-300">
          {isRegister ? 'Create Account' : 'Account Access'}
        </p>
        <h1 className="font-display mt-2 text-2xl font-bold text-white">
          {isRegister ? 'Register for CodeBiz AI Studio' : 'Sign in to your workspace'}
        </h1>
        <p className="mt-1.5 text-xs text-slate-400">
          Stage 1 local session preview — full persistent database authentication arrives in Stage 7.
        </p>

        <form onSubmit={(e) => handleAuthSubmit(e, isRegister ? 'register' : 'login')} className="mt-6 space-y-4">
          {isRegister && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-medium text-slate-300">
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Hamza Tariq"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-medium text-slate-300">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@domain.com"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label htmlFor="auth-pass" className="block text-xs font-medium text-slate-300">
              Password
            </label>
            <input
              id="auth-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white"
            />
          </div>

          <div>
            <label htmlFor="auth-role" className="block text-xs font-medium text-slate-300">
              Workspace Role
            </label>
            <select
              id="auth-role"
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white"
            >
              <option value="student">Student</option>
              <option value="teacher">Teacher</option>
              <option value="business">Business Owner</option>
              <option value="admin">Owner / Admin</option>
            </select>
          </div>

          {authError && (
            <p className="text-xs text-rose-400" role="alert">
              {authError}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-lg bg-cyan-500 px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-cyan-400"
          >
            {isRegister ? 'Create Account & Open Studio' : 'Sign In & Open Studio'}
          </button>
        </form>

        <div className="mt-5 border-t border-slate-800 pt-4 text-center text-xs text-slate-400">
          {isRegister ? (
            <button
              type="button"
              onClick={() => onNavigatePublic('login')}
              className="text-cyan-300 hover:underline"
            >
              Already have an account? Sign in
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onNavigatePublic('register')}
              className="text-cyan-300 hover:underline"
            >
              Need an account? Register free
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
