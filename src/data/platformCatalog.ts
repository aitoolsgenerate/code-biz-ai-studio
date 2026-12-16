import {
  BuildStageItem,
  CourseTrackSummary,
  PricingTier,
  WorkspaceNavItem,
} from '../types/platform';

export const HERO_VISUAL_URL = '/src/assets/images/hero_codebiz_studio_1797406085568.jpg';
export const PYTHON_TRACK_VISUAL_URL = '/src/assets/images/course_python_track_1797406085591.jpg';
export const BUSINESS_STUDIO_VISUAL_URL = '/src/assets/images/business_brand_studio_1797406086206.jpg';

export const CORE_CAPABILITIES = [
  {
    index: '01',
    title: 'Browser Python Studio & Learning Tracks',
    summary:
      'Write, run, and debug Python 3 directly inside a sandboxed browser runtime powered by Pyodide with structured Beginner, Intermediate, and Advanced lessons, quizzes, and certificates.',
    detail: 'Zero backend keys needed · Sandboxed execution · Teacher course authoring',
    targetSection: 'python-studio' as const,
  },
  {
    index: '02',
    title: 'Business Content & Marketing Generator',
    summary:
      'Collect structured business profile details—category, audience, location, brand palette, and offer—to produce Facebook captions, Instagram copy, headlines, hashtags, and CTAs.',
    detail: 'Built-in template engine · Optional external AI keys · Text & image workflows only',
    targetSection: 'ai-business-studio' as const,
  },
  {
    index: '03',
    title: 'Promotional Image & Ad Designer',
    summary:
      'Design 1:1 square posts, 4:5 Instagram cards, 16:9 banners, and 9:16 stories with custom business logos, contact footers, typography, and PNG/JPG export without paid API keys.',
    detail: 'Canvas template designer · Custom brand overlays · Optional AI image provider',
    targetSection: 'ai-image-generator' as const,
  },
  {
    index: '04',
    title: 'Teacher LMS, Subscriptions & Meta Publishing',
    summary:
      'Manage cohorts, student progress, and paid courses with PKR and USD pricing tiers, plus optional Meta OAuth Graph API scheduling when a developer app is connected.',
    detail: 'Pakistan & global billing structure · Role-based workspace · Admin controls',
    targetSection: 'admin-panel' as const,
  },
];

export const COURSE_TRACKS: CourseTrackSummary[] = [
  {
    id: 'py-beginner',
    level: 'Beginner',
    title: 'Python Foundations & Automation Logic',
    summary:
      'Variables, control flow, functions, lists, dictionaries, and practical file/text scripts designed for first-time coders and freelancers.',
    lessonsCount: 18,
    exercisesCount: 36,
    durationHours: 14,
    sampleCode: `def calculate_margin(revenue: float, cost: float) -> float:
    profit = revenue - cost
    return round((profit / revenue) * 100, 2)

print(f"Net Margin: {calculate_margin(85000, 52000)}%")`,
  },
  {
    id: 'py-intermediate',
    level: 'Intermediate',
    title: 'Data Processing, APIs & Business Scripts',
    summary:
      'Object-oriented Python, CSV/JSON pipelines, HTTP client integrations, and automated reporting utilities for client work.',
    lessonsCount: 22,
    exercisesCount: 44,
    durationHours: 20,
    sampleCode: `orders = [{"city": "Lahore", "total": 14500}, {"city": "Karachi", "total": 21000}]
regional_totals = {o["city"]: o["total"] for o in orders}
print("Regional Summary:", regional_totals)`,
  },
  {
    id: 'py-advanced',
    level: 'Advanced',
    title: 'Backend Services, Testing & SaaS Tooling',
    summary:
      'Async workflows, FastAPI endpoints, structured validation, unit testing, and packaging reusable Python utilities for production.',
    lessonsCount: 16,
    exercisesCount: 28,
    durationHours: 18,
    sampleCode: `from dataclasses import dataclass

@dataclass
class SubscriptionPlan:
    name: str
    monthly_pkr: int
    seats: int

starter = SubscriptionPlan("Pro Studio", 2900, 5)
print(starter)`,
  },
];

