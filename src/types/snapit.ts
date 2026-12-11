export type PageRoute =
  | 'landing'
  | 'auth'
  | 'onboarding'
  | 'dashboard'
  | 'crm'
  | 'automation';

export type AuthMode = 'login' | 'register';

export type CrmTab = 'leads' | 'customers' | 'pipeline';

export type AutomationTab = 'automations' | 'analytics';

export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal';

export type PipelineStage =
  | 'New Leads'
  | 'Contacted'
  | 'Qualified'
  | 'Proposal'
  | 'Negotiation'
  | 'Won'
  | 'Lost';

export type AnalyticsRange = '30d' | '90d' | 'ytd';

export interface TeamMemberInvite {
  id: string;
  email: string;
  role: 'Admin' | 'Manager' | 'Employee';
}

export interface WorkspaceConfig {
  id: string;
  shortName: string;
  businessName: string;
  website: string;
  businessEmail: string;
  phone: string;
  location: string;
  industry: string;
  teamMembers: TeamMemberInvite[];
  goals: string[];
  pipelineTemplate: string;
  currency: string;
  onboardingCompleted: boolean;
}

export interface CustomerNote {
  id: string;
  author: string;
  channel: string;
  timestamp: string;
  content: string;
}

export interface PurchaseRecord {
  id: string;
  title: string;
  date: string;
  amount: number;
}

export interface FollowUpTask {
  id: string;
  title: string;
  dueLabel: string;
  completed: boolean;
}

export interface Lead {
  id: string;
  name: string;
  initials: string;
  roleTitle: string;
  company: string;
  email: string;
  phone: string;
  location: string;
  source: string;
  status: LeadStatus;
  assignedTo: string;
  lastContact: string;
  lastContactOrder: number;
  purchases: PurchaseRecord[];
  notes: CustomerNote[];
  followUpTasks: FollowUpTask[];
}

export interface PipelineDeal {
  id: string;
  company: string;
  leadId?: string;
  priority: 'Low' | 'Medium' | 'Normal' | 'High' | 'Urgent' | 'Closed';
  value: number;
  owner: string;
  updatedAgo: string;
  stage: PipelineStage;
}

export interface DashboardTask {
  id: string;
  title: string;
  dueLabel: string;
  urgent?: boolean;
  completed: boolean;
}

export interface ActivityItem {
  id: string;
  prefix: string;
  highlight: string;
  suffix: string;
  timeAgo: string;
  tone: 'olive' | 'burgundy';
  read?: boolean;
}

export interface WorkflowNode {
  id: string;
  kind: 'Trigger' | 'Condition' | 'Action';
  title: string;
  meta: string;
  icon: 'bolt' | 'split' | 'mail' | 'task' | 'notify' | 'invoice';
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  status: 'Active' | 'Paused' | 'Draft';
  runs: number;
  nodes: WorkflowNode[];
}

export interface AppState {
  currentRoute: PageRoute;
  authMode: AuthMode;
  crmTab: CrmTab;
  automationTab: AutomationTab;
  selectedCustomerId: string;
  selectedWorkflowId: string;
  analyticsRange: AnalyticsRange;
  isAuthenticated: boolean;
  userName: string;
  userInitials: string;
  userEmail: string;
  workspace: WorkspaceConfig;
  workspaces: { id: string; shortName: string; name: string; initial: string }[];
  leads: Lead[];
  deals: PipelineDeal[];
  tasks: DashboardTask[];
  activities: ActivityItem[];
  workflows: Workflow[];
}
