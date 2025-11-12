import React from 'react';
import { Link } from 'react-router-dom';
import { Notification } from '../types';

interface NotificationsDropdownProps {
  notifications: Notification[];
  onMarkAllAsRead: () => void;
  onClose: () => void;
}

const NotificationsDropdown: React.FC<NotificationsDropdownProps> = ({ notifications, onMarkAllAsRead, onClose }) => {
  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-lg shadow-xl z-50 animate-fadeIn" role="dialog" aria-modal="true" aria-labelledby="notification-heading">
      <div className="p-4 border-b border-gray-200 flex justify-between items-center">
        <h2 id="notification-heading" className="text-lg font-semibold text-gray-800">Notifications</h2>
        {unreadCount > 0 && (
          <button onClick={onMarkAllAsRead} className="text-sm text-blue-600 hover:underline">
            Mark all as read
          </button>
        )}
      </div>
      <div className="max-h-96 overflow-y-auto">
        {notifications.length > 0 ? (
          <ul>
            {notifications.map((notification) => (
              <li key={notification.id} className={`${!notification.read ? 'bg-blue-50' : 'bg-white'}`}>
                <Link
                  to={notification.link}
                  onClick={onClose}
                  className="block p-4 hover:bg-gray-100 transition-colors duration-150"
                >
                  <p className="text-sm text-gray-700">{notification.message}</p>
                  <p className="text-xs text-gray-500 mt-1">{new Date(notification.timestamp).toLocaleString()}</p>
                </Link>
              </li>
            ))}
          </ul>
        ) : (
          <div className="p-6 text-center text-gray-500">
            <p>You have no new notifications.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationsDropdown;