export const BUSINESS_INTAKE_FIELDS = [
  'Business Name',
  'Business Category',
  'Products or Services',
  'Target Audience',
  'Business Location',
  'Brand Colors',
  'Language',
  'Social Media Platform',
  'Marketing Objective',
  'Contact Information',
];

export const IMAGE_FORMAT_PRESETS = [
  { ratio: '1:1', dimensions: '1080 × 1080 px', useCase: 'Square Feed Posts & Product Cards' },
  { ratio: '4:5', dimensions: '1080 × 1350 px', useCase: 'Instagram Portrait Promotions' },
  { ratio: '16:9', dimensions: '1920 × 1080 px', useCase: 'Web Headers & Campaign Banners' },
  { ratio: '9:16', dimensions: '1080 × 1920 px', useCase: 'Vertical Story & Offer Flyers' },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'free',
    name: 'Starter Free',
    audience: 'For individual students & early testing',
    monthlyUsd: 0,
    yearlyUsd: 0,
    monthlyPkr: 0,
    yearlyPkr: 0,
    limits: [
      { label: 'Python Browser Runtime', value: 'Unlimited local runs' },
      { label: 'Saved Code Projects', value: '10 projects' },
      { label: 'Template Content Packs', value: '25 / month' },
      { label: 'Image Designer Exports', value: '15 PNG/JPG exports' },
      { label: 'Course Enrollment', value: 'Beginner track access' },
    ],
    ctaLabel: 'Start Free Account',
  },
  {
    id: 'pro',
    name: 'Creator & Freelancer Pro',
    audience: 'For active learners, freelancers & small businesses',
    monthlyUsd: 14,
    yearlyUsd: 132,
    monthlyPkr: 2900,
    yearlyPkr: 27900,
    highlight: true,
    limits: [
      { label: 'Python Browser Runtime', value: 'Unlimited + Certificates' },
      { label: 'Saved Code Projects', value: '250 projects' },
      { label: 'Business Content Campaigns', value: '300 / month' },
      { label: 'Image Designer Exports', value: 'Unlimited PNG/JPG + Logo' },
      { label: 'Social Scheduling', value: '2 connected Meta pages' },
    ],
    ctaLabel: 'Choose Pro Plan',
  },
  {
    id: 'academy',
    name: 'Teacher & Academy',
    audience: 'For instructors, bootcamps & agencies',
    monthlyUsd: 39,
    yearlyUsd: 372,
    monthlyPkr: 7900,
    yearlyPkr: 75900,
    limits: [
      { label: 'Student Seats Included', value: 'Up to 150 students' },
      { label: 'Course Authoring', value: 'Unlimited lessons & quizzes' },
      { label: 'Business Brand Profiles', value: '25 client workspaces' },
      { label: 'Social Scheduling', value: '10 connected Meta pages' },
      { label: 'Payout & Invoices', value: 'PKR + USD ledger export' },
    ],
    ctaLabel: 'Launch Academy Plan',
  },
];

