import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  Compass,
  Contact,
  GitBranch,
  Handshake,
  Kanban,
  LayoutDashboard,
  Menu,
  Plus,
  Receipt,
  TrendingUp,
  UserSearch,
  Users,
  X,
} from 'lucide-react';
import { SnapitLogo } from '../components/SnapitLogo';
import { useAppState } from '../context/AppStateContext';

const FEATURES = [
  {
    icon: Contact,
    title: 'Smart CRM',
    desc: 'Centralize every client record, note, and interaction history without clutter.',
    route: 'crm' as const,
    crmTab: 'leads' as const,
    accent: 'cherry' as const,
  },
  {
    icon: UserSearch,
    title: 'Lead Management',
    desc: 'Capture, score, and route inbound inquiries to the right representative.',
    route: 'crm' as const,
    crmTab: 'leads' as const,
    accent: 'matcha' as const,
  },
  {
    icon: Kanban,
    title: 'Sales Pipeline',
    desc: 'Visual drag-and-drop stages with deal values and close probabilities.',
    route: 'crm' as const,
    crmTab: 'pipeline' as const,
    accent: 'cherry' as const,
  },
  {
    icon: GitBranch,
    title: 'Workflow Automation',
    desc: 'Trigger follow-ups, assignments, and welcome sequences automatically.',
    route: 'automation' as const,
    automationTab: 'automations' as const,
    accent: 'matcha' as const,
  },
  {
    icon: Handshake,
    title: 'Customer Management',
    desc: 'Track purchases, renewals, and account health from a single profile.',
    route: 'crm' as const,
    crmTab: 'customers' as const,
    accent: 'matcha' as const,
  },
  {
    icon: BarChart3,
    title: 'Business Analytics',
    desc: 'Monitor revenue, conversion velocity, and team output in real time.',
    route: 'automation' as const,
    automationTab: 'analytics' as const,
    accent: 'cherry' as const,
  },
  {
    icon: CheckCircle2,
    title: 'Task Management',
    desc: 'Keep daily client deliverables and internal follow-ups on schedule.',
    route: 'dashboard' as const,
    accent: 'matcha' as const,
  },
  {
    icon: Receipt,
    title: 'Invoicing and Payments',
    desc: 'Send branded invoices directly from won deals and reconcile payments.',
    route: 'dashboard' as const,
    accent: 'cherry' as const,
  },
];

