import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { AuthPage } from './pages/AuthPage';
import { AutomationAnalyticsPage } from './pages/AutomationAnalyticsPage';
import { CrmWorkspacePage } from './pages/CrmWorkspacePage';
import { DashboardPage } from './pages/DashboardPage';
import { LandingPage } from './pages/LandingPage';
import { OnboardingPage } from './pages/OnboardingPage';

function SnapitRouter() {
  const { state } = useAppState();

  const renderRoute = () => {
    switch (state.currentRoute) {
      case 'auth':
        return <AuthPage />;
      case 'onboarding':
        return <OnboardingPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'crm':
        return <CrmWorkspacePage />;
      case 'automation':
        return <AutomationAnalyticsPage />;
      case 'landing':
      default:
        return <LandingPage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={state.currentRoute}
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -4 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
      >
        {renderRoute()}
      </motion.div>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppStateProvider>
        <SnapitRouter />
      </AppStateProvider>
    </MotionConfig>
  );
}
