import React, { createContext, useState, useCallback, ReactNode, useEffect, useMemo } from 'react';
import { Notification } from '../types';

interface NotificationContextData {
  notifications: Notification[];
  unreadCount: number;
  addNotification: (notification: Omit<Notification, 'read' | 'timestamp'>) => void;
  markAllAsRead: () => void;
}

export const NotificationContext = createContext<NotificationContextData | undefined>(undefined);

const NOTIFICATIONS_STORAGE_KEY = 'hai_notifications';

export const NotificationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  useEffect(() => {
    try {
      const storedNotifications = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
      if (storedNotifications) {
        setNotifications(JSON.parse(storedNotifications));
      }
    } catch (error) {
      console.error('Failed to load notifications from localStorage', error);
      setNotifications([]);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications));
    } catch (error) {
      console.error('Failed to save notifications to localStorage', error);
    }
  }, [notifications]);

  const addNotification = useCallback((notificationData: Omit<Notification, 'read' | 'timestamp'>) => {
    setNotifications(prev => {
      const exists = prev.some(n => n.id === notificationData.id);
      if (exists) {
        return prev;
      }
      const newNotification: Notification = {
        ...notificationData,
        read: false,
        timestamp: Date.now(),
      };
      // Add new notification to the front and re-sort by time
      return [newNotification, ...prev].sort((a, b) => b.timestamp - a.timestamp);
    });
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const unreadCount = useMemo(() => {
    return notifications.filter(n => !n.read).length;
  }, [notifications]);

  return (
    <NotificationContext.Provider value={{ notifications, unreadCount, addNotification, markAllAsRead }}>
      {children}
    </NotificationContext.Provider>
  );
};
