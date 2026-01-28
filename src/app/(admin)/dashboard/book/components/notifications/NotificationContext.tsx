"use client";

import React, { createContext, useContext, useState } from "react";
import NotificationModal from "./NotificationModal";

type NotificationType = "info" | "success" | "warning" | "error";

interface Notification {
  type: NotificationType;
  title: string;
  message: string;
  actions?: React.ReactNode;
}

interface NotificationContextProps {
  showNotification: (notification: Notification) => void;
  hideNotification: () => void;
}

const NotificationContext = createContext<NotificationContextProps | null>(null);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notification, setNotification] = useState<Notification | null>(null);

  return (
    <NotificationContext.Provider
      value={{
        showNotification: setNotification,
        hideNotification: () => setNotification(null),
      }}
    >
      {children}

      {notification && (
        <NotificationModal
          notification={notification}
          onClose={() => setNotification(null)}
        />
      )}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const ctx = useContext(NotificationContext);
  if (!ctx) throw new Error("useNotification must be used inside NotificationProvider");
  return ctx;
}
