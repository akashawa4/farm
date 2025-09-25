import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { User, Farm, Plan } from '../types';

interface AppState {
  user: User | null;
  currentFarm: Farm | null;
  activePlan: Plan | null;
  isOnboarding: boolean;
  onboardingStep: number;
}

type AppAction =
  | { type: 'SET_USER'; payload: User | null }
  | { type: 'SET_CURRENT_FARM'; payload: Farm | null }
  | { type: 'SET_ACTIVE_PLAN'; payload: Plan | null }
  | { type: 'SET_ONBOARDING'; payload: boolean }
  | { type: 'SET_ONBOARDING_STEP'; payload: number }
  | { type: 'COMPLETE_ONBOARDING' };

// Check if user has completed onboarding
const hasCompletedOnboarding = () => {
  if (typeof window !== 'undefined') {
    const userProfile = localStorage.getItem('userProfile');
    return !!userProfile;
  }
  return false;
};

const initialState: AppState = {
  user: null,
  currentFarm: null,
  activePlan: null,
  isOnboarding: !hasCompletedOnboarding(),
  onboardingStep: 0,
};

const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<AppAction>;
} | null>(null);

function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: action.payload };
    case 'SET_CURRENT_FARM':
      return { ...state, currentFarm: action.payload };
    case 'SET_ACTIVE_PLAN':
      return { ...state, activePlan: action.payload };
    case 'SET_ONBOARDING':
      return { ...state, isOnboarding: action.payload };
    case 'SET_ONBOARDING_STEP':
      return { ...state, onboardingStep: action.payload };
    case 'COMPLETE_ONBOARDING':
      return { ...state, isOnboarding: false, onboardingStep: 0 };
    default:
      return state;
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}