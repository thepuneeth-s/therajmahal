import { create } from "zustand";

let toastId = 0;

const useNotificationStore = create((set, get) => ({
  notifications: [],
  toasts: [],

  // Toast notifications (auto-dismiss)
  addToast: (toast) => {
    const id = ++toastId;
    const newToast = {
      id,
      type: toast.type || "info", // success, error, warning, info
      title: toast.title,
      message: toast.message,
      duration: toast.duration || 5000,
    };
    set((state) => ({ toasts: [...state.toasts, newToast] }));

    // Auto-dismiss
    if (newToast.duration > 0) {
      setTimeout(() => {
        get().removeToast(id);
      }, newToast.duration);
    }

    return id;
  },

  removeToast: (id) =>
    set((state) => ({
      toasts: state.toasts.filter((t) => t.id !== id),
    })),

  // Persistent notifications (for notification bell)
  addNotification: (notification) =>
    set((state) => ({
      notifications: [
        {
          id: Date.now(),
          read: false,
          timestamp: new Date().toISOString(),
          ...notification,
        },
        ...state.notifications,
      ],
    })),

  markAsRead: (id) =>
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    })),

  markAllAsRead: () =>
    set((state) => ({
      notifications: state.notifications.map((n) => ({ ...n, read: true })),
    })),

  removeNotification: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),

  clearAll: () => set({ notifications: [] }),

  // Computed
  get unreadCount() {
    return get().notifications.filter((n) => !n.read).length;
  },
}));

export default useNotificationStore;
