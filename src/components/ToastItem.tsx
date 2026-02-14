import {
  HiCheckCircle,
  HiExclamationCircle,
  HiInformationCircle,
} from "react-icons/hi";
import type { Notification } from "../context/NotificationContext";

interface Props {
  notification: Notification;
  onClose: () => void;
}

export const ToastItem = ({ notification, onClose }: Props) => {
  const variants = {
    success: {
      style:
        "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400",
      icon: <HiCheckCircle className="w-5 h-5" />,
    },
    error: {
      style:
        "bg-red-500/10 border border-red-500/30 text-red-400",
      icon: <HiExclamationCircle className="w-5 h-5" />,
    },
    warning: {
      style:
        "bg-yellow-500/10 border border-yellow-500/30 text-yellow-400",
      icon: <HiExclamationCircle className="w-5 h-5" />,
    },
    info: {
      style:
        "bg-blue-500/10 border border-blue-500/30 text-blue-400",
      icon: <HiInformationCircle className="w-5 h-5" />,
    },
  };

  const variant = variants[notification.type];

  return (
    <div
      className={`w-80 flex gap-3 p-4 rounded-xl backdrop-blur-md shadow-xl animate-slideIn transition-all duration-300 ${variant.style}`}
    >
      <div>{variant.icon}</div>

      <div className="flex-1 text-sm">
        {notification.title && (
          <p className="font-semibold mb-1">
            {notification.title}
          </p>
        )}
        <p>{notification.message}</p>
      </div>

      <button
        onClick={onClose}
        className="text-xs cursor-pointer opacity-60 hover:opacity-100"
      >
        ✕
      </button>
    </div>
  );
};