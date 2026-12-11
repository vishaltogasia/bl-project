import React, { createContext, useContext, useEffect, useState } from 'react';
import { INITIAL_APP_STATE } from '../data/initialData';
import {
  AnalyticsRange,
  AppState,
  AuthMode,
  AutomationTab,
  CrmTab,
  Lead,
  PageRoute,
  PipelineStage,
  WorkspaceConfig,
} from '../types/snapit';

const STORAGE_KEY = 'snapit_workspace_state_v1';

interface NewLeadInput {
  name: string;
  company: string;
  email: string;
  source?: string;
}

interface AppContextValue {
  state: AppState;
  navigate: (route: PageRoute, opts?: { authMode?: AuthMode; crmTab?: CrmTab; automationTab?: AutomationTab; customerId?: string }) => void;
  setAuthMode: (mode: AuthMode) => void;
  setCrmTab: (tab: CrmTab) => void;
  setAutomationTab: (tab: AutomationTab) => void;
  setSelectedCustomerId: (id: string) => void;
  setSelectedWorkflowId: (id: string) => void;
  setAnalyticsRange: (range: AnalyticsRange) => void;
  loginUser: (email: string, nextRoute: 'dashboard' | 'onboarding') => void;
  logoutUser: () => void;
  updateWorkspace: (partial: Partial<WorkspaceConfig>) => void;
  switchWorkspace: (workspaceId: string) => void;
  addLead: (input: NewLeadInput) => void;
  addCustomerNote: (leadId: string, content: string) => void;
  toggleCustomerFollowUp: (leadId: string, taskId: string) => void;
  moveDealStage: (dealId: string, stage: PipelineStage) => void;
  toggleDashboardTask: (taskId: string) => void;
  addDashboardTask: (title: string, dueLabel: string) => void;
  toggleWorkflowStatus: (workflowId: string) => void;
  addWorkflowStep: (workflowId: string, title?: string, meta?: string) => void;
  removeWorkflowStep: (workflowId: string, nodeId: string) => void;
  createWorkflow: (name: string, description: string, templateTrigger?: string) => void;
  markAllActivitiesRead: () => void;
  resetDemoData: () => void;
}

const AppStateContext = createContext<AppContextValue | null>(null);

