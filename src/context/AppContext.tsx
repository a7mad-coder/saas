import React, { createContext, useContext, useState, useCallback } from 'react';
import type { Notification, ViewMode, SortOption } from '@/types';
import { notifications as initialNotifications } from '@/data/mockData';

interface AppState {
  sidebarCollapsed: boolean;
  viewMode: ViewMode;
  sortBy: SortOption;
  notifications: Notification[];
  toast: { message: string; type: 'success' | 'warning' | 'error' | 'info' } | null;
}

interface AppContextType extends AppState {
  toggleSidebar: () => void;
  setViewMode: (mode: ViewMode) => void;
  setSortBy: (sort: SortOption) => void;
  markNotificationRead: (id: string) => void;
  showToast: (message: string, type: 'success' | 'warning' | 'error' | 'info') => void;
  dismissToast: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [sortBy, setSortBy] = useState<SortOption>('Best Match');
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [toast, setToast] = useState<AppState['toast']>(null);

  const toggleSidebar = useCallback(() => setSidebarCollapsed(prev => !prev), []);

  const markNotificationRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  }, []);

  const showToast = useCallback((message: string, type: 'success' | 'warning' | 'error' | 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  }, []);

  const dismissToast = useCallback(() => setToast(null), []);

  return (
    <AppContext.Provider value={{
      sidebarCollapsed, toggleSidebar,
      viewMode, setViewMode,
      sortBy, setSortBy,
      notifications, markNotificationRead,
      toast, showToast, dismissToast,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
