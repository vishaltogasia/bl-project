import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BellRing,
  CheckCircle2,
  Download,
  GitFork,
  Mail,
  Plus,
  Receipt,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useAppState } from '../context/AppStateContext';
import { AnalyticsRange, WorkflowNode } from '../types/snapit';

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

const ANALYTICS_DATA: Record<
  AnalyticsRange,
  {
    revenue: string;
    revDelta: string;
    bars: number[];
    conversion: string;
    convDelta: string;
    leadToQualified: string;
    qualifiedToWon: string;
    dealsWon: string;
    dealsDelta: string;
    avgDeal: string;
    customers: string;
    custDelta: string;
    retention: string;
    sla: string;
    slaDelta: string;
    responseTime: string;
    taskRate: string;
    taskDelta: string;
    taskFraction: string;
  }
> = {
  '30d': {
    revenue: '$148,920',
    revDelta: '+14.2%',
    bars: [32, 40, 36, 50, 56, 62, 68],
    conversion: '28.4%',
    convDelta: '+3.1%',
    leadToQualified: '64.0%',
    qualifiedToWon: '44.3%',
    dealsWon: '38 Deals Won',
    dealsDelta: '+9.8%',
    avgDeal: '$16,240',
    customers: '1,284',
    custDelta: '+6.4%',
    retention: '108.2%',
    sla: '94.2% SLA',
    slaDelta: '+2.4%',
    responseTime: '11 minutes',
    taskRate: '89.6%',
    taskDelta: '+4.5%',
    taskFraction: '312 of 348',
  },
  '90d': {
    revenue: '$419,400',
    revDelta: '+18.6%',
    bars: [28, 34, 42, 46, 54, 60, 68],
    conversion: '26.9%',
    convDelta: '+4.2%',
    leadToQualified: '61.5%',
    qualifiedToWon: '43.7%',
    dealsWon: '104 Deals Won',
    dealsDelta: '+12.4%',
    avgDeal: '$15,890',
    customers: '1,284',
    custDelta: '+11.2%',
    retention: '109.4%',
    sla: '93.1% SLA',
    slaDelta: '+1.9%',
    responseTime: '13 minutes',
    taskRate: '87.4%',
    taskDelta: '+3.8%',
    taskFraction: '918 of 1,050',
  },
  ytd: {
    revenue: '$1,624,800',
    revDelta: '+24.1%',
    bars: [22, 29, 35, 44, 52, 61, 68],
    conversion: '27.8%',
    convDelta: '+5.0%',
    leadToQualified: '63.2%',
    qualifiedToWon: '44.0%',
    dealsWon: '412 Deals Won',
    dealsDelta: '+19.5%',
    avgDeal: '$15,420',
    customers: '1,284',
    custDelta: '+22.8%',
    retention: '111.0%',
    sla: '94.8% SLA',
    slaDelta: '+3.1%',
    responseTime: '10 minutes',
    taskRate: '90.2%',
    taskDelta: '+5.1%',
    taskFraction: '3,842 of 4,260',
  },
};

function renderNodeIcon(icon: WorkflowNode['icon']) {
  switch (icon) {
    case 'bolt':
      return <Zap className="w-[18px] h-[18px]" aria-hidden="true" />;
    case 'split':
      return <GitFork className="w-[18px] h-[18px]" aria-hidden="true" />;
    case 'mail':
      return <Mail className="w-[18px] h-[18px]" aria-hidden="true" />;
    case 'task':
      return <CheckCircle2 className="w-[18px] h-[18px]" aria-hidden="true" />;
    case 'invoice':
      return <Receipt className="w-[18px] h-[18px]" aria-hidden="true" />;
    default:
      return <BellRing className="w-[18px] h-[18px]" aria-hidden="true" />;
  }
}