function loadPersistedState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_APP_STATE;
    const parsed = JSON.parse(raw) as Partial<AppState>;
    return {
      ...INITIAL_APP_STATE,
      ...parsed,
      workspace: {
        ...INITIAL_APP_STATE.workspace,
        ...(parsed.workspace ?? {}),
      },
    };
  } catch {
    return INITIAL_APP_STATE;
  }
}

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(() => loadPersistedState());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const navigate: AppContextValue['navigate'] = (route, opts) => {
    setState((prev) => ({
      ...prev,
      currentRoute: route,
      authMode: opts?.authMode ?? prev.authMode,
      crmTab: opts?.crmTab ?? prev.crmTab,
      automationTab: opts?.automationTab ?? prev.automationTab,
      selectedCustomerId: opts?.customerId ?? prev.selectedCustomerId,
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const setAuthMode = (authMode: AuthMode) =>
    setState((prev) => ({ ...prev, authMode }));

  const setCrmTab = (crmTab: CrmTab) =>
    setState((prev) => ({ ...prev, crmTab }));

  const setAutomationTab = (automationTab: AutomationTab) =>
    setState((prev) => ({ ...prev, automationTab }));

  const setSelectedCustomerId = (selectedCustomerId: string) =>
    setState((prev) => ({ ...prev, selectedCustomerId }));

  const setSelectedWorkflowId = (selectedWorkflowId: string) =>
    setState((prev) => ({ ...prev, selectedWorkflowId }));

  const setAnalyticsRange = (analyticsRange: AnalyticsRange) =>
    setState((prev) => ({ ...prev, analyticsRange }));

  const loginUser = (email: string, nextRoute: 'dashboard' | 'onboarding') => {
    const cleanEmail = email.trim() || 'claire@northwind.co';
    const localPart = cleanEmail.split('@')[0] || 'claire';
    const formattedName =
      cleanEmail.toLowerCase() === 'claire@northwind.co'
        ? 'Claire Mercer'
        : localPart
            .split(/[._-]/)
            .filter(Boolean)
            .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
            .join(' ');
    const initials = formattedName
      .split(' ')
      .map((w) => w.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('');

    setState((prev) => ({
      ...prev,
      isAuthenticated: true,
      userEmail: cleanEmail,
      userName: formattedName || 'Claire Mercer',
      userInitials: initials || 'CM',
      currentRoute: nextRoute,
    }));
    window.scrollTo({ top: 0 });
  };

  const logoutUser = () => {
    setState((prev) => ({
      ...prev,
      isAuthenticated: false,
      currentRoute: 'auth',
      authMode: 'login',
    }));
  };

  const updateWorkspace = (partial: Partial<WorkspaceConfig>) => {
    setState((prev) => {
      const nextName = partial.businessName ?? prev.workspace.businessName;
      const shortName =
        nextName.length > 18 ? nextName.replace(/\s+(Co\.|Inc\.|LLC)$/i, '') : nextName;
      return {
        ...prev,
        workspace: {
          ...prev.workspace,
          ...partial,
          shortName: partial.shortName ?? shortName,
        },
        workspaces: prev.workspaces.map((ws) =>
          ws.id === prev.workspace.id
            ? {
                ...ws,
                name: nextName,
                shortName: shortName,
                initial: nextName.charAt(0).toUpperCase() || ws.initial,
              }
            : ws
        ),
      };
    });
  };

  const switchWorkspace = (workspaceId: string) => {
    setState((prev) => {
      const target = prev.workspaces.find((w) => w.id === workspaceId);
      if (!target) return prev;
      return {
        ...prev,
        workspace: {
          ...prev.workspace,
          id: target.id,
          shortName: target.shortName,
          businessName: target.name,
        },
      };
    });
  };

  const addLead = ({ name, company, email, source = 'Manual Entry' }: NewLeadInput) => {
    const cleanName = name.trim();
    const cleanCompany = company.trim();
    const cleanEmail = email.trim();
    const initials = cleanName
      .split(' ')
      .filter(Boolean)
      .map((p) => p.charAt(0).toUpperCase())
      .slice(0, 2)
      .join('') || 'NL';

    const newLeadId = `lead-${Date.now()}`;
    const newLead: Lead = {
      id: newLeadId,
      name: cleanName,
      initials,
      roleTitle: 'Primary Contact',
      company: cleanCompany,
      email: cleanEmail,
      phone: '+1 (503) 555-0199',
      location: state.workspace.location || 'Portland, OR',
      source,
      status: 'New',
      assignedTo: state.userName,
      lastContact: 'Just now',
      lastContactOrder: 0,
      purchases: [],
      notes: [
        {
          id: `note-${Date.now()}`,
          author: state.userName,
          channel: 'Lead Created',
          timestamp: 'Just now',
          content: `Added ${cleanName} from ${cleanCompany} to CRM pipeline.`,
        },
      ],
      followUpTasks: [
        {
          id: `ft-${Date.now()}`,
          title: `Send introductory outreach to ${cleanName}`,
          dueLabel: 'Due Tomorrow',
          completed: false,
        },
      ],
    };

    const newDeal = {
      id: `deal-${Date.now()}`,
      company: cleanCompany,
      leadId: newLeadId,
      priority: 'Medium' as const,
      value: 12500,
      owner: state.userName.split(' ')[0] + ' ' + (state.userName.split(' ')[1]?.charAt(0) ?? '') + '.',
      updatedAgo: 'Just now',
      stage: 'New Leads' as PipelineStage,
    };

    setState((prev) => {
      const welcomeActive = prev.workflows.find(
        (w) => w.id === 'wf-welcome' && w.status === 'Active'
      );
      const updatedWorkflows = welcomeActive
        ? prev.workflows.map((w) =>
            w.id === 'wf-welcome' ? { ...w, runs: w.runs + 1 } : w
          )
        : prev.workflows;

      const newActivities = [
        {
          id: `act-${Date.now()}`,
          prefix: welcomeActive ? 'Workflow' : 'Lead added:',
          highlight: welcomeActive ? 'New Lead Welcome' : cleanName,
          suffix: welcomeActive
            ? `triggered for ${cleanName}.`
            : `(${cleanCompany}) added to CRM.`,
          timeAgo: 'Just now',
          tone: 'olive' as const,
          read: false,
        },
        ...prev.activities,
      ];

      return {
        ...prev,
        leads: [newLead, ...prev.leads],
        deals: [newDeal, ...prev.deals],
        workflows: updatedWorkflows,
        activities: newActivities.slice(0, 10),
      };
    });
  };

  const addCustomerNote = (leadId: string, content: string) => {
    const trimmed = content.trim();
    if (!trimmed) return;
    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              lastContact: 'Just now',
              notes: [
                {
                  id: `note-${Date.now()}`,
                  author: prev.userName,
                  channel: 'Note',
                  timestamp: 'Just now',
                  content: trimmed,
                },
                ...lead.notes,
              ],
            }
          : lead
      ),
    }));
  };

  const toggleCustomerFollowUp = (leadId: string, taskId: string) => {
    setState((prev) => ({
      ...prev,
      leads: prev.leads.map((lead) =>
        lead.id === leadId
          ? {
              ...lead,
              followUpTasks: lead.followUpTasks.map((t) =>
                t.id === taskId ? { ...t, completed: !t.completed } : t
              ),
            }
          : lead
      ),
    }));
  };

  const moveDealStage = (dealId: string, stage: PipelineStage) => {
    setState((prev) => {
      const targetDeal = prev.deals.find((d) => d.id === dealId);
      if (!targetDeal || targetDeal.stage === stage) return prev;

      return {
        ...prev,
        deals: prev.deals.map((d) =>
          d.id === dealId ? { ...d, stage, updatedAgo: 'Just now' } : d
        ),
        activities: [
          {
            id: `act-${Date.now()}`,
            prefix: `${prev.userName} moved`,
            highlight: targetDeal.company,
            suffix: `to ${stage}.`,
            timeAgo: 'Just now',
            tone: (stage === 'Lost' || stage === 'Negotiation' ? 'burgundy' : 'olive') as 'olive' | 'burgundy',
            read: false,
          },
          ...prev.activities,
        ].slice(0, 10),
      };
    });
  };

  const toggleDashboardTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((t) =>
        t.id === taskId ? { ...t, completed: !t.completed } : t
      ),
    }));
  };

  const addDashboardTask = (title: string, dueLabel: string) => {
    const clean = title.trim();
    if (!clean) return;
    setState((prev) => ({
      ...prev,
      tasks: [
        {
          id: `task-${Date.now()}`,
          title: clean,
          dueLabel: dueLabel.trim() || 'Today, 5:00 PM',
          urgent: false,
          completed: false,
        },
        ...prev.tasks,
      ],
    }));
  };

  const toggleWorkflowStatus = (workflowId: string) => {
    setState((prev) => ({
      ...prev,
      workflows: prev.workflows.map((w) =>
        w.id === workflowId
          ? { ...w, status: w.status === 'Active' ? 'Paused' : 'Active' }
          : w
      ),
    }));
  };

  const addWorkflowStep = (
    workflowId: string,
    title = 'Notify Account Owner',
    meta = 'Slack / Email'
  ) => {
    setState((prev) => ({
      ...prev,
      workflows: prev.workflows.map((w) =>
        w.id === workflowId
          ? {
              ...w,
              nodes: [
                ...w.nodes,
                {
                  id: `wn-${Date.now()}`,
                  kind: 'Action',
                  title,
                  meta,
                  icon: 'notify',
                },
              ],
            }
          : w
      ),
    }));
  };

  const removeWorkflowStep = (workflowId: string, nodeId: string) => {
    setState((prev) => ({
      ...prev,
      workflows: prev.workflows.map((w) =>
        w.id === workflowId
          ? { ...w, nodes: w.nodes.filter((n) => n.id !== nodeId) }
          : w
      ),
    }));
  };

  const createWorkflow = (
    name: string,
    description: string,
    templateTrigger = 'Deal Stage Changed'
  ) => {
    const id = `wf-${Date.now()}`;
    setState((prev) => ({
      ...prev,
      selectedWorkflowId: id,
      workflows: [
        {
          id,
          name: name.trim() || 'Custom Automation',
          description: description.trim() || 'Automated rule sequence created in Snapit.',
          status: 'Active',
          runs: 1,
          nodes: [
            {
              id: `wn-${Date.now()}-1`,
              kind: 'Trigger',
              title: templateTrigger,
              meta: 'CRM',
              icon: 'bolt',
            },
            {
              id: `wn-${Date.now()}-2`,
              kind: 'Action',
              title: 'Create Branded Invoice',
              meta: 'Billing',
              icon: 'invoice',
            },
          ],
        },
        ...prev.workflows,
      ],
    }));
  };

  const markAllActivitiesRead = () => {
    setState((prev) => ({
      ...prev,
      activities: prev.activities.map((a) => ({ ...a, read: true })),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(INITIAL_APP_STATE);
  };

  return (
    <AppStateContext.Provider
      value={{
        state,
        navigate,
        setAuthMode,
        setCrmTab,
        setAutomationTab,
        setSelectedCustomerId,
        setSelectedWorkflowId,
        setAnalyticsRange,
        loginUser,
        logoutUser,
        updateWorkspace,
        switchWorkspace,
        addLead,
        addCustomerNote,
        toggleCustomerFollowUp,
        moveDealStage,
        toggleDashboardTask,
        addDashboardTask,
        toggleWorkflowStatus,
        addWorkflowStep,
        removeWorkflowStep,
        createWorkflow,
        markAllActivitiesRead,
        resetDemoData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used inside AppStateProvider');
  }
  return ctx;
}
