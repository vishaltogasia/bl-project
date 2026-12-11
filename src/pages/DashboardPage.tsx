import React, { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import {
  ConversionPathIcon,
  Download,
  GitBranch,
  PaymentsIcon,
  Plus,
  UserSearch,
  Users,
} from './DashboardIcons';
import { useAppState } from '../context/AppStateContext';
import { AppShell } from '../components/AppShell';

const REVENUE_SERIES = [
  { month: 'Jun', barHeight: 67, y: 108, actual: '$92,400', targetY: 120, target: '$86,000' },
  { month: 'Jul', barHeight: 79, y: 96, actual: '$104,100', targetY: 112, target: '$94,000' },
  { month: 'Aug', barHeight: 91, y: 84, actual: '$112,800', targetY: 104, target: '$101,500' },
  { month: 'Sep', barHeight: 107, y: 68, actual: '$121,400', targetY: 92, target: '$110,000' },
  { month: 'Oct', barHeight: 121, y: 54, actual: '$131,900', targetY: 82, target: '$118,000' },
  { month: 'Nov', barHeight: 133, y: 42, actual: '$139,600', targetY: 68, target: '$127,500' },
  { month: 'Dec', barHeight: 147, y: 28, actual: '$148,920', targetY: 56, target: '$134,000' },
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function DashboardPage() {
  const { state, navigate, toggleDashboardTask, addDashboardTask } = useAppState();
  const [hoveredMonth, setHoveredMonth] = useState<string | null>(null);
  const [newTaskText, setNewTaskText] = useState('');
  const [showAddTask, setShowAddTask] = useState(false);

  const pendingTaskCount = state.tasks.filter((t) => !t.completed).length;

  const pipelineBreakdown = useMemo(() => {
    const base = {
      Qualified: { amount: 105600, count: 13 },
      Proposal: { amount: 56500, count: 8 },
      Negotiation: { amount: 17700, count: 5 },
      Won: { amount: 24800, count: 7 },
    };
    state.deals.forEach((deal) => {
      if (deal.stage === 'Qualified') {
        base.Qualified.amount += deal.value;
        base.Qualified.count += 1;
      } else if (deal.stage === 'Proposal') {
        base.Proposal.amount += deal.value;
        base.Proposal.count += 1;
      } else if (deal.stage === 'Negotiation') {
        base.Negotiation.amount += deal.value;
        base.Negotiation.count += 1;
      } else if (deal.stage === 'Won') {
        base.Won.amount += deal.value;
        base.Won.count += 1;
      }
    });
    return [
      { label: 'Qualified', ...base.Qualified, widthPct: '80%', tone: 'matcha' as const },
      { label: 'Proposal Sent', ...base.Proposal, widthPct: '60%', tone: 'matcha' as const },
      { label: 'Negotiation', ...base.Negotiation, widthPct: '42%', tone: 'cherry' as const },
      { label: 'Closed Won (Dec)', ...base.Won, widthPct: '34%', tone: 'matcha' as const },
    ];
  }, [state.deals]);

  const activeLeadsCount = 136 + state.leads.length;
  const totalCustomersCount = 1278 + state.leads.length;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    addDashboardTask(newTaskText, 'Tomorrow, 11:00 AM');
    setNewTaskText('');
    setShowAddTask(false);
  };

  return (
    <AppShell>
      <main className="flex-1 p-6 md:p-8 max-w-[1400px] w-full mx-auto flex flex-col gap-6">
        {/* Welcome + Quick Actions */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-[12px] font-medium text-light-on-surface-variant">
              Thursday, December 10
            </p>
            <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
              Good morning, Welcome to Snapit.
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => navigate('crm', { crmTab: 'leads' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-cherry text-white hover:bg-cherry-hover text-[12px] font-medium transition-colors duration-150 whitespace-nowrap"
            >
              <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Add New Lead</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => navigate('automation', { automationTab: 'automations' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-white border border-warm-border text-charcoal-brown hover:bg-matcha-soft text-[12px] font-medium transition-colors duration-150 whitespace-nowrap"
            >
              <GitBranch className="w-[18px] h-[18px] text-matcha-deep" aria-hidden="true" />
              <span>New Automation</span>
            </motion.button>
            <motion.button
              type="button"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.985 }}
              onClick={() => navigate('automation', { automationTab: 'analytics' })}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded bg-matcha text-charcoal-brown hover:bg-matcha-hover text-[12px] font-semibold transition-colors duration-150 whitespace-nowrap"
            >
              <Download className="w-[18px] h-[18px]" aria-hidden="true" />
              <span>Reports</span>
            </motion.button>
          </div>
        </div>

        {/* 4 Compact KPI Cards */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {[
            {
              label: 'Total Revenue',
              value: '$148,920',
              delta: '+14.2%',
              tone: 'matcha' as const,
              Icon: PaymentsIcon,
              onClick: () => navigate('automation', { automationTab: 'analytics' }),
            },
            {
              label: 'Active Leads',
              value: String(activeLeadsCount),
              delta: '+18 wk',
              tone: 'matcha' as const,
              Icon: UserSearch,
              onClick: () => navigate('crm', { crmTab: 'leads' }),
            },
            {
              label: 'Total Customers',
              value: totalCustomersCount.toLocaleString(),
              delta: '+6.4%',
              tone: 'matcha' as const,
              Icon: Users,
              onClick: () => navigate('crm', { crmTab: 'customers' }),
            },
            {
              label: 'Conversion Rate',
              value: '28.4%',
              delta: '+3.1%',
              tone: 'cherry' as const,
              Icon: ConversionPathIcon,
              onClick: () => navigate('crm', { crmTab: 'pipeline' }),
            },
          ].map((kpi, idx) => {
            const Icon = kpi.Icon;
            const isCherry = kpi.tone === 'cherry';
            return (
              <motion.button
                key={kpi.label}
                type="button"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05, ease: EASE_OUT }}
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.99 }}
                onClick={kpi.onClick}
                className={`bg-white rounded-lg border border-warm-border p-5 transition-colors duration-150 flex flex-col gap-3 text-left ${
                  isCherry ? 'hover:border-cherry' : 'hover:border-matcha-deep'
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-[12px] font-medium text-light-on-surface-variant">
                    {kpi.label}
                  </span>
                  <Icon
                    className={`w-5 h-5 ${
                      isCherry ? 'text-cherry' : 'text-matcha-deep'
                    }`}
                  />
                </div>
                <div className="flex items-baseline justify-between gap-2 w-full">
                  <span className="text-[28px] leading-[34px] font-semibold text-charcoal-brown tabular-nums">
                    {kpi.value}
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded text-[12px] font-semibold tabular-nums ${
                      isCherry
                        ? 'bg-cherry-soft text-cherry'
                        : 'bg-matcha-tint text-light-on-primary-container'
                    }`}
                  >
                    {kpi.delta}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </section>

        {/* Revenue Performance Chart & Sales Overview */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-[16px] font-semibold text-charcoal-brown">
                  Revenue Performance
                </h2>
                <p className="text-[13px] text-light-on-surface-variant">
                  Monthly recurring revenue vs. prior quarter
                </p>
              </div>
              <div className="flex items-center gap-4 text-[12px] font-medium text-light-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-matcha" />
                  2026 Actual
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-cherry" />
                  Target
                </span>
              </div>
            </div>

            <div className="bg-soft-ivory rounded-lg border border-warm-border p-4 relative">
              {hoveredMonth && (
                <div className="mb-2 text-[12px] font-medium text-charcoal-brown tabular-nums flex items-center justify-between px-2">
                  <span>
                    {hoveredMonth}:{' '}
                    <span className="text-matcha-deep font-semibold">
                      {REVENUE_SERIES.find((m) => m.month === hoveredMonth)?.actual}
                    </span>
                  </span>
                  <span className="text-cherry font-semibold">
                    Target:{' '}
                    {REVENUE_SERIES.find((m) => m.month === hoveredMonth)?.target}
                  </span>
                </div>
              )}
              <svg
                viewBox="0 0 640 200"
                className="w-full h-48"
                aria-label="Monthly revenue bar and trend chart"
              >
                <line x1="20" y1="30" x2="620" y2="30" stroke="#D8D0C2" strokeDasharray="3 3" />
                <line x1="20" y1="80" x2="620" y2="80" stroke="#D8D0C2" strokeDasharray="3 3" />
                <line x1="20" y1="130" x2="620" y2="130" stroke="#D8D0C2" strokeDasharray="3 3" />
                <line x1="20" y1="175" x2="620" y2="175" stroke="#BCB2A1" />

                {REVENUE_SERIES.map((item, idx) => {
                  const x = 44 + idx * 89;
                  const isHovered = hoveredMonth === item.month;
                  return (
                    <g
                      key={item.month}
                      onMouseEnter={() => setHoveredMonth(item.month)}
                      onMouseLeave={() => setHoveredMonth(null)}
                      className="cursor-pointer"
                    >
                      <motion.rect
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{
                          duration: 0.45,
                          delay: idx * 0.05,
                          ease: EASE_OUT,
                        }}
                        style={{ transformOrigin: `${x + 13}px 175px` }}
                        x={x}
                        y={item.y}
                        width="26"
                        height={item.barHeight}
                        rx="4"
                        fill={isHovered ? '#8FA431' : '#ACC048'}
                      />
                      <text
                        x={x + 2}
                        y="192"
                        fill="#4D463E"
                        fontSize="11"
                        fontFamily="Plus Jakarta Sans, sans-serif"
                      >
                        {item.month}
                      </text>
                    </g>
                  );
                })}

                <motion.path
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.7, delay: 0.25, ease: EASE_OUT }}
                  d="M57 120 L146 112 L235 104 L324 92 L413 82 L502 68 L591 56"
                  fill="none"
                  stroke="#780F0F"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="591" cy="56" r="4" fill="#780F0F" />
              </svg>
            </div>
          </div>

          {/* Sales Overview */}
          <div className="lg:col-span-4 bg-white rounded-lg border border-warm-border p-6 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-semibold text-charcoal-brown">
                Sales Overview
              </h2>
              <button
                type="button"
                onClick={() => navigate('crm', { crmTab: 'pipeline' })}
                className="text-[12px] font-medium text-cherry hover:underline"
              >
                Open Pipeline
              </button>
            </div>
            <div className="flex flex-col gap-4">
              {pipelineBreakdown.map((row, idx) => (
                <div key={row.label} className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-[12px] font-medium">
                    <span className="text-charcoal-brown">{row.label}</span>
                    <span className="text-light-on-surface-variant tabular-nums">
                      ${row.amount.toLocaleString()} ({row.count} deals)
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-soft-ivory overflow-hidden">
                    <motion.div
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{
                        duration: 0.45,
                        delay: 0.1 + idx * 0.06,
                        ease: EASE_OUT,
                      }}
                      style={{ width: row.widthPct, transformOrigin: 'left' }}
                      className={`h-full rounded-full ${
                        row.tone === 'cherry' ? 'bg-cherry' : 'bg-matcha'
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div
              id="invoices-section"
              className="pt-4 border-t border-warm-border flex items-center justify-between"
            >
              <span className="text-[13px] text-light-on-surface-variant">
                Outstanding Invoices
              </span>
              <span className="text-[16px] font-semibold text-cherry tabular-nums">
                $18,450
              </span>
            </div>
          </div>
        </section>

        {/* Recent Leads, Upcoming Tasks, Recent Activities */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Recent Leads */}
          <div className="lg:col-span-5 bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-semibold text-charcoal-brown">
                Recent Leads
              </h2>
              <button
                type="button"
                onClick={() => navigate('crm', { crmTab: 'leads' })}
                className="text-[12px] font-medium text-cherry hover:underline"
              >
                View All
              </button>
            </div>
            <div className="divide-y divide-warm-border">
              {state.leads.slice(0, 4).map((lead) => (
                <button
                  key={lead.id}
                  type="button"
                  onClick={() =>
                    navigate('crm', { crmTab: 'customers', customerId: lead.id })
                  }
                  className="w-full py-3 flex items-center justify-between gap-3 hover:bg-soft-ivory px-2 -mx-2 rounded transition-colors duration-150 text-left"
                >
                  <div>
                    <p className="text-[14px] font-medium text-charcoal-brown">
                      {lead.name}
                    </p>
                    <p className="text-[13px] text-light-on-surface-variant">
                      {lead.company} · {lead.source}
                    </p>
                  </div>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[12px] font-medium shrink-0 ${
                      lead.status === 'Qualified'
                        ? 'bg-matcha-tint text-light-on-primary-container'
                        : lead.status === 'Proposal'
                        ? 'bg-cherry-soft text-cherry'
                        : lead.status === 'New'
                        ? 'bg-matcha-soft text-matcha-deep'
                        : 'bg-light-surface-container-high text-charcoal-brown'
                    }`}
                  >
                    {lead.status}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Upcoming Tasks */}
          <div
            id="tasks-section"
            className="lg:col-span-4 bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-[16px] font-semibold text-charcoal-brown">
                Upcoming Tasks
              </h2>
              <div className="flex items-center gap-3">
                <span className="text-[12px] font-medium text-light-on-surface-variant tabular-nums">
                  {pendingTaskCount} due today
                </span>
                <button
                  type="button"
                  onClick={() => setShowAddTask((v) => !v)}
                  className="text-[12px] font-medium text-cherry hover:underline"
                >
                  + Add
                </button>
              </div>
            </div>

            {showAddTask && (
              <form onSubmit={handleAddTask} className="flex gap-2">
                <input
                  type="text"
                  value={newTaskText}
                  onChange={(e) => setNewTaskText(e.target.value)}
                  placeholder="Task title..."
                  className="flex-1 rounded border border-warm-border bg-soft-ivory px-3 py-1.5 text-[13px] focus:bg-white focus:border-cherry focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded bg-cherry text-white text-[12px] font-medium hover:bg-cherry-hover"
                >
                  Save
                </button>
              </form>
            )}

            <div className="flex flex-col gap-3">
              {state.tasks.map((task) => (
                <label
                  key={task.id}
                  className="flex items-start gap-3 p-3 rounded-lg border border-warm-border bg-soft-ivory cursor-pointer hover:border-matcha-deep transition-colors"
                >
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleDashboardTask(task.id)}
                    className="mt-0.5 rounded border-warm-border text-cherry focus:ring-cherry accent-cherry"
                  />
                  <div className="flex-1 min-w-0">
                    <p
                      className={`text-[13px] font-medium ${
                        task.completed
                          ? 'text-light-on-surface-variant line-through'
                          : 'text-charcoal-brown'
                      }`}
                    >
                      {task.title}
                    </p>
                    <p
                      className={`text-[12px] font-medium mt-0.5 tabular-nums ${
                        !task.completed && task.urgent
                          ? 'text-cherry'
                          : 'text-light-on-surface-variant'
                      }`}
                    >
                      {task.completed ? 'Completed' : task.dueLabel}
                    </p>
                  </div>
                </label>
              ))}
            </div>
          </div>

          {/* Recent Activities */}
          <div className="lg:col-span-3 bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
            <h2 className="text-[16px] font-semibold text-charcoal-brown">
              Recent Activities
            </h2>
            <div className="flex flex-col gap-4">
              {state.activities.slice(0, 4).map((act) => (
                <div key={act.id} className="flex items-start gap-3">
                  <span
                    className={`w-2 h-2 rounded-full shrink-0 mt-1.5 ${
                      act.tone === 'burgundy' ? 'bg-cherry' : 'bg-matcha'
                    }`}
                  />
                  <div>
                    <p className="text-[13px] text-charcoal-brown">
                      {act.prefix}{' '}
                      <span className="font-medium">{act.highlight}</span>{' '}
                      {act.suffix}
                    </p>
                    <p className="text-[12px] font-medium text-light-on-surface-variant mt-0.5 tabular-nums">
                      {act.timeAgo}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </AppShell>
  );
}
