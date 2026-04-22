import { useContext } from "react";
import { NotificationContext } from "../constants/NotificationContext.jsx";

export function useNotification() {
  const context = useContext(NotificationContext);
  
  if (!context) {
    throw new Error("useNotification must be used within NotificationProvider");
  }

  return {
    success: (message, duration) => context.addNotification(message, "success", duration),
    error: (message, duration) => context.addNotification(message, "error", duration),
    warning: (message, duration) => context.addNotification(message, "warning", duration),
    info: (message, duration) => context.addNotification(message, "info", duration),
  };
}
