import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowLeft, ArrowRight, Plus, Search, X } from 'lucide-react';
import { AppShell } from '../components/AppShell';
import { useAppState } from '../context/AppStateContext';
import { PIPELINE_STAGES } from '../data/initialData';
import { CrmTab, LeadStatus, PipelineStage } from '../types/snapit';

const PAGE_SIZE = 4;
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function CrmWorkspacePage() {
  const {
    state,
    setCrmTab,
    setSelectedCustomerId,
    addLead,
    addCustomerNote,
    toggleCustomerFollowUp,
    moveDealStage,
  } = useAppState();

  const [leadSearch, setLeadSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | LeadStatus>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'name'>('recent');
  const [page, setPage] = useState(1);
  const [selectedLeadIds, setSelectedLeadIds] = useState<string[]>([]);

  const [noteInput, setNoteInput] = useState('');
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [newLeadName, setNewLeadName] = useState('');
  const [newLeadCompany, setNewLeadCompany] = useState('');
  const [newLeadEmail, setNewLeadEmail] = useState('');
  const [draggedDealId, setDraggedDealId] = useState<string | null>(null);

  const filteredLeads = useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    const list = state.leads.filter((lead) => {
      const matchesText =
        !q ||
        lead.name.toLowerCase().includes(q) ||
        lead.company.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q);
      const matchesStatus =
        statusFilter === 'all' || lead.status === statusFilter;
      return matchesText && matchesStatus;
    });

    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name));
    }
    return [...list].sort((a, b) => a.lastContactOrder - b.lastContactOrder);
  }, [state.leads, leadSearch, statusFilter, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const paginatedLeads = filteredLeads.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE
  );

  const selectedCustomer =
    state.leads.find((l) => l.id === state.selectedCustomerId) ?? state.leads[0];

  const allOnPageSelected =
    paginatedLeads.length > 0 &&
    paginatedLeads.every((l) => selectedLeadIds.includes(l.id));

  const toggleSelectAll = () => {
    if (allOnPageSelected) {
      setSelectedLeadIds((prev) =>
        prev.filter((id) => !paginatedLeads.some((l) => l.id === id))
      );
    } else {
      setSelectedLeadIds((prev) => [
        ...new Set([...prev, ...paginatedLeads.map((l) => l.id)]),
      ]);
    }
  };

  const toggleLeadCheckbox = (id: string) => {
    setSelectedLeadIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddLeadSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLeadName.trim() || !newLeadCompany.trim() || !newLeadEmail.trim()) {
      return;
    }
    addLead({
      name: newLeadName,
      company: newLeadCompany,
      email: newLeadEmail,
    });
    setNewLeadName('');
    setNewLeadCompany('');
    setNewLeadEmail('');
    setLeadModalOpen(false);
    setPage(1);
  };

  const handleAddNote = () => {
    if (!selectedCustomer || !noteInput.trim()) return;
    addCustomerNote(selectedCustomer.id, noteInput);
    setNoteInput('');
  };

  const totalPipelineValue = useMemo(
    () =>
      163500 +
      state.deals
        .filter((d) => d.stage !== 'Lost')
        .reduce((sum, d) => sum + d.value, 0),
    [state.deals]
  );

  const shiftStage = (dealId: string, currentStage: PipelineStage, dir: -1 | 1) => {
    const idx = PIPELINE_STAGES.indexOf(currentStage);
    const nextIdx = idx + dir;
    if (nextIdx >= 0 && nextIdx < PIPELINE_STAGES.length) {
      moveDealStage(dealId, PIPELINE_STAGES[nextIdx]);
    }
  };

  const tabs: { id: CrmTab; label: string }[] = [
    { id: 'leads', label: 'All Leads' },
    { id: 'customers', label: 'Customer Profile' },
    { id: 'pipeline', label: 'Sales Pipeline (Kanban)' },
  ];

  return (
    <AppShell>
      <main className="flex-1 p-6 md:p-8 max-w-[1400px] w-full mx-auto flex flex-col gap-6">
        {/* Header + Add Lead CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
              CRM Workspace
            </h1>
            <p className="text-[13px] text-light-on-surface-variant">
              Manage leads, customer profiles, and active pipeline stages.
            </p>
          </div>
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.985 }}
            onClick={() => setLeadModalOpen(true)}
            className="self-start inline-flex items-center gap-2 px-4 py-2.5 rounded bg-cherry text-white hover:bg-cherry-hover text-[14px] font-medium transition-colors duration-150 whitespace-nowrap"
          >
            <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
            <span>Add New Lead</span>
          </motion.button>
        </div>

        {/* CRM Sub-Nav Tabs */}
        <div className="border-b border-warm-border flex items-center gap-6 overflow-x-auto">
          {tabs.map((tab) => {
            const active = state.crmTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCrmTab(tab.id)}
                className={`pb-3 border-b-2 text-[14px] font-medium whitespace-nowrap transition-colors duration-150 ${
                  active
                    ? 'border-cherry text-cherry'
                    : 'border-transparent text-light-on-surface-variant hover:text-charcoal-brown'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          {/* VIEW 1: LEAD MANAGEMENT TABLE */}
          {state.crmTab === 'leads' && (
            <motion.section
              key="crm-leads"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="flex flex-col gap-4"
            >
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-lg border border-warm-border">
                <div className="flex flex-wrap items-center gap-3 flex-1">
                  <div className="relative min-w-[220px] flex-1 max-w-xs">
                    <Search
                      className="w-[18px] h-[18px] text-muted-text absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      value={leadSearch}
                      onChange={(e) => {
                        setLeadSearch(e.target.value);
                        setPage(1);
                      }}
                      placeholder="Filter by name or company..."
                      className="w-full rounded border border-warm-border bg-white pl-9 pr-3 py-2 text-[13px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                    />
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => {
                      setStatusFilter(e.target.value as 'all' | LeadStatus);
                      setPage(1);
                    }}
                    className="rounded border border-warm-border bg-white px-3 py-2 text-[13px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="Qualified">Qualified</option>
                    <option value="Proposal">Proposal</option>
                    <option value="Contacted">Contacted</option>
                    <option value="New">New</option>
                  </select>
                </div>
                <div className="flex items-center gap-3">
                  {selectedLeadIds.length > 0 && (
                    <span className="text-[12px] font-medium text-cherry tabular-nums">
                      {selectedLeadIds.length} selected
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      setSortBy((prev) => (prev === 'recent' ? 'name' : 'recent'))
                    }
                    className="px-3 py-2 rounded border border-warm-border bg-soft-ivory text-charcoal-brown hover:bg-matcha-soft text-[12px] font-medium transition-colors duration-150 whitespace-nowrap"
                  >
                    Sort: {sortBy === 'recent' ? 'Last Contact' : 'Name (A–Z)'}
                  </button>
                </div>
              </div>

              {/* Table */}
              <div className="bg-white rounded-lg border border-warm-border overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[820px]">
                  <thead className="bg-light-surface-container-low border-b border-warm-border">
                    <tr>
                      <th scope="col" className="px-4 py-3 w-10">
                        <input
                          type="checkbox"
                          checked={allOnPageSelected}
                          onChange={toggleSelectAll}
                          aria-label="Select all leads"
                          className="rounded border-warm-border text-cherry focus:ring-cherry accent-cherry"
                        />
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant">
                        Lead Name
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant">
                        Company
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant">
                        Email
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant">
                        Lead Source
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant">
                        Status
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant">
                        Assigned To
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant">
                        Last Contact
                      </th>
                      <th scope="col" className="px-4 py-3 text-[12px] font-medium text-light-on-surface-variant text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-warm-border">
                    {paginatedLeads.length === 0 ? (
                      <tr>
                        <td
                          colSpan={9}
                          className="px-4 py-10 text-center text-[14px] text-light-on-surface-variant"
                        >
                          No leads match your current filter.
                        </td>
                      </tr>
                    ) : (
                      paginatedLeads.map((lead) => (
                        <tr
                          key={lead.id}
                          className="hover:bg-light-surface-container-low transition-colors duration-150"
                        >
                          <td className="px-4 py-3.5">
                            <input
                              type="checkbox"
                              checked={selectedLeadIds.includes(lead.id)}
                              onChange={() => toggleLeadCheckbox(lead.id)}
                              aria-label={`Select ${lead.name}`}
                              className="rounded border-warm-border text-cherry focus:ring-cherry accent-cherry"
                            />
                          </td>
                          <td className="px-4 py-3.5 text-[14px] font-medium text-charcoal-brown">
                            {lead.name}
                          </td>
                          <td className="px-4 py-3.5 text-[14px] text-light-on-surface-variant">
                            {lead.company}
                          </td>
                          <td className="px-4 py-3.5 text-[13px] text-light-on-surface-variant">
                            {lead.email}
                          </td>
                          <td className="px-4 py-3.5 text-[13px] text-charcoal-brown">
                            {lead.source}
                          </td>
                          <td className="px-4 py-3.5">
                            <span
                              className={`px-2.5 py-0.5 rounded text-[12px] font-medium ${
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
                          </td>
                          <td className="px-4 py-3.5 text-[13px] text-charcoal-brown">
                            {lead.assignedTo}
                          </td>
                          <td className="px-4 py-3.5 text-[13px] text-light-on-surface-variant tabular-nums">
                            {lead.lastContact}
                          </td>
                          <td className="px-4 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={() => {
                                setSelectedCustomerId(lead.id);
                                setCrmTab('customers');
                              }}
                              className="text-[12px] font-medium text-cherry hover:underline whitespace-nowrap"
                            >
                              View Profile
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                {/* Pagination */}
                <div className="px-4 py-3 border-t border-warm-border flex items-center justify-between bg-light-surface-container-low">
                  <span className="text-[13px] text-light-on-surface-variant tabular-nums">
                    Showing{' '}
                    {filteredLeads.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}–
                    {Math.min(safePage * PAGE_SIZE, filteredLeads.length)} of{' '}
                    {136 + state.leads.length} leads
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={safePage <= 1}
                      onClick={() => setPage((p) => Math.max(1, p - 1))}
                      className="px-3 py-1 rounded border border-warm-border bg-white text-charcoal-brown hover:bg-soft-ivory text-[12px] font-medium disabled:bg-soft-ivory disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
                    >
                      Previous
                    </button>
                    <button
                      type="button"
                      disabled={safePage >= totalPages}
                      onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                      className="px-3 py-1 rounded border border-warm-border bg-white text-charcoal-brown hover:bg-soft-ivory text-[12px] font-medium disabled:bg-soft-ivory disabled:text-light-on-surface-variant disabled:cursor-not-allowed"
                    >
                      Next
                    </button>
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* VIEW 2: CUSTOMER PROFILE */}
          {state.crmTab === 'customers' && selectedCustomer && (
            <motion.section
              key="crm-customers"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="flex flex-col gap-5"
            >
              {/* Quick Contact Switcher */}
              <div className="bg-white rounded-lg border border-warm-border p-3 flex items-center gap-2 overflow-x-auto">
                <span className="text-[12px] font-medium text-light-on-surface-variant px-2 shrink-0">
                  Customer:
                </span>
                {state.leads.map((lead) => {
                  const active = lead.id === selectedCustomer.id;
                  return (
                    <button
                      key={lead.id}
                      type="button"
                      onClick={() => setSelectedCustomerId(lead.id)}
                      className={`px-3 py-1.5 rounded text-[12px] font-medium whitespace-nowrap transition-colors ${
                        active
                          ? 'bg-cherry text-white'
                          : 'bg-soft-ivory text-charcoal-brown hover:bg-matcha-soft'
                      }`}
                    >
                      {lead.name} · {lead.company}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-4 flex flex-col gap-6">
                  <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                    <div className="flex items-center gap-3.5">
                      <span className="w-12 h-12 rounded-full bg-matcha text-charcoal-brown inline-flex items-center justify-center text-[18px] font-semibold shrink-0">
                        {selectedCustomer.initials}
                      </span>
                      <div>
                        <h2 className="text-[22px] leading-[28px] font-semibold text-charcoal-brown">
                          {selectedCustomer.name}
                        </h2>
                        <p className="text-[13px] text-light-on-surface-variant">
                          {selectedCustomer.roleTitle} · {selectedCustomer.company}
                        </p>
                      </div>
                    </div>
                    <div className="pt-4 border-t border-warm-border flex flex-col gap-2.5 text-[13px]">
                      <div className="flex justify-between gap-3">
                        <span className="text-light-on-surface-variant">Email</span>
                        <span className="text-charcoal-brown truncate">
                          {selectedCustomer.email}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-light-on-surface-variant">Phone</span>
                        <span className="text-charcoal-brown tabular-nums">
                          {selectedCustomer.phone}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-light-on-surface-variant">Location</span>
                        <span className="text-charcoal-brown">
                          {selectedCustomer.location}
                        </span>
                      </div>
                      <div className="flex justify-between gap-3">
                        <span className="text-light-on-surface-variant">Assigned To</span>
                        <span className="text-matcha-deep font-semibold">
                          {selectedCustomer.assignedTo}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-3">
                    <h3 className="text-[16px] font-semibold text-charcoal-brown">
                      Purchase History
                    </h3>
                    {selectedCustomer.purchases.length === 0 ? (
                      <p className="text-[13px] text-light-on-surface-variant py-2">
                        No purchases recorded yet.
                      </p>
                    ) : (
                      <div className="divide-y divide-warm-border">
                        {selectedCustomer.purchases.map((p) => (
                          <div
                            key={p.id}
                            className="py-2.5 flex justify-between items-center gap-3"
                          >
                            <div>
                              <p className="text-[13px] font-medium text-charcoal-brown">
                                {p.title}
                              </p>
                              <p className="text-[12px] font-medium text-light-on-surface-variant tabular-nums">
                                {p.date}
                              </p>
                            </div>
                            <span className="text-[14px] font-medium text-charcoal-brown tabular-nums">
                              ${p.amount.toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="lg:col-span-8 flex flex-col gap-6">
                  <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-4">
                    <h3 className="text-[16px] font-semibold text-charcoal-brown">
                      Communication History &amp; Notes
                    </h3>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={noteInput}
                        onChange={(e) => setNoteInput(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddNote();
                          }
                        }}
                        placeholder="Add an internal note or call summary..."
                        className="flex-1 rounded border border-warm-border bg-soft-ivory px-3.5 py-2 text-[13px] text-charcoal-brown focus:bg-white focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleAddNote}
                        className="px-4 py-2 rounded bg-cherry text-white hover:bg-cherry-hover text-[12px] font-medium transition-colors duration-150 whitespace-nowrap"
                      >
                        Save Note
                      </button>
                    </div>

                    <div className="divide-y divide-warm-border">
                      {selectedCustomer.notes.map((note) => (
                        <div key={note.id} className="py-3">
                          <div className="flex justify-between text-[12px] font-medium text-light-on-surface-variant">
                            <span>
                              {note.channel} · {note.author}
                            </span>
                            <span className="tabular-nums">{note.timestamp}</span>
                          </div>
                          <p className="text-[13px] text-charcoal-brown mt-1">
                            {note.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-warm-border p-6 flex flex-col gap-3">
                    <h3 className="text-[16px] font-semibold text-charcoal-brown">
                      Follow-up Tasks
                    </h3>
                    {selectedCustomer.followUpTasks.map((ft) => (
                      <label
                        key={ft.id}
                        className="flex items-center justify-between gap-3 p-3 rounded border border-warm-border bg-soft-ivory cursor-pointer"
                      >
                        <span className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={ft.completed}
                            onChange={() =>
                              toggleCustomerFollowUp(selectedCustomer.id, ft.id)
                            }
                            className="rounded border-warm-border text-cherry focus:ring-cherry accent-cherry"
                          />
                          <span
                            className={`text-[13px] ${
                              ft.completed
                                ? 'line-through text-light-on-surface-variant'
                                : 'text-charcoal-brown'
                            }`}
                          >
                            {ft.title}
                          </span>
                        </span>
                        <span
                          className={`text-[12px] font-medium tabular-nums ${
                            ft.completed
                              ? 'text-light-on-surface-variant'
                              : 'text-cherry'
                          }`}
                        >
                          {ft.completed ? 'Completed' : ft.dueLabel}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </motion.section>
          )}

          {/* VIEW 3: KANBAN SALES PIPELINE */}
          {state.crmTab === 'pipeline' && (
            <motion.section
              key="crm-pipeline"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="flex flex-col gap-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-[13px] text-light-on-surface-variant">
                  Drag deals between stages or use the arrows to update pipeline status.
                </p>
                <span className="text-[12px] font-semibold text-charcoal-brown tabular-nums">
                  Total Pipeline: ${totalPipelineValue.toLocaleString()}
                </span>
              </div>

              <div className="flex gap-4 overflow-x-auto pb-4">
                {PIPELINE_STAGES.map((stage) => {
                  const stageDeals = state.deals.filter((d) => d.stage === stage);
                  const isQualified = stage === 'Qualified';
                  const isWon = stage === 'Won';
                  const isLost = stage === 'Lost';

                  return (
                    <div
                      key={stage}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={(e) => {
                        e.preventDefault();
                        if (draggedDealId) {
                          moveDealStage(draggedDealId, stage);
                          setDraggedDealId(null);
                        }
                      }}
                      className={`w-[260px] shrink-0 rounded-lg border p-3 flex flex-col gap-3 ${
                        isQualified
                          ? 'bg-white border-matcha-deep'
                          : 'bg-light-surface-container-low border-warm-border'
                      }`}
                    >
                      <div className="flex items-center justify-between px-1">
                        <span
                          className={`text-[12px] font-semibold ${
                            isQualified || isWon
                              ? 'text-matcha-deep'
                              : isLost
                              ? 'text-cherry'
                              : 'text-charcoal-brown'
                          }`}
                        >
                          {stage}
                        </span>
                        <span
                          className={`px-2 py-0.5 rounded text-[11px] font-medium tabular-nums ${
                            isQualified || isWon
                              ? 'bg-matcha-tint text-light-on-primary-container'
                              : isLost
                              ? 'bg-cherry-soft text-cherry'
                              : 'bg-white border border-warm-border text-charcoal-brown'
                          }`}
                        >
                          {stageDeals.length}
                        </span>
                      </div>

                      {stageDeals.length === 0 ? (
                        <p className="text-[13px] text-light-on-surface-variant text-center py-6 border border-dashed border-warm-border rounded">
                          Drop deals here
                        </p>
                      ) : (
                        stageDeals.map((deal) => {
                          const stageIndex = PIPELINE_STAGES.indexOf(stage);
                          return (
                            <div
                              key={deal.id}
                              draggable
                              onDragStart={() => setDraggedDealId(deal.id)}
                              onDragEnd={() => setDraggedDealId(null)}
                              className={`bg-white rounded-lg border border-warm-border p-3.5 shadow-sm cursor-grab flex flex-col gap-2 transition-all hover:border-matcha-deep ${
                                draggedDealId === deal.id ? 'opacity-50' : ''
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-[15px] font-semibold text-charcoal-brown truncate">
                                  {deal.company}
                                </span>
                                <span
                                  className={`px-2 py-0.5 rounded text-[11px] font-medium shrink-0 ${
                                    deal.priority === 'High' ||
                                    deal.priority === 'Urgent'
                                      ? 'bg-cherry-soft text-cherry'
                                      : 'bg-matcha-tint text-light-on-primary-container'
                                  }`}
                                >
                                  {deal.priority}
                                </span>
                              </div>
                              <p className="text-[18px] font-semibold text-matcha-deep tabular-nums">
                                ${deal.value.toLocaleString()}
                              </p>
                              <div className="flex items-center justify-between text-[12px] text-light-on-surface-variant pt-1.5 border-t border-warm-border">
                                <span>{deal.owner}</span>
                                <div className="flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={stageIndex === 0}
                                    onClick={() => shiftStage(deal.id, stage, -1)}
                                    aria-label={`Move ${deal.company} back a stage`}
                                    className="p-1 rounded hover:bg-soft-ivory disabled:opacity-30"
                                  >
                                    <ArrowLeft className="w-3.5 h-3.5" />
                                  </button>
                                  <span className="tabular-nums px-1">
                                    {deal.updatedAgo}
                                  </span>
                                  <button
                                    type="button"
                                    disabled={
                                      stageIndex === PIPELINE_STAGES.length - 1
                                    }
                                    onClick={() => shiftStage(deal.id, stage, 1)}
                                    aria-label={`Advance ${deal.company} to next stage`}
                                    className="p-1 rounded hover:bg-soft-ivory disabled:opacity-30"
                                  >
                                    <ArrowRight className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  );
                })}
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>

      {/* Add New Lead Modal */}
      <AnimatePresence>
        {leadModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal-brown/40">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 6 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 6 }}
              transition={{ duration: 0.18, ease: EASE_OUT }}
              className="bg-white rounded-lg border border-warm-border w-full max-w-md p-6 shadow-lg flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-[22px] leading-[28px] font-semibold text-charcoal-brown">
                  Add New Lead
                </h2>
                <button
                  type="button"
                  onClick={() => setLeadModalOpen(false)}
                  aria-label="Close"
                  className="p-1 rounded hover:bg-soft-ivory"
                >
                  <X className="w-5 h-5" aria-hidden="true" />
                </button>
              </div>
              <form onSubmit={handleAddLeadSubmit} className="flex flex-col gap-3.5">
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-charcoal-brown">
                    Full Name
                  </span>
                  <input
                    required
                    type="text"
                    value={newLeadName}
                    onChange={(e) => setNewLeadName(e.target.value)}
                    placeholder="e.g. Clara Jensen"
                    className="rounded border border-warm-border px-3 py-2 text-[14px] focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-charcoal-brown">
                    Company
                  </span>
                  <input
                    required
                    type="text"
                    value={newLeadCompany}
                    onChange={(e) => setNewLeadCompany(e.target.value)}
                    placeholder="e.g. Jensen Studio"
                    className="rounded border border-warm-border px-3 py-2 text-[14px] focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="text-[12px] font-medium text-charcoal-brown">
                    Email
                  </span>
                  <input
                    required
                    type="email"
                    value={newLeadEmail}
                    onChange={(e) => setNewLeadEmail(e.target.value)}
                    placeholder="clara@jensen.co"
                    className="rounded border border-warm-border px-3 py-2 text-[14px] focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                  />
                </label>
                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setLeadModalOpen(false)}
                    className="px-4 py-2 rounded border border-warm-border bg-white text-charcoal-brown text-[12px] font-medium"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded bg-cherry text-white hover:bg-cherry-hover text-[12px] font-medium"
                  >
                    Save Lead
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
