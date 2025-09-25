import React, { createContext, useContext, useEffect, useState } from 'react';
import { firestoreUtils, farmingUtils } from '../utils/firebaseUtils';

interface FirebaseContextType {
  farmData: any[] | null;
  tasks: any[] | null;
  crops: any[] | null;
  stats: any | null;
  refreshData: () => Promise<void>;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};

interface FirebaseProviderProps {
  children: React.ReactNode;
}

export const FirebaseProvider: React.FC<FirebaseProviderProps> = ({ children }) => {
  const [farmData, setFarmData] = useState<any[] | null>(null);
  const [tasks, setTasks] = useState<any[] | null>(null);
  const [crops, setCrops] = useState<any[] | null>(null);
  const [stats, setStats] = useState<any | null>(null);

  // Load data from localStorage on mount
  useEffect(() => {
    const loadStoredData = () => {
      try {
        const storedProfile = localStorage.getItem('userProfile');
        const storedUserId = localStorage.getItem('userId');
        
        if (storedProfile && storedUserId) {
          const profile = JSON.parse(storedProfile);
          setFarmData([profile.farmDetails]);
          setCrops([profile.cropSelection]);
        }
      } catch (error) {
        console.error('Error loading stored data:', error);
      }
    };

    loadStoredData();
  }, []);

  // Refresh all data
  const refreshData = async () => {
    // For now, just reload from localStorage
    // In a real app, you'd fetch from Firestore
    const storedProfile = localStorage.getItem('userProfile');
    if (storedProfile) {
      const profile = JSON.parse(storedProfile);
      setFarmData([profile.farmDetails]);
      setCrops([profile.cropSelection]);
    }
  };

  const value: FirebaseContextType = {
    farmData,
    tasks,
    crops,
    stats,
    refreshData
  };

  return (
    <FirebaseContext.Provider value={value}>
      {children}
    </FirebaseContext.Provider>
  );
};
