import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { Notification } from "../types";

interface NotificationsState {
  notifications: Notification[];
  unreadCount: number;
  loading: boolean;
  error: string | null;
}

const initialState: NotificationsState = {
  notifications: [],
  unreadCount: 0,
  loading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    setNotifications: (
      state,
      action: PayloadAction<{ notifications: Notification[]; error?: string | null }>
    ) => {
      const { notifications, error } = action.payload;
      state.notifications = notifications;
      state.unreadCount = notifications.filter((n) => !n.isRead).length;
      state.error = error || null;
      state.loading = false;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    markAsRead: (state, action: PayloadAction<number>) => {
      const id = action.payload;
      const notification = state.notifications.find((n) => n.id === id);
      if (notification) {
        notification.isRead = true;
      }
      state.unreadCount = state.notifications.filter((n) => !n.isRead).length;
    },

    clearNotifications: (state) => {
      state.notifications = [];
      state.unreadCount = 0;
      state.loading = false;
      state.error = null;
    },

    setUnreadCount: (state, action: PayloadAction<number>) => {
      state.unreadCount = action.payload;
    },

  },
});

export const { setNotifications, setLoading, markAsRead, clearNotifications, setUnreadCount } =
  notificationsSlice.actions;

export default notificationsSlice.reducer;
