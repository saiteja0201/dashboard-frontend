import React, { createContext, useContext, useState, useEffect } from 'react';
import type { LoanApplication, ActivityLog, SystemNotification } from '../types';
import { INITIAL_APPLICATIONS, RECENT_ACTIVITIES, SYSTEM_NOTIFICATIONS } from '../constants/mockData';

interface AppContextType {
  applications: LoanApplication[];
  activities: ActivityLog[];
  notifications: SystemNotification[];
  addApplication: (appData: Omit<LoanApplication, 'id' | 'status' | 'appliedDate'>) => LoanApplication;
  updateApplicationStatus: (id: string, status: LoanApplication['status'], bankMatched?: string) => void;
  deleteApplication: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (title: string, message: string, type: SystemNotification['type']) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [applications, setApplications] = useState<LoanApplication[]>(() => {
    const local = localStorage.getItem('finkuby_applications');
    return local ? JSON.parse(local) : INITIAL_APPLICATIONS;
  });

  const [activities, setActivities] = useState<ActivityLog[]>(() => {
    const local = localStorage.getItem('finkuby_activities');
    return local ? JSON.parse(local) : RECENT_ACTIVITIES;
  });

  const [notifications, setNotifications] = useState<SystemNotification[]>(() => {
    const local = localStorage.getItem('finkuby_notifications');
    return local ? JSON.parse(local) : SYSTEM_NOTIFICATIONS;
  });

  useEffect(() => {
    localStorage.setItem('finkuby_applications', JSON.stringify(applications));
  }, [applications]);

  useEffect(() => {
    localStorage.setItem('finkuby_activities', JSON.stringify(activities));
  }, [activities]);

  useEffect(() => {
    localStorage.setItem('finkuby_notifications', JSON.stringify(notifications));
  }, [notifications]);

  const addApplication = (appData: Omit<LoanApplication, 'id' | 'status' | 'appliedDate'>) => {
    const newId = `LNK-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const today = new Date().toISOString().split('T')[0];
    
    // Auto-calculate bank match based on credit score
    let bankMatched = '';
    if (appData.creditScore >= 750) {
      bankMatched = 'State Bank of India';
    } else if (appData.creditScore >= 700) {
      bankMatched = 'HDFC Bank';
    } else if (appData.creditScore >= 650) {
      bankMatched = 'ICICI Bank';
    }

    const newApp: LoanApplication = {
      ...appData,
      id: newId,
      status: 'Applied',
      appliedDate: today,
      bankMatched: bankMatched || undefined
    };

    setApplications((prev) => [newApp, ...prev]);

    // Add activity log
    const newLog: ActivityLog = {
      id: `act-${Math.random().toString(36).substr(2, 9)}`,
      applicationId: newId,
      customerName: appData.customerName,
      action: `Submitted application for ₹${appData.amount.toLocaleString('en-IN')} ${appData.loanType} Loan`,
      timestamp: 'Just now',
      status: 'info'
    };
    setActivities((prev) => [newLog, ...prev]);

    // Add notification
    addNotification(
      'New Loan Application',
      `${appData.customerName} has submitted an application for a ₹${(appData.amount / 100000).toFixed(1)} Lakh ${appData.loanType} Loan.`,
      'info'
    );

    return newApp;
  };

  const updateApplicationStatus = (id: string, status: LoanApplication['status'], bankMatched?: string) => {
    setApplications((prev) =>
      prev.map((app) => {
        if (app.id === id) {
          const updatedApp = { ...app, status };
          if (bankMatched !== undefined) {
            updatedApp.bankMatched = bankMatched;
          }
          return updatedApp;
        }
        return app;
      })
    );

    // Get customer name for logging
    const targetApp = applications.find(a => a.id === id);
    if (targetApp) {
      const logStatusMap: Record<LoanApplication['status'], ActivityLog['status']> = {
        'Applied': 'info',
        'Under Review': 'info',
        'Bank Matched': 'success',
        'Approved': 'success',
        'Disbursed': 'success',
        'Rejected': 'error'
      };

      const newLog: ActivityLog = {
        id: `act-${Math.random().toString(36).substr(2, 9)}`,
        applicationId: id,
        customerName: targetApp.customerName,
        action: `Application status updated to ${status}${bankMatched ? ` (Matched: ${bankMatched})` : ''}`,
        timestamp: 'Just now',
        status: logStatusMap[status] || 'info'
      };
      setActivities((prev) => [newLog, ...prev]);

      addNotification(
        'Application Update',
        `${targetApp.customerName}'s application (${id}) is now in "${status}" stage.`,
        status === 'Rejected' ? 'alert' : status === 'Approved' || status === 'Disbursed' ? 'success' : 'info'
      );
    }
  };

  const deleteApplication = (id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  const addNotification = (title: string, message: string, type: SystemNotification['type']) => {
    const newNot: SystemNotification = {
      id: `not-${Math.random().toString(36).substr(2, 9)}`,
      title,
      message,
      read: false,
      timestamp: 'Just now',
      type
    };
    setNotifications((prev) => [newNot, ...prev]);
  };

  const markAllNotificationsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <AppContext.Provider
      value={{
        applications,
        activities,
        notifications,
        addApplication,
        updateApplicationStatus,
        deleteApplication,
        markAllNotificationsRead,
        addNotification
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
