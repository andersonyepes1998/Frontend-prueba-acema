import { createContext, useState, type ReactNode, useCallback } from "react";
import { ToastItem } from "../components/ToastItem";

export type NotificationType = "success" | "error" | "warning" | "info";

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  description?: string;
}

interface NotificationContextType {
  notify: (notification: Omit<Notification, "id">) => void;
}

// eslint-disable-next-line react-refresh/only-export-components
export const NotificationContext = createContext<NotificationContextType>(
  {} as NotificationContextType
);

export const NotificationProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const notify = useCallback(
    (notification: Omit<Notification, "id">) => {
      const id = crypto.randomUUID();

      const newNotification = { id, ...notification };

      setNotifications((prev) => [...prev, newNotification]);

      setTimeout(() => {
        setNotifications((prev) =>
          prev.filter((n) => n.id !== id)
        );
      }, 4000);
    },
    []
  );

  const remove = (id: string) => {
    setNotifications((prev) =>
      prev.filter((n) => n.id !== id)
    );
  };

  return (
    <NotificationContext.Provider value={{ notify }}>
      {children}

      <div className="fixed top-5 right-5 z-[9999] space-y-3">
        {notifications.map((n) => (
          <ToastItem
            key={n.id}
            notification={n}
            onClose={() => remove(n.id)}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
};