export const WORKSPACE_NAV_ITEMS: WorkspaceNavItem[] = [
  {
    id: 'home',
    label: 'Home',
    group: 'Core',
    stage: 1,
    summary: 'Platform command center, active account tier, API-free runtime readiness, and build roadmap.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'python-studio',
    label: 'Python Studio',
    group: 'Learning',
    stage: 2,
    summary: 'Browser-sandboxed Python code editor with syntax highlighting, console output, and project export.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'learn-python',
    label: 'Learn Python',
    group: 'Learning',
    stage: 3,
    summary: 'Beginner, Intermediate, and Advanced modules with guided coding exercises, quizzes, and certificates.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'ai-business-studio',
    label: 'AI Business Studio',
    group: 'Business',
    stage: 4,
    summary: '10-field business intake generating Facebook/Instagram posts, headlines, hashtags, and CTAs via built-in templates or optional AI.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'ai-image-generator',
    label: 'AI Image Generator',
    group: 'Business',
    stage: 5,
    summary: 'Template-driven 1:1, 4:5, 16:9, and 9:16 promotional graphics designer with logo, brand colors, and PNG/JPG download.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'social-media-manager',
    label: 'Social Media Manager',
    group: 'Business',
    stage: 6,
    summary: 'Optional Meta OAuth & Graph API workflow for Facebook Page and Instagram Business previews and scheduled publishing.',
    apiRequired: 'Optional Meta OAuth',
  },
  {
    id: 'my-projects',
    label: 'My Projects',
    group: 'Core',
    stage: 2,
    summary: 'Saved Python scripts, exported marketing campaign packs, and promotional graphic templates.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'my-courses',
    label: 'My Courses',
    group: 'Learning',
    stage: 3,
    summary: 'Enrolled Python tracks, assignment submissions, quiz scores, and earned completion certificates.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'students',
    label: 'Students',
    group: 'Learning',
    stage: 3,
    summary: 'Student roster, cohort progress, assignment completion tracking, and certificate issuance.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'teachers',
    label: 'Teachers',
    group: 'Learning',
    stage: 3,
    summary: 'Instructor workspace to publish lessons, upload learning materials, and manage student cohorts.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'pricing',
    label: 'Pricing',
    group: 'Platform',
    stage: 8,
    summary: 'Monthly and yearly subscription tiers configurable for Pakistan (PKR) and International (USD) payments.',
    apiRequired: 'None (Local / Free Runtime)',
  },
  {
    id: 'settings',
    label: 'Settings',
    group: 'Platform',
    stage: 7,
    summary: 'Profile details, default currency, local-first mode, and optional external AI or Meta App credentials.',
    apiRequired: 'Optional External Key',
  },
  {
    id: 'admin-panel',
    label: 'Admin Panel',
    group: 'Platform',
    stage: 8,
    summary: 'Owner console for users, teachers, courses, feature gates, transactions, and website content.',
    apiRequired: 'None (Local / Free Runtime)',
  },
];

export const BUILD_STAGES: BuildStageItem[] = [
  {
    stage: 1,
    title: 'Project architecture & public homepage',
    status: 'completed',
    scope: 'Modular React + FastAPI blueprint, public website pages, PKR/USD pricing, and connected 13-item workspace shell.',
  },
  {
    stage: 2,
    title: 'Python Studio & online code editor',
    status: 'upcoming',
    scope: 'Pyodide sandboxed Python execution, syntax-highlighted editor, error console, and local/downloadable project files.',
  },
  {
    stage: 3,
    title: 'Python learning system & LMS',
    status: 'upcoming',
    scope: 'Beginner/Intermediate/Advanced lessons, interactive challenges, quizzes, certificates, and Teacher/Student views.',
  },
  {
    stage: 4,
    title: 'AI Business Studio',
    status: 'upcoming',
    scope: '10-field business intake form with offline template copy engine and optional external LLM connector.',
  },
  {
    stage: 5,
    title: 'Promotional Image Designer',
    status: 'upcoming',
    scope: 'Canvas template studio for 1:1, 4:5, 16:9, and 9:16 assets with logos, brand typography, and PNG/JPG exports.',
  },
  {
    stage: 6,
    title: 'Social Media Manager',
    status: 'upcoming',
    scope: 'Optional Meta OAuth & Graph API setup for Facebook Page and Instagram Business previews and scheduling.',
  },
  {
    stage: 7,
    title: 'Authentication & database',
    status: 'upcoming',
    scope: 'Persistent user accounts, role-based access, and Supabase / database schema integration.',
  },
  {
    stage: 8,
    title: 'Subscriptions & Admin Dashboard',
    status: 'upcoming',
    scope: 'Pakistan & international billing configuration, invoice history, referral tracking, and full owner controls.',
  },
  {
    stage: 9,
    title: 'GitHub deployment configuration',
    status: 'upcoming',
    scope: 'GitHub Actions workflow, production build pipeline, and deployment guides.',
  },
  {
    stage: 10,
    title: 'End-to-end QA & polish',
    status: 'upcoming',
    scope: 'Cross-module verification, error handling, and production release checks.',
  },
];
