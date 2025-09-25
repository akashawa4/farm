import React from 'react';
import { useApp } from './context/AppContext';
import { OnboardingWizard } from './components/onboarding/OnboardingWizard';
import { Dashboard } from './components/dashboard/Dashboard';

export function AppContent() {
  const { state } = useApp();

  // Show onboarding if user hasn't completed it
  if (state.isOnboarding) {
    return <OnboardingWizard />;
  }

  // Show main dashboard
  return <Dashboard />;
}