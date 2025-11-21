
'use client';

import { createContext, useContext, useState, useMemo, ReactNode } from 'react';

interface DashboardUIContextType {
  isEditing: boolean;
  toggleEditMode: () => void;
  setEditMode: (isEditing: boolean) => void;
}

const DashboardUIContext = createContext<DashboardUIContextType | null>(null);

export function DashboardUIProvider({ children }: { children: ReactNode }) {
  const [isEditing, setIsEditing] = useState(false);

  const toggleEditMode = () => {
    setIsEditing(prev => !prev);
  };
  
  const setEditMode = (isEditing: boolean) => {
    setIsEditing(isEditing);
  }

  const value = useMemo(() => ({ isEditing, toggleEditMode, setEditMode }), [isEditing]);

  return (
    <DashboardUIContext.Provider value={value}>
      {children}
    </DashboardUIContext.Provider>
  );
}

export function useDashboardUI() {
  const context = useContext(DashboardUIContext);
  if (!context) {
    throw new Error('useDashboardUI must be used within a DashboardUIProvider');
  }
  return context;
}
