import React, { useState } from 'react';
import { ArrowRight, Check, Code2, Image as ImageIcon, Layers, ShieldCheck } from 'lucide-react';
import {
  BUSINESS_INTAKE_FIELDS,
  BUSINESS_STUDIO_VISUAL_URL,
  CORE_CAPABILITIES,
  COURSE_TRACKS,
  HERO_VISUAL_URL,
  IMAGE_FORMAT_PRESETS,
  PRICING_TIERS,
  PYTHON_TRACK_VISUAL_URL,
} from '../../data/platformCatalog';
import {
  BillingCycle,
  CurrencyCode,
  PublicPageId,
  WorkspaceSectionId,
} from '../../types/platform';

interface HomePageProps {
  currency: CurrencyCode;
  billingCycle: BillingCycle;
  onCurrencyChange: (currency: CurrencyCode) => void;
  onBillingCycleChange: (cycle: BillingCycle) => void;
  onNavigatePublic: (page: PublicPageId) => void;
  onOpenWorkspace: (section?: WorkspaceSectionId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  currency,
  billingCycle,
  onCurrencyChange,
  onBillingCycleChange,
  onNavigatePublic,
  onOpenWorkspace,
}) => {
  const [showcaseMode, setShowcaseMode] = useState<'python' | 'business'>('python');
  const [selectedTrackId, setSelectedTrackId] = useState(COURSE_TRACKS[0].id);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [showcaseImgFailed, setShowcaseImgFailed] = useState(false);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactRole, setContactRole] = useState('Student');
  const [contactMessage, setContactMessage] = useState('');
  const [contactError, setContactError] = useState('');
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const selectedTrack =
    COURSE_TRACKS.find((track) => track.id === selectedTrackId) ?? COURSE_TRACKS[0];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactError('');
    if (!contactName.trim() || !contactEmail.includes('@') || !contactMessage.trim()) {
      setContactError('Please enter your name, a valid email address, and your message.');
      return;
    }
    setContactSubmitted(true);
    setContactName('');
    setContactEmail('');
    setContactMessage('');
  };

  const formatTierPrice = (tier: (typeof PRICING_TIERS)[number]) => {
    if (currency === 'PKR') {
      const val = billingCycle === 'monthly' ? tier.monthlyPkr : tier.yearlyPkr;
      return val === 0 ? 'PKR 0' : `PKR ${val.toLocaleString('en-US')}`;
    }
    const val = billingCycle === 'monthly' ? tier.monthlyUsd : tier.yearlyUsd;
    return val === 0 ? '$0' : `$${val}`;
  };

  return (
    <div className="bg-[#060B18] text-slate-100">
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-[1440px] px-6 pt-12 pb-16 lg:px-10 lg:pt-16 lg:pb-20">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm font-medium text-cyan-300">
                Learn Python, Build AI Tools, Grow Your Business.
              </p>
              <h1
                className="font-display mt-4 text-balance font-bold tracking-tight text-white"
                style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', lineHeight: 1.08 }}
              >
                Python learning, business marketing tools, and course commerce in one workspace.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300">
                CodeBiz AI Studio gives students, teachers, freelancers, and business owners a
                browser-sandboxed Python studio, a template-driven marketing copy and static graphic
                designer, and a SaaS course platform that starts immediately without paid API keys.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenWorkspace('home')}
                className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
              >
                Launch Workspace
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigatePublic('register')}
                className="rounded-lg border border-slate-700 bg-[#0B1328] px-5 py-3 text-sm font-medium text-slate-200 transition-colors hover:border-slate-500 hover:text-white whitespace-nowrap shrink-0"
              >
                Create Free Account
              </button>
              <button
                type="button"
                onClick={() => onNavigatePublic('login')}
                className="px-2 py-2 text-sm font-medium text-slate-300 underline-offset-4 hover:text-white hover:underline whitespace-nowrap shrink-0"
              >
                Sign in
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] overflow-hidden rounded-xl border border-slate-800 bg-[#0B1328]">
              {!heroImgFailed ? (
                <img
                  src={HERO_VISUAL_URL}
                  alt="CodeBiz AI Studio workspace displaying Python code alongside clean social campaign designs"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[320px] flex-col items-center justify-center bg-gradient-to-br from-[#0B1328] via-[#101C3B] to-[#060B18] p-8 text-center">
                  <Code2 className="h-10 w-10 text-cyan-400" />
                  <p className="mt-4 font-display text-lg font-semibold text-white">
                    CodeBiz AI Studio Workspace
                  </p>
                  <p className="mt-1 text-sm text-slate-400">
                    Python Runtime · Business Copy Engine · Graphic Designer
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Structural Strip */}
        <div className="mt-10 grid grid-cols-1 divide-y divide-slate-800 rounded-xl border border-slate-800 bg-[#0B1328] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          <div className="p-5">
            <p className="font-mono text-xs text-cyan-300 tabular-nums">01 · Browser Sandbox</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Zero-Install Python Execution
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Runs client-side in Pyodide without server compute costs or API keys.
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-xs text-purple-300 tabular-nums">02 · Offline-Ready</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              No Paid API Lock-In
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Built-in business copy templates and canvas ad designer work out of the box.
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-xs text-cyan-300 tabular-nums">03 · Static Visuals</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Copy & Image Formats Only
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              1:1, 4:5, 16:9, and 9:16 PNG/JPG ad exports. No video generation bloat.
            </p>
          </div>
          <div className="p-5">
            <p className="font-mono text-xs text-purple-300 tabular-nums">04 · SaaS Commerce</p>
            <p className="mt-1.5 font-display text-sm font-semibold text-white">
              Pakistan PKR & Global USD
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-400">
              Teacher courses, student seats, and subscription tiers ready to monetize.
            </p>
          </div>
        </div>
      </section>

      {/* 2. Core Platform Architecture (Asymmetric Bento Grid) */}
      <section className="border-t border-slate-800/80 bg-[#080E1F]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-purple-300">Platform Architecture</p>
            <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Four integrated studios engineered for education and local business growth
            </h2>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {CORE_CAPABILITIES.map((cap, idx) => {
              const spanClass =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5';
              return (
                <div
                  key={cap.index}
                  className={`${spanClass} flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1328] p-7 transition-colors hover:border-slate-700`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-medium text-cyan-300 tabular-nums">
                        {cap.index}.
                      </span>
                      <span className="text-xs text-slate-400">{cap.detail}</span>
                    </div>
                    <h3 className="font-display mt-4 text-xl font-semibold text-white">
                      {cap.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">{cap.summary}</p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800/80">
                    <button
                      type="button"
                      onClick={() => onOpenWorkspace(cap.targetSection)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300 hover:text-cyan-200 transition-colors"
                    >
                      Open module in workspace
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Interactive Mechanism Showcase: Python Studio vs Business Studio */}
      <section className="border-t border-slate-800/80 bg-[#060B18]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-cyan-300">Interactive Workflow Preview</p>
              <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Switch between curriculum coding tracks and business campaign design
              </h2>
            </div>

            <div className="inline-flex rounded-lg border border-slate-800 bg-[#0B1328] p-1 self-start">
              <button
                type="button"
                onClick={() => {
                  setShowcaseMode('python');
                  setShowcaseImgFailed(false);
                }}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showcaseMode === 'python'
                    ? 'bg-cyan-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                Python Learning Tracks
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowcaseMode('business');
                  setShowcaseImgFailed(false);
                }}
                className={`rounded-md px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  showcaseMode === 'business'
                    ? 'bg-purple-500 text-white font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                AI Business & Image Studio
              </button>
            </div>
          </div>

          {showcaseMode === 'python' ? (
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="overflow-hidden rounded-xl border border-slate-800 bg-[#0B1328] aspect-[4/3]">
                  {!showcaseImgFailed ? (
                    <img
                      src={PYTHON_TRACK_VISUAL_URL}
                      alt="Instructor and student reviewing Python code together on a laptop"
                      referrerPolicy="no-referrer"
                      onError={() => setShowcaseImgFailed(true)}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center p-6 text-slate-400">
                      <Code2 className="h-8 w-8 text-cyan-400" />
                    </div>
                  )}
                </div>

                <div className="flex flex-col gap-2">
                  {COURSE_TRACKS.map((track) => {
                    const active = track.id === selectedTrack.id;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setSelectedTrackId(track.id)}
                        className={`rounded-xl border p-4 text-left transition-colors ${
                          active
                            ? 'border-cyan-500/60 bg-[#0F1B38]'
                            : 'border-slate-800 bg-[#0B1328] hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between text-xs text-slate-400">
                          <span className="font-medium text-cyan-300">{track.level}</span>
                          <span className="tabular-nums">
                            {track.lessonsCount} lessons · {track.durationHours}h
                          </span>
                        </div>
                        <p className="mt-1 font-display text-sm font-semibold text-white">
                          {track.title}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1328] p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span>{selectedTrack.level} Curriculum Track</span>
                    <span className="tabular-nums">
                      {selectedTrack.lessonsCount} Lessons · {selectedTrack.exercisesCount} Exercises
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-semibold text-white">
                    {selectedTrack.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    {selectedTrack.summary}
                  </p>

                  <div className="mt-6 overflow-hidden rounded-lg border border-slate-800 bg-[#050914]">
                    <div className="flex items-center justify-between border-b border-slate-800 px-4 py-2.5 text-xs text-slate-400">
                      <span className="font-mono">lesson_preview.py</span>
                      <span>Sandboxed Browser Python</span>
                    </div>
                    <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-cyan-200">
                      <code>{selectedTrack.sampleCode}</code>
                    </pre>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                  <p className="text-xs text-slate-400">
                    Teachers can upload custom lessons, quizzes, and issue completion certificates.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenWorkspace('learn-python')}
                    className="rounded-lg bg-cyan-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-cyan-400 whitespace-nowrap shrink-0"
                  >
                    Open Learn Python
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-stretch">
              <div className="lg:col-span-5 overflow-hidden rounded-xl border border-slate-800 bg-[#0B1328]">
                {!showcaseImgFailed ? (
                  <img
                    src={BUSINESS_STUDIO_VISUAL_URL}
                    alt="Brand strategist workspace displaying campaign card layouts and color swatches"
                    referrerPolicy="no-referrer"
                    onError={() => setShowcaseImgFailed(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[280px] items-center justify-center p-6 text-slate-400">
                    <ImageIcon className="h-8 w-8 text-purple-400" />
                  </div>
                )}
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between rounded-xl border border-slate-800 bg-[#0B1328] p-7">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
                    <span>10-Field Structured Business Intake</span>
                    <span>Template Engine + Optional AI</span>
                  </div>
                  <h3 className="font-display mt-3 text-xl font-semibold text-white">
                    Structured marketing copy and static promotional graphics
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">
                    Capture business details once to generate localized Facebook & Instagram posts,
                    product descriptions, hashtags, CTAs, and export-ready static ad graphics.
                  </p>

                  <div className="mt-6 grid gap-6 sm:grid-cols-2">
                    <div>
                      <p className="text-xs font-semibold text-slate-200">Collected Inputs</p>
                      <ul className="mt-3 grid grid-cols-1 gap-1.5 text-xs text-slate-300">
                        {BUSINESS_INTAKE_FIELDS.map((field) => (
                          <li key={field} className="flex items-center gap-2">
                            <Check className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                            <span>{field}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-slate-200">
                        Graphic Canvas Sizes (PNG / JPG)
                      </p>
                      <div className="mt-3 space-y-2">
                        {IMAGE_FORMAT_PRESETS.map((preset) => (
                          <div
                            key={preset.ratio}
                            className="flex items-center justify-between border-b border-slate-800/80 pb-2 text-xs"
                          >
                            <span className="font-mono font-medium text-purple-300">
                              {preset.ratio}
                            </span>
                            <span className="text-slate-300">{preset.useCase}</span>
                            <span className="font-mono text-slate-400 tabular-nums">
                              {preset.dimensions}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-5">
                  <p className="text-xs text-slate-400">
                    Optional Meta OAuth & Graph API scheduling keeps account tokens secure.
                  </p>
                  <button
                    type="button"
                    onClick={() => onOpenWorkspace('ai-business-studio')}
                    className="rounded-lg bg-purple-500 px-4 py-2 text-xs font-semibold text-white hover:bg-purple-400 whitespace-nowrap shrink-0"
                  >
                    Open Business Studio
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 4. Subscription Pricing (PKR & USD Configurable) */}
      <section className="border-t border-slate-800/80 bg-[#080E1F]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-purple-300">SaaS Monetization</p>
              <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Transparent plans for Pakistan and international customers
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex rounded-lg border border-slate-800 bg-[#0B1328] p-1">
                <button
                  type="button"
                  onClick={() => onCurrencyChange('PKR')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    currency === 'PKR'
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Pakistan (PKR)
                </button>
                <button
                  type="button"
                  onClick={() => onCurrencyChange('USD')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    currency === 'USD'
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  International (USD)
                </button>
              </div>

              <div className="inline-flex rounded-lg border border-slate-800 bg-[#0B1328] p-1">
                <button
                  type="button"
                  onClick={() => onBillingCycleChange('monthly')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    billingCycle === 'monthly'
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => onBillingCycleChange('yearly')}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    billingCycle === 'yearly'
                      ? 'bg-slate-700 text-white'
                      : 'text-slate-300 hover:text-white'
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
                  <h3 className="font-display text-lg font-semibold text-white">{tier.name}</h3>
                  <p className="mt-1 text-xs text-slate-400">{tier.audience}</p>

                  <div className="mt-6 flex items-baseline gap-2">
                    <span className="font-display text-3xl font-bold text-white tabular-nums">
                      {formatTierPrice(tier)}
                    </span>
                    <span className="text-xs text-slate-400">
                      / {billingCycle === 'monthly' ? 'month' : 'year'}
                    </span>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-slate-800 pt-5">
                    {tier.limits.map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between gap-4 text-xs"
                      >
                        <span className="text-slate-400">{item.label}</span>
                        <span className="font-medium text-slate-200 tabular-nums text-right">
                          {item.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigatePublic('register')}
                  className={`mt-8 w-full rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${
                    tier.highlight
                      ? 'bg-cyan-500 text-slate-950 hover:bg-cyan-400'
                      : 'border border-slate-700 bg-slate-900 text-white hover:bg-slate-800'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Contact & Platform Readiness */}
      <section className="border-t border-slate-800/80 bg-[#060B18]">
        <div className="mx-auto max-w-[1440px] px-6 py-16 lg:px-10 lg:py-20">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-cyan-300">Talk With Our Team</p>
              <h2 className="font-display mt-2 text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Set up a training academy or business workspace
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                Have questions about teacher cohort onboarding, Pakistan local payment methods, or
                optional external AI and Meta integrations? Send a message below.
              </p>

              <div className="mt-8 space-y-4 border-t border-slate-800 pt-6 text-sm text-slate-300">
                <div className="flex items-start gap-3">
                  <ShieldCheck className="mt-0.5 h-4 w-4 text-cyan-400 shrink-0" />
                  <span>
                    Starts immediately without Gemini or OpenAI API keys. External providers remain
                    strictly optional.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Layers className="mt-0.5 h-4 w-4 text-purple-400 shrink-0" />
                  <span>
                    GitHub Pages frontend deployment and modular FastAPI backend architecture ready
                    for scale.
                  </span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <form
                onSubmit={handleContactSubmit}
                className="rounded-xl border border-slate-800 bg-[#0B1328] p-7"
              >
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="home-name" className="block text-xs font-medium text-slate-300">
                      Full Name
                    </label>
                    <input
                      id="home-name"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Ayesha Khan"
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="home-email"
                      className="block text-xs font-medium text-slate-300"
                    >
                      Email Address
                    </label>
                    <input
                      id="home-email"
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="ayesha@example.com"
                      className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                    />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="home-role" className="block text-xs font-medium text-slate-300">
                    Primary Use Case
                  </label>
                  <select
                    id="home-role"
                    value={contactRole}
                    onChange={(e) => setContactRole(e.target.value)}
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white focus:border-cyan-400 focus:outline-none"
                  >
                    <option value="Student">Student learning Python</option>
                    <option value="Teacher">Teacher / Coding Academy</option>
                    <option value="Business Owner">Business Owner / Marketer</option>
                    <option value="Freelancer">Freelancer & Developer</option>
                  </select>
                </div>

                <div className="mt-5">
                  <label htmlFor="home-msg" className="block text-xs font-medium text-slate-300">
                    Message
                  </label>
                  <textarea
                    id="home-msg"
                    rows={3}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell us about your courses, team size, or business goals..."
                    className="mt-2 w-full rounded-lg border border-slate-700 bg-[#060B18] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                {contactError && (
                  <p className="mt-3 text-xs text-rose-400" role="alert">
                    {contactError}
                  </p>
                )}

                {contactSubmitted && (
                  <p className="mt-3 text-xs text-emerald-400" role="status">
                    Inquiry recorded. Thank you for reaching out to CodeBiz AI Studio.
                  </p>
                )}

                <div className="mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-lg bg-cyan-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-colors hover:bg-cyan-400"
                  >
                    Send Inquiry
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
