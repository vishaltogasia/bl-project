import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  Briefcase,
  CheckCircle2,
  Cpu,
  Factory,
  GraduationCap,
  Plus,
  Shapes,
  ShoppingBag,
  Stethoscope,
  Store,
  Trash2,
} from 'lucide-react';
import { SnapitLogo } from '../components/SnapitLogo';
import { useAppState } from '../context/AppStateContext';
import { TeamMemberInvite } from '../types/snapit';

const STEP_LABELS = [
  'Business Information',
  'Industry Selection',
  'Team Setup',
  'CRM Configuration',
];

const INDUSTRIES = [
  { name: 'E-commerce', Icon: Store },
  { name: 'Retail', Icon: ShoppingBag },
  { name: 'Technology', Icon: Cpu },
  { name: 'Healthcare', Icon: Stethoscope },
  { name: 'Education', Icon: GraduationCap },
  { name: 'Consulting', Icon: Briefcase },
  { name: 'Manufacturing', Icon: Factory },
  { name: 'Other', Icon: Shapes },
];

const GOALS_LIST = [
  'Centralize lead tracking',
  'Automate follow-up sequences',
  'Streamline client invoicing',
  'Track team revenue targets',
];

const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function OnboardingPage() {
  const { state, navigate, updateWorkspace } = useAppState();
  const [currentStep, setCurrentStep] = useState(1);
  const [savedNotice, setSavedNotice] = useState(false);

  const [businessName, setBusinessName] = useState(state.workspace.businessName);
  const [website, setWebsite] = useState(state.workspace.website);
  const [businessEmail, setBusinessEmail] = useState(state.workspace.businessEmail);
  const [phone, setPhone] = useState(state.workspace.phone);
  const [location, setLocation] = useState(state.workspace.location);
  const [industry, setIndustry] = useState(state.workspace.industry);
  const [teamMembers, setTeamMembers] = useState<TeamMemberInvite[]>(
    state.workspace.teamMembers
  );
  const [goals, setGoals] = useState<string[]>(state.workspace.goals);
  const [pipelineTemplate, setPipelineTemplate] = useState(
    state.workspace.pipelineTemplate
  );
  const [currency, setCurrency] = useState(state.workspace.currency);

  const persistDraft = (markDone = false) => {
    updateWorkspace({
      businessName: businessName.trim() || 'Northwind Roasters Co.',
      website,
      businessEmail,
      phone,
      location,
      industry,
      teamMembers,
      goals,
      pipelineTemplate,
      currency,
      onboardingCompleted: markDone || state.workspace.onboardingCompleted,
    });
  };

  const handleSaveProgress = () => {
    persistDraft(false);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2400);
  };

  const handleNext = () => {
    if (currentStep < 4) {
      persistDraft(false);
      setCurrentStep((s) => s + 1);
    } else {
      persistDraft(true);
      setCurrentStep(5);
    }
  };

  const toggleGoal = (goal: string) => {
    setGoals((prev) =>
      prev.includes(goal) ? prev.filter((g) => g !== goal) : [...prev, goal]
    );
  };

  const addMemberRow = () => {
    setTeamMembers((prev) => [
      ...prev,
      { id: `tm-${Date.now()}`, email: '', role: 'Employee' },
    ]);
  };

  const updateMember = (
    id: string,
    field: 'email' | 'role',
    value: string
  ) => {
    setTeamMembers((prev) =>
      prev.map((m) => (m.id === id ? { ...m, [field]: value } : m))
    );
  };

  const removeMember = (id: string) => {
    setTeamMembers((prev) => prev.filter((m) => m.id !== id));
  };

  return (
    <div className="bg-soft-ivory text-charcoal-brown font-body antialiased min-h-screen flex flex-col">
      {/* Onboarding Header */}
      <header className="bg-white border-b border-warm-border">
        <div className="max-w-4xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate('landing')}
            aria-label="Snapit home"
            className="flex items-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cherry rounded"
          >
            <SnapitLogo className="h-9" />
          </button>

          <div className="flex items-center gap-4">
            {savedNotice && (
              <span className="inline-flex items-center gap-1 text-[12px] font-medium text-matcha-deep">
                <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                Progress saved
              </span>
            )}
            <button
              type="button"
              onClick={handleSaveProgress}
              className="px-3.5 py-1.5 rounded border border-warm-border bg-white text-charcoal-brown hover:bg-matcha-soft text-[12px] font-medium transition-colors duration-150"
            >
              Save Progress
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-3xl w-full mx-auto px-6 py-10 md:py-14 flex flex-col gap-8">
        {/* Progress Indicator */}
        {currentStep <= 4 && (
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[12px] font-semibold text-cherry tabular-nums">
                Step {currentStep} of 4
              </span>
              <span className="text-[12px] font-medium text-light-on-surface-variant">
                {STEP_LABELS[currentStep - 1]}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((stepNum) => (
                <div
                  key={stepNum}
                  className={`h-1.5 rounded-full transition-colors duration-200 ${
                    stepNum <= currentStep ? 'bg-matcha' : 'bg-warm-border'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Step Card */}
        <section className="bg-white rounded-lg border border-warm-border p-6 md:p-8 shadow-sm overflow-hidden">
          <AnimatePresence mode="wait">
            {/* STEP 1: Business Information */}
            {currentStep === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
                    Tell us about your business
                  </h1>
                  <p className="text-[14px] leading-[22px] text-light-on-surface-variant mt-1">
                    We will use these details to pre-configure your workspace, invoices, and client portal.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5 md:col-span-2">
                    <span className="text-[12px] font-medium text-charcoal-brown">
                      Business Name
                    </span>
                    <input
                      type="text"
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      className="w-full rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-medium text-charcoal-brown">
                      Website
                    </span>
                    <input
                      type="url"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      className="w-full rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-medium text-charcoal-brown">
                      Business Email
                    </span>
                    <input
                      type="email"
                      value={businessEmail}
                      onChange={(e) => setBusinessEmail(e.target.value)}
                      className="w-full rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-medium text-charcoal-brown">
                      Phone Number
                    </span>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-[12px] font-medium text-charcoal-brown">
                      Business Location
                    </span>
                    <input
                      type="text"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                    />
                  </label>
                </div>
              </motion.div>
            )}

            {/* STEP 2: Industry Selection */}
            {currentStep === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
                    Select your industry
                  </h1>
                  <p className="text-[14px] leading-[22px] text-light-on-surface-variant mt-1">
                    Snapit tailors pipeline stages and automation templates to match how your team operates.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                  {INDUSTRIES.map(({ name, Icon }) => {
                    const selected = industry === name;
                    return (
                      <motion.button
                        key={name}
                        type="button"
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setIndustry(name)}
                        className={`p-4 rounded-lg text-left flex flex-col gap-2 transition-colors duration-150 ${
                          selected
                            ? 'border-2 border-cherry bg-cherry-soft'
                            : 'border border-warm-border bg-white hover:border-matcha-deep'
                        }`}
                      >
                        <Icon
                          className={`w-[22px] h-[22px] ${
                            selected ? 'text-cherry' : 'text-matcha-deep'
                          }`}
                          aria-hidden="true"
                        />
                        <span className="text-[15px] font-semibold text-charcoal-brown">
                          {name}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 3: Team Setup */}
            {currentStep === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="flex flex-col gap-6"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
                      Invite your team
                    </h1>
                    <p className="text-[14px] leading-[22px] text-light-on-surface-variant mt-1">
                      Add collaborators now or skip and invite them later from Settings.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCurrentStep(4)}
                    className="text-[12px] font-medium text-cherry hover:underline shrink-0"
                  >
                    Skip for now
                  </button>
                </div>

                <div className="flex flex-col gap-3">
                  {teamMembers.map((member) => (
                    <div
                      key={member.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center"
                    >
                      <input
                        type="email"
                        value={member.email}
                        onChange={(e) => updateMember(member.id, 'email', e.target.value)}
                        placeholder="teammate@company.com"
                        className="sm:col-span-7 rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                      />
                      <div className="sm:col-span-5 flex items-center gap-2">
                        <select
                          value={member.role}
                          onChange={(e) => updateMember(member.id, 'role', e.target.value)}
                          className="flex-1 rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                        >
                          <option value="Admin">Admin</option>
                          <option value="Manager">Manager</option>
                          <option value="Employee">Employee</option>
                        </select>
                        {teamMembers.length > 1 && (
                          <button
                            type="button"
                            onClick={() => removeMember(member.id)}
                            aria-label="Remove team member"
                            className="p-2 rounded border border-warm-border text-light-on-surface-variant hover:text-cherry hover:bg-soft-ivory"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addMemberRow}
                  className="self-start inline-flex items-center gap-1.5 text-[12px] font-medium text-matcha-deep hover:underline"
                >
                  <Plus className="w-[18px] h-[18px]" aria-hidden="true" />
                  <span>Add another team member</span>
                </button>
              </motion.div>
            )}

            {/* STEP 4: CRM Configuration */}
            {currentStep === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h1 className="text-[28px] leading-[34px] font-semibold tracking-[-0.015em] text-charcoal-brown">
                    Configure your CRM
                  </h1>
                  <p className="text-[14px] leading-[22px] text-light-on-surface-variant mt-1">
                    Select your primary goals and active modules. You can adjust these anytime.
                  </p>
                </div>

                <div className="flex flex-col gap-5">
                  <div>
                    <p className="text-[12px] font-medium text-charcoal-brown mb-2.5">
                      Primary Business Goals
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {GOALS_LIST.map((goal) => {
                        const active = goals.includes(goal);
                        return (
                          <label
                            key={goal}
                            className={`flex items-center gap-3 p-3.5 rounded-lg border cursor-pointer transition-colors ${
                              active
                                ? 'border-cherry bg-cherry-soft'
                                : 'border-warm-border bg-white hover:border-matcha-deep'
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={active}
                              onChange={() => toggleGoal(goal)}
                              className="rounded border-warm-border text-cherry focus:ring-cherry accent-cherry"
                            />
                            <span className="text-[14px] font-medium text-charcoal-brown">
                              {goal}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-warm-border">
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-medium text-charcoal-brown">
                        Default Pipeline Template
                      </span>
                      <select
                        value={pipelineTemplate}
                        onChange={(e) => setPipelineTemplate(e.target.value)}
                        className="rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                      >
                        <option>Standard B2B (7 stages)</option>
                        <option>Fast-Cycle Sales (5 stages)</option>
                        <option>Account Renewal (4 stages)</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="text-[12px] font-medium text-charcoal-brown">
                        Workspace Currency
                      </span>
                      <select
                        value={currency}
                        onChange={(e) => setCurrency(e.target.value)}
                        className="rounded border border-warm-border bg-white px-3.5 py-2.5 text-[14px] text-charcoal-brown focus:border-cherry focus:ring-1 focus:ring-cherry focus:outline-none"
                      >
                        <option>USD ($)</option>
                        <option>EUR (€)</option>
                        <option>GBP (£)</option>
                      </select>
                    </label>
                  </div>
                </div>
              </motion.div>
            )}

            {/* COMPLETION SCREEN */}
            {currentStep > 4 && (
              <motion.div
                key="step-complete"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.25, ease: EASE_OUT }}
                className="flex flex-col items-center text-center py-8 gap-5"
              >
                <span className="w-14 h-14 rounded-full bg-matcha-tint text-matcha-deep inline-flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2 max-w-md">
                  <h1 className="font-display text-[32px] leading-[38px] font-semibold text-charcoal-brown">
                    Your workspace is ready!
                  </h1>
                  <p className="text-[14px] leading-[22px] text-light-on-surface-variant">
                    {businessName || 'Northwind Roasters Co.'} is configured with your {industry} pipeline, team roles, and starter automations.
                  </p>
                </div>
                <motion.button
                  type="button"
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => navigate('dashboard')}
                  className="mt-2 inline-flex items-center gap-2 px-6 py-3 rounded bg-cherry text-white hover:bg-cherry-hover text-[14px] font-medium transition-colors duration-150"
                >
                  <span>Open Main Dashboard</span>
                  <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Wizard Footer Controls */}
          {currentStep <= 4 && (
            <div className="mt-8 pt-6 border-t border-warm-border flex items-center justify-between gap-4">
              <button
                type="button"
                disabled={currentStep === 1}
                onClick={() => setCurrentStep((s) => Math.max(1, s - 1))}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded border border-warm-border bg-white text-charcoal-brown hover:bg-light-surface-container-low text-[14px] font-medium disabled:bg-soft-ivory disabled:text-light-on-surface-variant disabled:cursor-not-allowed transition-colors duration-150"
              >
                <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
                <span>Back</span>
              </button>

              <motion.button
                type="button"
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.985 }}
                onClick={handleNext}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded bg-cherry text-white hover:bg-cherry-hover text-[14px] font-medium transition-colors duration-150"
              >
                <span>{currentStep === 4 ? 'Finish Setup' : 'Continue'}</span>
                <ArrowRight className="w-[18px] h-[18px]" aria-hidden="true" />
              </motion.button>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
