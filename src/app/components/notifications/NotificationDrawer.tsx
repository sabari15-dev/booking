// NotificationDrawer.tsx
"use client";

import { useState } from "react";
import type { NotificationItemType } from "./notificationsData";
import { notificationsData } from "./notificationsData";
import NotificationItem from "./NotificationItem";

interface Props {
  onClose: () => void;
}

export default function NotificationDrawer({ onClose }: Props) {
  const [notifications, setNotifications] =
    useState<NotificationItemType[]>(notificationsData);

  const unreadCount = notifications.filter((n) => !n.read).length;

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
            <p className="text-xs text-gray-600 mt-0.5">
              View your recent notifications and updates
            </p>
          </div>

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close notifications"
            title="Close"
          >
            {/* Close (X) icon inline */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M6 6l12 12M6 18L18 6" stroke="#4B5563" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* Top summary */}
        <div className="px-6 py-4 border-b border-gray-200 bg-white">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center">
              {/* bell icon inline */}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M15 17H9a3 3 0 01-3-3V10a6 6 0 1112 0v4a3 3 0 01-3 3z" fill="#FFF7ED"/>
                <path d="M13.73 21a2 2 0 01-3.46 0" stroke="#F97316" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900">Notifications</h3>
              <p className="text-xs text-gray-600">Stay updated on your bookings</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            {unreadCount > 0 ? (
              <>
                <span className="text-xs font-medium text-orange-600">
                  {unreadCount} new notification{unreadCount !== 1 ? "s" : ""}
                </span>

                <button
                  onClick={markAllRead}
                  className="text-xs font-medium text-teal-600 hover:text-teal-700 transition-colors flex items-center gap-1"
                >
                  {/* small check icon */}
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
                    <path d="M20 6L9 17l-5-5" stroke="#059669" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  Mark all read
                </button>
              </>
            ) : (
              <span className="text-xs text-gray-500">All caught up 🎉</span>
            )}
          </div>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
          {notifications.length === 0 ? (
            <div className="px-6 py-12 text-center">
              {/* empty bell */}
              <svg className="mx-auto mb-3" width="48" height="48" viewBox="0 0 24 24" fill="none">
                <path d="M15 17H9a3 3 0 01-3-3V10a6 6 0 1112 0v4a3 3 0 01-3 3z" fill="#F3F4F6"/>
                <path d="M13.73 21a2 2 0 01-3.46 0" stroke="#9CA3AF" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <p className="text-gray-600 text-sm">No notifications</p>
            </div>
          ) : (
            notifications.map((item) => (
              <NotificationItem key={item.id} item={item} onDelete={deleteNotification} />
            ))
          )}
        </div>

        {/* Footer */}
        <div className="bg-white border-t border-gray-200 px-6 py-4">
          <button className="w-full py-3 text-sm font-medium text-gray-900 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
            View All Notifications
          </button>
        </div>
      </div>
    </div>
  );
}
