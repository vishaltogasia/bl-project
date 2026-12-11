import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BarChart3,
  Bell,
  CheckCircle2,
  ChevronDown,
  ChevronsUpDown,
  Contact,
  GitBranch,
  HelpCircle,
  Kanban,
  LayoutDashboard,
  Menu,
  Receipt,
  Search,
  Settings,
  UserSearch,
  Users,
  X,
} from 'lucide-react';
import { SnapitLogo } from './SnapitLogo';
import { useAppState } from '../context/AppStateContext';

interface AppShellProps {
  children: React.ReactNode;
}

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function AppShell({ children }: AppShellProps) {
  const {
    state,
    navigate,
    switchWorkspace,
    logoutUser,
    markAllActivitiesRead,
    resetDemoData,
  } = useAppState();

  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [workspaceOpen, setWorkspaceOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const unreadCount = state.activities.filter((a) => !a.read).length;

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return { leads: [], workflows: [] };
    return {
      leads: state.leads
        .filter(
          (l) =>
            l.name.toLowerCase().includes(q) ||
            l.company.toLowerCase().includes(q) ||
            l.email.toLowerCase().includes(q)
        )
        .slice(0, 4),
      workflows: state.workflows
        .filter((w) => w.name.toLowerCase().includes(q))
        .slice(0, 3),
    };
  }, [searchQuery, state.leads, state.workflows]);

  const scrollToSection = (sectionId: string) => {
    navigate('dashboard');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  const navItems = [
    {
      label: 'Overview',
      Icon: LayoutDashboard,
      active: state.currentRoute === 'dashboard',
      onClick: () => navigate('dashboard'),
    },
    {
      label: 'CRM',
      Icon: Contact,
      active: state.currentRoute === 'crm' && state.crmTab === 'leads',
      onClick: () => navigate('crm', { crmTab: 'leads' }),
    },
    {
      label: 'Leads',
      Icon: UserSearch,
      active: false,
      onClick: () => navigate('crm', { crmTab: 'leads' }),
    },
    {
      label: 'Customers',
      Icon: Users,
      active: state.currentRoute === 'crm' && state.crmTab === 'customers',
      onClick: () => navigate('crm', { crmTab: 'customers' }),
    },
    {
      label: 'Sales Pipeline',
      Icon: Kanban,
      active: state.currentRoute === 'crm' && state.crmTab === 'pipeline',
      onClick: () => navigate('crm', { crmTab: 'pipeline' }),
    },
    {
      label: 'Tasks',
      Icon: CheckCircle2,
      active: false,
      onClick: () => scrollToSection('tasks-section'),
    },
    {
      label: 'Automations',
      Icon: GitBranch,
      active:
        state.currentRoute === 'automation' &&
        state.automationTab === 'automations',
      onClick: () => navigate('automation', { automationTab: 'automations' }),
    },
    {
      label: 'Analytics',
      Icon: BarChart3,
      active:
        state.currentRoute === 'automation' &&
        state.automationTab === 'analytics',
      onClick: () => navigate('automation', { automationTab: 'analytics' }),
    },
    {
      label: 'Invoices',
      Icon: Receipt,
      active: false,
      onClick: () => scrollToSection('invoices-section'),
    },
    {
      label: 'Settings',
      Icon: Settings,
      active: state.currentRoute === 'onboarding',
      onClick: () => navigate('onboarding'),
    },
  ];

  const totalContactsCount = 1278 + state.leads.length;
  const contactPercentage = Math.min(
    100,
    Math.round((totalContactsCount / 2500) * 100)
  );

  return (
    <div className="bg-soft-ivory text-charcoal-brown font-body antialiased min-h-screen flex">
      {/* Desktop Left Sidebar */}
      <aside className="w-[240px] shrink-0 bg-white border-r border-warm-border min-h-screen hidden lg:flex flex-col justify-between sticky top-0 h-screen">
        <div className="p-4 flex flex-col gap-5 overflow-y-auto">
          {/* Brand + Workspace Selector */}
          <div className="flex flex-col gap-3">
            <button
              type="button"
              onClick={() => navigate('landing')}
              aria-label="Snapit home"
              className="flex items-center px-1 pt-1 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded"
            >
              <SnapitLogo className="h-9" />
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setWorkspaceOpen((v) => !v)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded border border-warm-border bg-soft-ivory hover:bg-matcha-soft transition-colors duration-150"
              >
                <span className="flex items-center gap-2 min-w-0">
                  <span className="w-5 h-5 rounded bg-cherry text-white inline-flex items-center justify-center text-[12px] font-medium shrink-0">
                    {state.workspace.businessName.charAt(0).toUpperCase()}
                  </span>
                  <span className="text-[12px] font-medium text-charcoal-brown truncate">
                    {state.workspace.shortName}
                  </span>
                </span>
                <ChevronsUpDown
                  className="w-4 h-4 text-light-on-surface-variant shrink-0"
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {workspaceOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    className="absolute left-0 right-0 mt-1.5 bg-white rounded-lg border border-warm-border shadow-md py-1.5 z-30"
                  >
                    {state.workspaces.map((ws) => (
                      <button
                        key={ws.id}
                        type="button"
                        onClick={() => {
                          switchWorkspace(ws.id);
                          setWorkspaceOpen(false);
                        }}
                        className={`w-full px-3 py-2 text-left text-[13px] flex items-center gap-2 hover:bg-soft-ivory ${
                          ws.id === state.workspace.id
                            ? 'font-semibold text-cherry'
                            : 'text-charcoal-brown'
                        }`}
                      >
                        <span className="w-5 h-5 rounded bg-cherry text-white inline-flex items-center justify-center text-[11px] font-medium shrink-0">
                          {ws.initial}
                        </span>
                        <span className="truncate">{ws.shortName}</span>
                      </button>
                    ))}
                    <div className="border-t border-warm-border mt-1 pt-1">
                      <button
                        type="button"
                        onClick={() => {
                          setWorkspaceOpen(false);
                          navigate('onboarding');
                        }}
                        className="w-full px-3 py-1.5 text-left text-[12px] font-medium text-cherry hover:bg-soft-ivory"
                      >
                        Configure Workspace
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Primary Sidebar Nav */}
          <nav aria-label="Workspace" className="flex flex-col gap-1">
            {navItems.map(({ label, Icon, active, onClick }) => (
              <button
                key={label}
                type="button"
                onClick={onClick}
                className={`flex items-center gap-2.5 px-3 py-2 rounded text-[14px] font-medium text-left transition-colors duration-150 whitespace-nowrap ${
                  active
                    ? 'bg-matcha-tint text-light-on-primary-container'
                    : 'text-light-on-surface-variant hover:bg-soft-ivory hover:text-charcoal-brown'
                }`}
              >
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    active ? 'text-cherry' : ''
                  }`}
                  aria-hidden="true"
                />
                <span>{label}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-4 border-t border-warm-border">
          <div className="p-3 rounded-lg bg-soft-ivory border border-warm-border">
            <p className="text-[12px] font-medium text-charcoal-brown">Growth Plan</p>
            <p className="text-[13px] text-light-on-surface-variant mt-0.5 tabular-nums">
              {totalContactsCount.toLocaleString()} / 2,500 contacts
            </p>
            <div className="w-full h-1.5 rounded-full bg-warm-border mt-2 overflow-hidden">
              <div
                className="h-full bg-matcha rounded-full transition-all duration-300"
                style={{ width: `${contactPercentage}%` }}
              />
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      <AnimatePresence>
        {mobileDrawerOpen && (
          <div className="fixed inset-0 z-40 lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileDrawerOpen(false)}
              className="fixed inset-0 bg-charcoal-brown/40"
            />
            <motion.div
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ duration: 0.22, ease: EASE_OUT }}
              className="relative w-[240px] max-w-[80vw] bg-white min-h-screen border-r border-warm-border p-4 flex flex-col gap-4 z-50"
            >
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => {
                    setMobileDrawerOpen(false);
                    navigate('landing');
                  }}
                  aria-label="Snapit home"
                  className="flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded"
                >
                  <SnapitLogo className="h-8" />
                </button>
                <button
                  type="button"
                  onClick={() => setMobileDrawerOpen(false)}
                  aria-label="Close navigation"
                  className="p-1.5 rounded border border-warm-border"
                >
                  <X className="w-[18px] h-[18px]" aria-hidden="true" />
                </button>
              </div>
              <nav className="flex flex-col gap-1">
                {navItems.map(({ label, Icon, active, onClick }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      onClick();
                      setMobileDrawerOpen(false);
                    }}
                    className={`flex items-center gap-2.5 px-3 py-2 rounded text-[14px] font-medium text-left ${
                      active
                        ? 'bg-matcha-tint text-light-on-primary-container'
                        : 'text-charcoal-brown hover:bg-soft-ivory'
                    }`}
                  >
                    <Icon
                      className={`w-[18px] h-[18px] ${
                        active ? 'text-cherry' : ''
                      }`}
                      aria-hidden="true"
                    />
                    <span>{label}</span>
                  </button>
                ))}
              </nav>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Bar */}
        <header className="h-16 bg-white border-b border-warm-border px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <button
              type="button"
              onClick={() => setMobileDrawerOpen(true)}
              aria-label="Open navigation"
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded border border-warm-border text-charcoal-brown"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <div className="relative flex-1">
              <Search
                className="w-[18px] h-[18px] text-muted-text absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchFocused(true)}
                onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search leads, customers, or workflows..."
                className="w-full rounded border border-warm-border bg-soft-ivory pl-9 pr-3 py-1.5 text-[13px] text-charcoal-brown placeholder:text-muted-text focus:bg-white focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
              />

              {searchFocused && searchQuery.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-1.5 bg-white rounded-lg border border-warm-border shadow-md py-2 z-30">
                  {searchResults.leads.length === 0 &&
                  searchResults.workflows.length === 0 ? (
                    <p className="px-3 py-2 text-[13px] text-light-on-surface-variant">
                      No matching leads or workflows.
                    </p>
                  ) : (
                    <>
                      {searchResults.leads.map((lead) => (
                        <button
                          key={lead.id}
                          type="button"
                          onMouseDown={() => {
                            setSearchQuery('');
                            navigate('crm', {
                              crmTab: 'customers',
                              customerId: lead.id,
                            });
                          }}
                          className="w-full px-3 py-2 text-left hover:bg-soft-ivory flex items-center justify-between gap-2"
                        >
                          <div>
                            <p className="text-[13px] font-medium text-charcoal-brown">
                              {lead.name}
                            </p>
                            <p className="text-[12px] text-light-on-surface-variant">
                              {lead.company}
                            </p>
                          </div>
                          <span className="text-[11px] font-semibold text-matcha-deep">
                            Profile
                          </span>
                        </button>
                      ))}
                      {searchResults.workflows.map((wf) => (
                        <button
                          key={wf.id}
                          type="button"
                          onMouseDown={() => {
                            setSearchQuery('');
                            navigate('automation', { automationTab: 'automations' });
                          }}
                          className="w-full px-3 py-2 text-left hover:bg-soft-ivory flex items-center justify-between gap-2"
                        >
                          <p className="text-[13px] font-medium text-charcoal-brown">
                            {wf.name}
                          </p>
                          <span className="text-[11px] font-semibold text-cherry">
                            Workflow
                          </span>
                        </button>
                      ))}
                    </>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {/* Notifications */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setNotificationsOpen((v) => !v);
                  setHelpOpen(false);
                  setProfileOpen(false);
                }}
                aria-label="Notifications"
                className="relative inline-flex items-center justify-center w-9 h-9 rounded border border-warm-border bg-white text-charcoal-brown hover:bg-soft-ivory transition-colors duration-150"
              >
                <Bell className="w-5 h-5" aria-hidden="true" />
                {unreadCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cherry" />
                )}
              </button>

              <AnimatePresence>
                {notificationsOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    className="absolute right-0 mt-2 w-80 bg-white rounded-lg border border-warm-border shadow-md p-3 z-30"
                  >
                    <div className="flex items-center justify-between pb-2 border-b border-warm-border">
                      <span className="text-[13px] font-semibold text-charcoal-brown">
                        Notifications
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          markAllActivitiesRead();
                          setNotificationsOpen(false);
                        }}
                        className="text-[12px] font-medium text-cherry hover:underline"
                      >
                        Mark all read
                      </button>
                    </div>
                    <div className="divide-y divide-warm-border max-h-64 overflow-y-auto">
                      {state.activities.slice(0, 4).map((act) => (
                        <div key={act.id} className="py-2.5 text-[12px]">
                          <p className="text-charcoal-brown">
                            {act.prefix}{' '}
                            <span className="font-medium">{act.highlight}</span>{' '}
                            {act.suffix}
                          </p>
                          <p className="text-light-on-surface-variant mt-0.5 tabular-nums">
                            {act.timeAgo}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Help Center */}
            <div className="relative hidden sm:block">
              <button
                type="button"
                onClick={() => {
                  setHelpOpen((v) => !v);
                  setNotificationsOpen(false);
                  setProfileOpen(false);
                }}
                aria-label="Help center"
                className="inline-flex items-center justify-center w-9 h-9 rounded border border-warm-border bg-white text-charcoal-brown hover:bg-soft-ivory transition-colors duration-150"
              >
                <HelpCircle className="w-5 h-5" aria-hidden="true" />
              </button>

              <AnimatePresence>
                {helpOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    className="absolute right-0 mt-2 w-72 bg-white rounded-lg border border-warm-border shadow-md p-4 z-30 flex flex-col gap-2"
                  >
                    <p className="text-[13px] font-semibold text-charcoal-brown">
                      Snapit Workspace Guide
                    </p>
                    <p className="text-[12px] text-light-on-surface-variant leading-relaxed">
                      Add leads in CRM, drag deals across pipeline stages, and toggle automated sequences under Automations.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setHelpOpen(false);
                        navigate('onboarding');
                      }}
                      className="self-start text-[12px] font-medium text-cherry hover:underline"
                    >
                      Open Setup Wizard
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setProfileOpen((v) => !v);
                  setNotificationsOpen(false);
                  setHelpOpen(false);
                }}
                className="inline-flex items-center gap-2 pl-2 pr-2.5 py-1 rounded border border-warm-border bg-white hover:bg-soft-ivory transition-colors duration-150"
              >
                <span className="w-7 h-7 rounded-full bg-cherry text-white inline-flex items-center justify-center text-[12px] font-medium">
                  {state.userInitials}
                </span>
                <span className="hidden sm:inline text-[12px] font-medium text-charcoal-brown whitespace-nowrap">
                  {state.userName}
                </span>
                <ChevronDown
                  className="w-4 h-4 text-light-on-surface-variant"
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {profileOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.98 }}
                    transition={{ duration: 0.15, ease: EASE_OUT }}
                    className="absolute right-0 mt-2 w-48 bg-white rounded-lg border border-warm-border shadow-md py-1.5 z-30"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('onboarding');
                      }}
                      className="w-full text-left block px-4 py-2 text-[13px] text-charcoal-brown hover:bg-soft-ivory"
                    >
                      Workspace Settings
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        navigate('landing');
                      }}
                      className="w-full text-left block px-4 py-2 text-[13px] text-charcoal-brown hover:bg-soft-ivory"
                    >
                      Public Landing Page
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        resetDemoData();
                      }}
                      className="w-full text-left block px-4 py-2 text-[13px] text-charcoal-brown hover:bg-soft-ivory"
                    >
                      Reset Sample Data
                    </button>
                    <div className="border-t border-warm-border my-1" />
                    <button
                      type="button"
                      onClick={() => {
                        setProfileOpen(false);
                        logoutUser();
                      }}
                      className="w-full text-left block px-4 py-2 text-[13px] text-cherry hover:bg-soft-ivory"
                    >
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        {children}
      </div>
    </div>
  );
}