const BENEFITS = [
  {
    icon: Clock,
    title: 'Save time through automation',
    desc: 'Eliminate repetitive data entry and manual follow-up reminders with visual rules.',
    tone: 'matcha' as const,
  },
  {
    icon: Users,
    title: 'Manage customers efficiently',
    desc: 'Give sales, support, and billing one shared source of truth for every account.',
    tone: 'cherry' as const,
  },
  {
    icon: TrendingUp,
    title: 'Improve sales performance',
    desc: 'Spot stalled deals early and keep pipeline momentum predictable week over week.',
    tone: 'matcha' as const,
  },
  {
    icon: ClipboardCheck,
    title: 'Organize daily operations',
    desc: 'Connect tasks, invoices, and client milestones so nothing slips through the cracks.',
    tone: 'matcha' as const,
  },
  {
    icon: Compass,
    title: 'Make better business decisions',
    desc: 'Turn raw pipeline and revenue metrics into clear, exportable executive reports.',
    tone: 'cherry' as const,
  },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function LandingPage() {
  const { navigate } = useAppState();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewSection, setPreviewSection] = useState<
    'overview' | 'crm' | 'pipeline' | 'automations' | 'analytics'
  >('overview');
  const [infoToast, setInfoToast] = useState<string | null>(null);

  const showInfo = (label: string) => {
    setInfoToast(label);
    setTimeout(() => setInfoToast(null), 2600);
  };

  return (
    <div className="bg-soft-ivory text-charcoal-brown font-body antialiased min-h-screen flex flex-col">
      {/* Top Navigation (3-zone contract) */}
      <header className="sticky top-0 z-30 bg-soft-ivory/95 backdrop-blur-sm border-b border-warm-border">
        <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Snapit home"
            className="flex items-center shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded"
          >
            <SnapitLogo className="h-9" blendOnIvory />
          </button>

          {/* Zone 2: 5 concise nav links */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
            <a
              href="#preview"
              className="text-[14px] font-medium text-light-on-surface-variant hover:text-cherry hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Product
            </a>
            <a
              href="#benefits"
              className="text-[14px] font-medium text-light-on-surface-variant hover:text-cherry hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Solutions
            </a>
            <a
              href="#features"
              className="text-[14px] font-medium text-light-on-surface-variant hover:text-cherry hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Features
            </a>
            <a
              href="#pricing"
              className="text-[14px] font-medium text-light-on-surface-variant hover:text-cherry hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Pricing
            </a>
            <a
              href="#resources"
              className="text-[14px] font-medium text-light-on-surface-variant hover:text-cherry hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Resources
            </a>
          </nav>

          {/* Zone 3: Primary action + Login */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigate('auth', { authMode: 'login' })}
              className="hidden sm:inline-flex items-center px-3.5 py-2 rounded text-[14px] font-medium text-charcoal-brown hover:bg-matcha-soft hover:text-cherry transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Login
            </button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('auth', { authMode: 'register' })}
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded bg-cherry text-white hover:bg-cherry-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 transition-colors duration-150 whitespace-nowrap shrink-0 text-[14px] font-medium"
            >
              Get Started
            </motion.button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-warm-border bg-white text-charcoal-brown"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: EASE_OUT }}
            className="md:hidden border-t border-warm-border bg-white px-6 py-4"
          >
            <nav className="flex flex-col gap-3">
              <a
                href="#preview"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[14px] font-medium text-charcoal-brown"
              >
                Product
              </a>
              <a
                href="#benefits"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[14px] font-medium text-charcoal-brown"
              >
                Solutions
              </a>
              <a
                href="#features"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[14px] font-medium text-charcoal-brown"
              >
                Features
              </a>
              <a
                href="#pricing"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[14px] font-medium text-charcoal-brown"
              >
                Pricing
              </a>
              <a
                href="#resources"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5 text-[14px] font-medium text-charcoal-brown"
              >
                Resources
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  navigate('auth', { authMode: 'login' });
                }}
                className="py-1.5 text-left text-[14px] font-medium text-cherry"
              >
                Login
              </button>
            </nav>
          </motion.div>
        )}
      </header>

      <main className="flex-1">
        {/* Hero Section */}
        <section className="max-w-[1200px] mx-auto px-6 pt-16 pb-20 md:pt-24 md:pb-24">
          <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, ease: EASE_OUT }}
              className="font-display text-[36px] leading-[42px] md:text-[56px] md:leading-[62px] font-semibold tracking-[-0.02em] text-charcoal-brown text-balance"
            >
              Business, made <span className="text-cherry italic">effortless.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.08, ease: EASE_OUT }}
              className="font-body text-[16px] leading-[26px] text-light-on-surface-variant max-w-2xl text-pretty"
            >
              Manage customers, streamline operations, automate workflows and grow your business — all from one powerful platform.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.16, ease: EASE_OUT }}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('auth', { authMode: 'register' })}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-cherry text-white hover:bg-cherry-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry focus-visible:ring-offset-2 transition-colors duration-150 text-[14px] font-medium whitespace-nowrap"
              >
                Get Started
              </motion.button>
              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => navigate('dashboard')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-matcha text-charcoal-brown hover:bg-matcha-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-matcha-deep transition-colors duration-150 text-[14px] font-semibold whitespace-nowrap"
              >
                Explore Snapit
              </motion.button>
            </motion.div>
          </div>

          {/* Realistic Product Dashboard Preview */}
          <motion.div
            id="preview"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.22, ease: EASE_OUT }}
            className="mt-14 md:mt-16 rounded-lg border border-warm-border bg-white shadow-sm overflow-hidden"
          >
            {/* Window Chrome */}
            <div className="bg-light-surface-container-low border-b border-warm-border px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-cherry/80" />
                <span className="w-2.5 h-2.5 rounded-full bg-matcha" />
                <span className="w-2.5 h-2.5 rounded-full bg-warm-border" />
              </div>
              <span className="font-mono text-[12px] font-medium text-light-on-surface-variant">
                app.snapit.co/{previewSection}
              </span>
              <button
                type="button"
                onClick={() => navigate('dashboard')}
                className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-matcha-tint text-light-on-primary-container text-[12px] font-medium shrink-0 hover:bg-matcha transition-colors"
              >
                Open Live Workspace
              </button>
            </div>

            {/* Embedded App Preview */}
            <div className="grid grid-cols-1 lg:grid-cols-12 bg-soft-ivory">
              {/* Mini Sidebar */}
              <aside className="hidden lg:flex lg:col-span-3 flex-col gap-1 bg-white border-r border-warm-border p-4">
                <div className="flex items-center gap-2 px-2.5 py-2 mb-3 border-b border-warm-border pb-3">
                  <span className="w-6 h-6 rounded bg-cherry text-white inline-flex items-center justify-center text-[12px] font-semibold">
                    N
                  </span>
                  <span className="text-[14px] font-medium text-charcoal-brown">
                    Northwind Studio
                  </span>
                </div>
                {(
                  [
                    { id: 'overview', label: 'Overview', Icon: LayoutDashboard },
                    { id: 'crm', label: 'CRM & Leads', Icon: Users },
                    { id: 'pipeline', label: 'Sales Pipeline', Icon: Kanban },
                    { id: 'automations', label: 'Automations', Icon: GitBranch },
                    { id: 'analytics', label: 'Analytics', Icon: BarChart3 },
                  ] as const
                ).map(({ id, label, Icon }) => {
                  const active = previewSection === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setPreviewSection(id)}
                      className={`flex items-center gap-2.5 px-3 py-2 rounded text-[12px] font-medium text-left transition-colors ${
                        active
                          ? 'bg-matcha-tint text-light-on-primary-container'
                          : 'text-light-on-surface-variant hover:bg-soft-ivory hover:text-charcoal-brown'
                      }`}
                    >
                      <Icon className="w-[16px] h-[16px] shrink-0" aria-hidden="true" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </aside>

              {/* Mini Main Canvas */}
              <div className="lg:col-span-9 p-6 flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-medium text-light-on-surface-variant">
                      Q4 Operations Summary
                    </p>
                    <h2 className="text-[18px] font-semibold text-charcoal-brown">
                      Good morning, Claire
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigate('crm', { crmTab: 'pipeline' })}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-cherry text-white hover:bg-cherry-hover text-[12px] font-medium transition-colors"
                  >
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>New Deal</span>
                  </button>
                </div>

                {/* 3 Mini KPIs */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white rounded-lg border border-warm-border p-4">
                    <p className="text-[12px] font-medium text-light-on-surface-variant">
                      Monthly Revenue
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-[22px] font-semibold text-charcoal-brown tabular-nums">
                        $148,920
                      </span>
                      <span className="text-[12px] font-semibold text-matcha-deep tabular-nums">
                        +14.2%
                      </span>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-warm-border p-4">
                    <p className="text-[12px] font-medium text-light-on-surface-variant">
                      Active Pipeline
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-[22px] font-semibold text-charcoal-brown tabular-nums">
                        $312,400
                      </span>
                      <span className="text-[12px] font-semibold text-cherry tabular-nums">
                        38 deals
                      </span>
                    </div>
                  </div>
                  <div className="bg-white rounded-lg border border-warm-border p-4">
                    <p className="text-[12px] font-medium text-light-on-surface-variant">
                      Conversion Rate
                    </p>
                    <div className="mt-2 flex items-baseline justify-between">
                      <span className="text-[22px] font-semibold text-charcoal-brown tabular-nums">
                        28.4%
                      </span>
                      <span className="text-[12px] font-semibold text-matcha-deep tabular-nums">
                        +3.1%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Chart + Recent Leads Split */}
                <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                  <div className="md:col-span-3 bg-white rounded-lg border border-warm-border p-4 flex flex-col justify-between gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[15px] font-semibold text-charcoal-brown">
                        Revenue Trajectory
                      </span>
                      <div className="flex items-center gap-3 text-[12px] font-medium text-light-on-surface-variant">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-matcha" />
                          Current
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-cherry" />
                          Target
                        </span>
                      </div>
                    </div>
                    <svg viewBox="0 0 360 110" className="w-full h-28" aria-label="Revenue performance chart">
                      <line x1="0" y1="25" x2="360" y2="25" stroke="#D8D0C2" strokeDasharray="3 3" />
                      <line x1="0" y1="60" x2="360" y2="60" stroke="#D8D0C2" strokeDasharray="3 3" />
                      <line x1="0" y1="95" x2="360" y2="95" stroke="#BCB2A1" />
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.35, ease: EASE_OUT }}
                        d="M10 88 L70 76 L130 68 L190 52 L250 44 L310 28 L350 18"
                        fill="none"
                        stroke="#8FA431"
                        strokeWidth="2.75"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <motion.path
                        initial={{ pathLength: 0 }}
                        animate={{ pathLength: 1 }}
                        transition={{ duration: 0.8, delay: 0.45, ease: EASE_OUT }}
                        d="M10 92 L70 84 L130 80 L190 70 L250 62 L310 50 L350 42"
                        fill="none"
                        stroke="#780F0F"
                        strokeWidth="2"
                        strokeDasharray="4 4"
                        strokeLinecap="round"
                      />
                      <circle cx="350" cy="18" r="4.5" fill="#ACC048" stroke="#4A5A12" strokeWidth="1.5" />
                    </svg>
                  </div>
                  <div className="md:col-span-2 bg-white rounded-lg border border-warm-border p-4 flex flex-col gap-3">
                    <span className="text-[15px] font-semibold text-charcoal-brown">
                      Recent Leads
                    </span>
                    <div className="divide-y divide-warm-border">
                      <button
                        type="button"
                        onClick={() => navigate('crm', { crmTab: 'customers', customerId: 'lead-elena' })}
                        className="w-full py-2 flex items-center justify-between gap-2 text-left hover:bg-soft-ivory px-1.5 -mx-1.5 rounded transition-colors"
                      >
                        <div>
                          <p className="text-[13px] font-medium text-charcoal-brown">Elena Rostova</p>
                          <p className="text-[12px] text-light-on-surface-variant">Kestrel Logistics</p>
                        </div>
                        <span className="text-[12px] font-semibold text-matcha-deep">Qualified</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => navigate('crm', { crmTab: 'customers', customerId: 'lead-marcus' })}
                        className="w-full py-2 flex items-center justify-between gap-2 text-left hover:bg-soft-ivory px-1.5 -mx-1.5 rounded transition-colors"
                      >
                        <div>
                          <p className="text-[13px] font-medium text-charcoal-brown">Marcus Vance</p>
                          <p className="text-[12px] text-light-on-surface-variant">Vance Advisory</p>
                        </div>
                        <span className="text-[12px] font-semibold text-cherry">Proposal</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Core Features Section */}
        <section id="features" className="border-t border-warm-border bg-white py-20">
          <div className="max-w-[1200px] mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="max-w-2xl mb-12"
            >
              <p className="text-[12px] font-semibold text-cherry tracking-wide mb-2">
                Platform Capabilities
              </p>
              <h2 className="font-display text-[32px] leading-[38px] md:text-[40px] md:leading-[46px] font-semibold tracking-[-0.015em] text-charcoal-brown text-balance">
                Every core system, unified in one workspace.
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {FEATURES.map((feat, idx) => {
                const Icon = feat.icon;
                const isMatcha = feat.accent === 'matcha';
                return (
                  <motion.button
                    key={feat.title}
                    type="button"
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.35, delay: idx * 0.04, ease: EASE_OUT }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    onClick={() =>
                      navigate(feat.route, {
                        crmTab: feat.crmTab,
                        automationTab: feat.automationTab,
                      })
                    }
                    className="p-6 rounded-lg border border-warm-border bg-soft-ivory hover:border-cherry text-left flex flex-col gap-3 transition-colors duration-150"
                  >
                    <span
                      className={`w-9 h-9 rounded border inline-flex items-center justify-center ${
                        isMatcha
                          ? 'bg-matcha-tint border-matcha text-matcha-deep'
                          : 'bg-cherry-soft border-cherry-tint text-cherry'
                      }`}
                    >
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <h3 className="text-[16px] font-semibold text-charcoal-brown">
                      {feat.title}
                    </h3>
                    <p className="text-[13px] leading-[19px] text-light-on-surface-variant">
                      {feat.desc}
                    </p>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section id="benefits" className="border-t border-warm-border bg-soft-ivory py-20">
          <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="lg:col-span-5 flex flex-col gap-4"
            >
              <p className="text-[12px] font-semibold text-matcha-deep tracking-wide">
                Why Snapit
              </p>
              <h2 className="font-display text-[32px] leading-[38px] md:text-[40px] md:leading-[46px] font-semibold tracking-[-0.015em] text-charcoal-brown text-balance">
                Built for teams that value clarity over noise.
              </h2>
              <p className="text-[14px] leading-[22px] text-light-on-surface-variant text-pretty">
                Replace disconnected spreadsheets and rigid legacy tools with a calm, structured operating system that scales from your first ten clients to ten thousand.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: 0.08, ease: EASE_OUT }}
              className="lg:col-span-7 bg-white rounded-lg border border-warm-border divide-y divide-warm-border"
            >
              {BENEFITS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="p-5 flex items-start gap-4">
                    <Icon
                      className={`w-5 h-5 mt-0.5 shrink-0 ${
                        item.tone === 'cherry' ? 'text-cherry' : 'text-matcha-deep'
                      }`}
                      aria-hidden="true"
                    />
                    <div>
                      <h3 className="text-[16px] font-semibold text-charcoal-brown">
                        {item.title}
                      </h3>
                      <p className="text-[13px] leading-[19px] text-light-on-surface-variant mt-1">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* Final CTA Section */}
        <section id="pricing" className="bg-cherry text-soft-ivory py-20">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: EASE_OUT }}
            className="max-w-[1200px] mx-auto px-6 text-center flex flex-col items-center gap-6"
          >
            <h2 className="font-display text-[32px] leading-[38px] md:text-[40px] md:leading-[46px] font-semibold text-soft-ivory max-w-2xl text-balance">
              Everything your business needs. One simple platform.
            </h2>
            <p className="text-[16px] leading-[26px] text-warm-cream max-w-xl">
              Start with a 14-day guided workspace. No credit card required.
            </p>
            <motion.button
              type="button"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => navigate('auth', { authMode: 'register' })}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded bg-matcha text-charcoal-brown hover:bg-matcha-hover text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-soft-ivory"
            >
              <span>Start Building with Snapit</span>
              <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
            </motion.button>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer id="resources" className="bg-white border-t border-warm-border py-14">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-8 pb-12 border-b border-warm-border">
            <div className="col-span-2 sm:col-span-3 lg:col-span-1 flex flex-col gap-3">
              <button
                type="button"
                onClick={() => navigate('landing')}
                aria-label="Snapit home"
                className="flex items-center self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded"
              >
                <SnapitLogo className="h-9" />
              </button>
              <p className="text-[13px] text-light-on-surface-variant">Crafted for modern operations.</p>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[12px] font-semibold text-charcoal-brown">Product</h3>
              <button type="button" onClick={() => navigate('crm', { crmTab: 'leads' })} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Smart CRM</button>
              <button type="button" onClick={() => navigate('crm', { crmTab: 'pipeline' })} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Sales Pipeline</button>
              <button type="button" onClick={() => navigate('automation', { automationTab: 'automations' })} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Automations</button>
              <button type="button" onClick={() => navigate('automation', { automationTab: 'analytics' })} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Analytics</button>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[12px] font-semibold text-charcoal-brown">Solutions</h3>
              <a href="#benefits" className="text-[13px] text-light-on-surface-variant hover:text-cherry">Startups</a>
              <a href="#benefits" className="text-[13px] text-light-on-surface-variant hover:text-cherry">SMEs</a>
              <a href="#benefits" className="text-[13px] text-light-on-surface-variant hover:text-cherry">Agencies</a>
              <a href="#benefits" className="text-[13px] text-light-on-surface-variant hover:text-cherry">E-commerce</a>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[12px] font-semibold text-charcoal-brown">Resources</h3>
              <button type="button" onClick={() => showInfo('Documentation & Guides are available inside your workspace Help panel.')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Documentation</button>
              <button type="button" onClick={() => showInfo('REST & Webhook API keys can be configured in Workspace Settings.')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">API Reference</button>
              <button type="button" onClick={() => navigate('onboarding')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Setup Guide</button>
              <button type="button" onClick={() => showInfo('All Snapit services are operating normally.')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Service Health</button>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[12px] font-semibold text-charcoal-brown">Company</h3>
              <a href="#benefits" className="text-[13px] text-light-on-surface-variant hover:text-cherry">About</a>
              <button type="button" onClick={() => showInfo('Snapit is hiring across product and engineering in Portland & remote.')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Careers</button>
              <button type="button" onClick={() => showInfo('Press kit available via hello@snapit.co')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Press</button>
              <button type="button" onClick={() => navigate('auth', { authMode: 'register' })} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Contact</button>
            </div>

            <div className="flex flex-col gap-2.5">
              <h3 className="text-[12px] font-semibold text-charcoal-brown">Legal &amp; Social</h3>
              <button type="button" onClick={() => showInfo('Snapit complies with SOC-2 Type II and GDPR standards.')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Privacy Policy</button>
              <button type="button" onClick={() => showInfo('Standard Workspace Terms of Service apply.')} className="text-left text-[13px] text-light-on-surface-variant hover:text-cherry">Terms of Service</button>
              <a href="#preview" className="text-[13px] text-light-on-surface-variant hover:text-cherry">LinkedIn</a>
              <a href="#preview" className="text-[13px] text-light-on-surface-variant hover:text-cherry">X / Twitter</a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-[13px] text-light-on-surface-variant">© 2026 Snapit Inc. All rights reserved.</p>
            <p className="text-[13px] text-light-on-surface-variant">Crafted for modern operations.</p>
          </div>
        </div>
      </footer>

      {infoToast && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          role="status"
          className="fixed bottom-5 right-5 z-50 bg-cherry text-soft-ivory px-4 py-2.5 rounded-lg border border-cherry-hover shadow-md text-[13px]"
        >
          {infoToast}
        </motion.div>
      )}
    </div>
  );
}