export function AutomationAnalyticsPage() {
  const {
    state,
    setAutomationTab,
    setSelectedWorkflowId,
    setAnalyticsRange,
    toggleWorkflowStatus,
    addWorkflowStep,
    removeWorkflowStep,
    createWorkflow,
  } = useAppState();

  const [saveToast, setSaveToast] = useState(false);
  const [stepPickerOpen, setStepPickerOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newWfName, setNewWfName] = useState('');
  const [newWfDesc, setNewWfDesc] = useState('');

  const activeWorkflow =
    state.workflows.find((w) => w.id === state.selectedWorkflowId) ??
    state.workflows[0];

  const metrics = ANALYTICS_DATA[state.analyticsRange];

  const handleSaveWorkflow = () => {
    setSaveToast(true);
    setTimeout(() => setSaveToast(false), 2200);
  };

  const handleCreateWorkflowSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWfName.trim()) return;
    createWorkflow(newWfName, newWfDesc);
    setNewWfName('');
    setNewWfDesc('');
    setCreateModalOpen(false);
  };

  const handleDownloadReport = () => {
    const rows = [
      ['Metric', 'Value', 'Delta', 'Period'],
      ['Revenue Analytics', metrics.revenue, metrics.revDelta, state.analyticsRange],
      ['Lead Conversion', metrics.conversion, metrics.convDelta, state.analyticsRange],
      ['Sales Performance', metrics.dealsWon, metrics.dealsDelta, state.analyticsRange],
      ['Customer Growth', metrics.customers, metrics.custDelta, state.analyticsRange],
      ['Team Performance', metrics.sla, metrics.slaDelta, state.analyticsRange],
      ['Task Completion', metrics.taskRate, metrics.taskDelta, state.analyticsRange],
    ];
    const csv = rows.map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `snapit-analytics-${state.analyticsRange}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <AppShell>
      <main className="flex-1 p-6 md:p-8 max-w-[1400px] w-full mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
              Automation &amp; Analytics
            </h1>
            <p className="text-[13px] text-light-on-surface-variant">
              Build rule-based workflows and track business performance.
            </p>
          </div>

          <div className="inline-grid grid-cols-2 p-1 rounded-lg bg-white border border-warm-border self-start">
            <button
              type="button"
              onClick={() => setAutomationTab('automations')}
              className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors duration-150 whitespace-nowrap ${
                state.automationTab === 'automations'
                  ? 'bg-cherry text-white'
                  : 'text-light-on-surface-variant hover:text-charcoal-brown'
              }`}
            >
              Workflow Builder
            </button>
            <button
              type="button"
              onClick={() => setAutomationTab('analytics')}
              className={`px-4 py-1.5 rounded text-[12px] font-medium transition-colors duration-150 whitespace-nowrap ${
                state.automationTab === 'analytics'
                  ? 'bg-cherry text-white'
                  : 'text-light-on-surface-variant hover:text-charcoal-brown'
              }`}
            >
              Analytics Dashboard
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {/* MODULE A: WORKFLOW AUTOMATION BUILDER */}
          {state.automationTab === 'automations' && activeWorkflow && (
            <motion.section
              key="aa-automations"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              {/* Left Sidebar: Workflows & Templates */}
              <div className="lg:col-span-4 flex flex-col gap-4">
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => setCreateModalOpen(true)}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded bg-cherry text-white hover:bg-cherry-hover text-[14px] font-medium transition-colors duration-150"
                >
                  <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Create Automation</span>
                </motion.button>

                <div className="bg-white rounded-lg border border-warm-border p-4 flex flex-col gap-3">
                  <h2 className="text-[16px] font-semibold text-charcoal-brown">
                    Active &amp; Draft Workflows
                  </h2>
                  <div className="flex flex-col gap-2">
                    {state.workflows.map((wf) => {
                      const selected = wf.id === activeWorkflow.id;
                      return (
                        <button
                          key={wf.id}
                          type="button"
                          onClick={() => setSelectedWorkflowId(wf.id)}
                          className={`p-3 rounded-lg flex items-center justify-between gap-2 text-left transition-colors ${
                            selected
                              ? 'border-2 border-matcha-deep bg-matcha-soft'
                              : 'border border-warm-border bg-white hover:border-matcha-deep'
                          }`}
                        >
                          <div>
                            <p className="text-[14px] font-medium text-charcoal-brown">
                              {wf.name}
                            </p>
                            <p className="text-[13px] text-light-on-surface-variant tabular-nums">
                              {wf.status === 'Draft'
                                ? `Draft · ${wf.nodes.length} steps`
                                : `${wf.status} · ${wf.runs.toLocaleString()} runs`}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-[11px] font-medium shrink-0 ${
                              wf.status === 'Active'
                                ? selected
                                  ? 'bg-matcha text-charcoal-brown font-semibold'
                                  : 'bg-matcha-tint text-light-on-primary-container'
                                : wf.status === 'Paused'
                                ? 'bg-cherry-soft text-cherry'
                                : 'bg-light-surface-container-high text-charcoal-brown'
                            }`}
                          >
                            {wf.status}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-white rounded-lg border border-warm-border p-4 flex flex-col gap-3">
                  <h2 className="text-[16px] font-semibold text-charcoal-brown">
                    Templates &amp; History
                  </h2>
                  <div className="flex flex-col gap-2 text-[13px]">
                    <button
                      type="button"
                      onClick={() =>
                        createWorkflow(
                          'Deal Won → Create Invoice',
                          'Generates a branded invoice immediately when a deal moves to Won.',
                          'Deal Stage Moved to Won'
                        )
                      }
                      className="p-2.5 rounded bg-soft-ivory border border-warm-border hover:border-cherry flex items-center justify-between text-left transition-colors"
                    >
                      <span>Deal Won → Create Invoice</span>
                      <span className="text-[12px] font-semibold text-cherry">
                        Use
                      </span>
                    </button>
                    <div className="p-2.5 rounded bg-soft-ivory border border-warm-border flex items-center justify-between">
                      <span>Last Run: Elena Rostova</span>
                      <span className="text-[12px] font-medium text-light-on-surface-variant tabular-nums">
                        14m ago
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Canvas: Visual Workflow Builder */}
              <div className="lg:col-span-8 bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-5">
                <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-warm-border">
                  <div>
                    <h2 className="text-[22px] leading-[28px] font-semibold text-charcoal-brown">
                      {activeWorkflow.name}
                    </h2>
                    <p className="text-[13px] text-light-on-surface-variant">
                      {activeWorkflow.description}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    {saveToast && (
                      <span className="text-[12px] font-semibold text-matcha-deep">
                        Saved
                      </span>
                    )}
                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={activeWorkflow.status === 'Active'}
                        onChange={() => toggleWorkflowStatus(activeWorkflow.id)}
                        className="rounded border-warm-border text-cherry focus:ring-cherry accent-cherry"
                      />
                      <span
                        className={`text-[12px] font-semibold ${
                          activeWorkflow.status === 'Active'
                            ? 'text-matcha-deep'
                            : 'text-cherry'
                        }`}
                      >
                        {activeWorkflow.status}
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={handleSaveWorkflow}
                      className="px-4 py-2 rounded bg-cherry text-white hover:bg-cherry-hover text-[12px] font-medium transition-colors duration-150"
                    >
                      Save Workflow
                    </button>
                  </div>
                </div>

                {/* Ivory Workflow Canvas */}
                <div className="bg-soft-ivory rounded-lg border border-warm-border p-6 md:p-8 flex flex-col items-center gap-2">
                  {activeWorkflow.nodes.map((node, index) => {
                    const isTrigger = node.kind === 'Trigger';
                    const isCondition = node.kind === 'Condition';
                    return (
                      <React.Fragment key={node.id}>
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.22,
                            delay: index * 0.04,
                            ease: EASE_OUT,
                          }}
                          className={`w-full max-w-md bg-white rounded-lg p-4 shadow-sm flex items-center justify-between gap-3 ${
                            isCondition
                              ? 'border-2 border-cherry'
                              : isTrigger
                              ? 'border-2 border-matcha-deep'
                              : 'border border-matcha-deep'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <span
                              className={`w-9 h-9 rounded inline-flex items-center justify-center shrink-0 ${
                                isCondition
                                  ? 'bg-cherry text-white'
                                  : isTrigger
                                  ? 'bg-matcha text-charcoal-brown'
                                  : 'bg-matcha-tint text-matcha-deep'
                              }`}
                            >
                              {renderNodeIcon(node.icon)}
                            </span>
                            <div>
                              <span
                                className={`text-[11px] font-semibold tracking-wide ${
                                  isCondition ? 'text-cherry' : 'text-matcha-deep'
                                }`}
                              >
                                {node.kind}
                              </span>
                              <p className="text-[15px] font-semibold text-charcoal-brown">
                                {node.title}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[12px] font-medium text-light-on-surface-variant">
                              {node.meta}
                            </span>
                            {index > 0 && activeWorkflow.nodes.length > 2 && (
                              <button
                                type="button"
                                onClick={() =>
                                  removeWorkflowStep(activeWorkflow.id, node.id)
                                }
                                aria-label={`Remove ${node.title}`}
                                className="p-1 rounded text-light-on-surface-variant hover:text-cherry hover:bg-soft-ivory"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </motion.div>
                        <div className="w-0.5 h-6 bg-warm-border" />
                      </React.Fragment>
                    );
                  })}

                  <div className="relative flex flex-col items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setStepPickerOpen((v) => !v)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-warm-border bg-white text-charcoal-brown hover:border-cherry text-[12px] font-medium transition-colors duration-150"
                    >
                      <Plus className="w-4 h-4" aria-hidden="true" />
                      <span>Add Step</span>
                    </button>

                    <AnimatePresence>
                      {stepPickerOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: -4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.15 }}
                          className="mt-2 bg-white rounded-lg border border-warm-border shadow-md p-2 flex flex-wrap justify-center gap-2 max-w-md"
                        >
                          {[
                            { title: 'Notify Account Owner', meta: 'Slack / Email' },
                            { title: 'Send Follow-up Email', meta: 'Template #4' },
                            { title: 'Create Onboarding Task', meta: '+48 hrs' },
                            { title: 'Generate Draft Invoice', meta: 'Billing' },
                          ].map((step) => (
                            <button
                              key={step.title}
                              type="button"
                              onClick={() => {
                                addWorkflowStep(
                                  activeWorkflow.id,
                                  step.title,
                                  step.meta
                                );
                                setStepPickerOpen(false);
                              }}
                              className="px-3 py-1.5 rounded bg-soft-ivory hover:bg-matcha-tint text-[12px] font-medium text-charcoal-brown transition-colors"
                            >
                              {step.title}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* MODULE B: ANALYTICS DASHBOARD */}
          {state.automationTab === 'analytics' && (
            <motion.section
              key="aa-analytics"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="flex flex-col gap-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-lg border border-warm-border">
                <div className="flex items-center gap-3">
                  <span className="text-[12px] font-medium text-light-on-surface-variant">
                    Date Range:
                  </span>
                  <select
                    value={state.analyticsRange}
                    onChange={(e) =>
                      setAnalyticsRange(e.target.value as AnalyticsRange)
                    }
                    className="rounded border border-warm-border bg-soft-ivory px-3 py-1.5 text-[13px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                  >
                    <option value="30d">Last 30 Days</option>
                    <option value="90d">Last 90 Days</option>
                    <option value="ytd">Year to Date (2026)</option>
                  </select>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={handleDownloadReport}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded bg-cherry text-white hover:bg-cherry-hover text-[12px] font-medium transition-colors duration-150 whitespace-nowrap"
                >
                  <Download className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Download Report</span>
                </motion.button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {/* 1. Revenue Analytics */}
                <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-[16px] font-semibold text-charcoal-brown">
                        Revenue Analytics
                      </h2>
                      <p className="text-[28px] leading-[34px] font-semibold text-charcoal-brown mt-1 tabular-nums">
                        {metrics.revenue}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-matcha-tint text-light-on-primary-container text-[12px] font-semibold tabular-nums">
                      {metrics.revDelta}
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 260 80"
                    className="w-full h-20"
                    aria-label="Revenue analytics chart"
                  >
                    {metrics.bars.map((h, i) => (
                      <motion.rect
                        key={`${state.analyticsRange}-${i}`}
                        initial={{ scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        transition={{ duration: 0.35, delay: i * 0.04, ease: EASE_OUT }}
                        style={{ transformOrigin: `${10 + i * 36 + 11}px 74px` }}
                        x={10 + i * 36}
                        y={74 - h}
                        width="22"
                        height={h}
                        rx="3"
                        fill={i === metrics.bars.length - 1 ? '#780F0F' : '#ACC048'}
                      />
                    ))}
                  </svg>
                </div>

                {/* 2. Lead Conversion */}
                <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-[16px] font-semibold text-charcoal-brown">
                        Lead Conversion
                      </h2>
                      <p className="text-[28px] leading-[34px] font-semibold text-charcoal-brown mt-1 tabular-nums">
                        {metrics.conversion}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-matcha-tint text-light-on-primary-container text-[12px] font-semibold tabular-nums">
                      {metrics.convDelta}
                    </span>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <div className="flex justify-between text-[13px]">
                      <span>Lead → Qualified</span>
                      <span className="tabular-nums font-medium">
                        {metrics.leadToQualified}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-soft-ivory">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.45, ease: EASE_OUT }}
                        style={{ width: metrics.leadToQualified, transformOrigin: 'left' }}
                        className="h-full bg-matcha rounded-full"
                      />
                    </div>
                    <div className="flex justify-between text-[13px]">
                      <span>Qualified → Won</span>
                      <span className="tabular-nums font-medium">
                        {metrics.qualifiedToWon}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-soft-ivory">
                      <motion.div
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.45, delay: 0.08, ease: EASE_OUT }}
                        style={{ width: metrics.qualifiedToWon, transformOrigin: 'left' }}
                        className="h-full bg-cherry rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* 3. Sales Performance */}
                <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-[16px] font-semibold text-charcoal-brown">
                        Sales Performance
                      </h2>
                      <p className="text-[28px] leading-[34px] font-semibold text-charcoal-brown mt-1 tabular-nums">
                        {metrics.dealsWon}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-cherry-soft text-cherry text-[12px] font-semibold tabular-nums">
                      {metrics.dealsDelta}
                    </span>
                  </div>
                  <p className="text-[13px] text-light-on-surface-variant">
                    Average deal size rose to{' '}
                    <span className="text-charcoal-brown font-medium tabular-nums">
                      {metrics.avgDeal}
                    </span>{' '}
                    with an 18-day close cycle.
                  </p>
                </div>

                {/* 4. Customer Growth */}
                <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-[16px] font-semibold text-charcoal-brown">
                        Customer Growth
                      </h2>
                      <p className="text-[28px] leading-[34px] font-semibold text-charcoal-brown mt-1 tabular-nums">
                        {metrics.customers}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-matcha-tint text-light-on-primary-container text-[12px] font-semibold tabular-nums">
                      {metrics.custDelta}
                    </span>
                  </div>
                  <p className="text-[13px] text-light-on-surface-variant">
                    Net retention sits at{' '}
                    <span className="text-charcoal-brown font-medium tabular-nums">
                      {metrics.retention}
                    </span>{' '}
                    across annual accounts.
                  </p>
                </div>

                {/* 5. Team Performance */}
                <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-[16px] font-semibold text-charcoal-brown">
                        Team Performance
                      </h2>
                      <p className="text-[28px] leading-[34px] font-semibold text-charcoal-brown mt-1 tabular-nums">
                        {metrics.sla}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-matcha-tint text-light-on-primary-container text-[12px] font-semibold tabular-nums">
                      {metrics.slaDelta}
                    </span>
                  </div>
                  <p className="text-[13px] text-light-on-surface-variant">
                    Median first response time is{' '}
                    <span className="text-charcoal-brown font-medium tabular-nums">
                      {metrics.responseTime}
                    </span>
                    .
                  </p>
                </div>

                {/* 6. Task Completion */}
                <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h2 className="text-[16px] font-semibold text-charcoal-brown">
                        Task Completion
                      </h2>
                      <p className="text-[28px] leading-[34px] font-semibold text-charcoal-brown mt-1 tabular-nums">
                        {metrics.taskRate}
                      </p>
                    </div>
                    <span className="px-2.5 py-0.5 rounded bg-matcha-tint text-light-on-primary-container text-[12px] font-semibold tabular-nums">
                      {metrics.taskDelta}
                    </span>
                  </div>
                  <p className="text-[13px] text-light-on-surface-variant">
                    <span className="text-charcoal-brown font-medium tabular-nums">
                      {metrics.taskFraction}
                    </span>{' '}
                    scheduled follow-ups completed on time.
                  </p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Create Automation Modal */}
      <AnimatePresence>
        {createModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-brown/40">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="bg-white rounded-lg border border-warm-border w-full max-w-md p-6 shadow-lg flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[20px] font-semibold text-charcoal-brown">
                  Create Automation
                </h2>
                <button
                  type="button"
                  onClick={() => setCreateModalOpen(false)}
                  aria-label="Close"
                  className="p-1 rounded hover:bg-soft-ivory"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <form onSubmit={handleCreateWorkflowSubmit} className="flex flex-col gap-3.5">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-charcoal-brown">
                    Workflow Name
                  </span>
                  <input
                    required
                    type="text"
                    value={newWfName}
                    onChange={(e) => setNewWfName(e.target.value)}
                    placeholder="e.g. Enterprise Proposal Follow-up"
                    className="rounded border border-warm-border px-3 py-2 text-[14px] focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-charcoal-brown">
                    Description
                  </span>
                  <input
                    type="text"
                    value={newWfDesc}
                    onChange={(e) => setNewWfDesc(e.target.value)}
                    placeholder="What triggers and actions should run?"
                    className="rounded border border-warm-border px-3 py-2 text-[14px] focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                  />
                </label>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setCreateModalOpen(false)}
                    className="px-4 py-2 rounded border border-warm-border bg-white text-charcoal-brown text-[12px] font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-cherry text-white hover:bg-cherry-hover text-[12px] font-medium"
                  >
                    Create Workflow
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppShell>
  );
}
