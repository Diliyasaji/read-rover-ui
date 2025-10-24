import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../redux/store";
import { setNotifications, setLoading, setUnreadCount } from "../redux/notificationSlice";
import { getAllNotifications, getUnreadCount } from "../services/notificationService";
import { showSnackbar } from "../../../redux/snackbar/snackbarSlice";

export const useNotifications = () => {
  const dispatch = useDispatch<AppDispatch>();

  const fetchNotifications = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const data = await getAllNotifications();
      dispatch(setNotifications({ notifications: data }));
    } catch (err: any) {
      dispatch(setNotifications({ notifications: [] }));
      dispatch(
        showSnackbar({
          message: "something went wrong .please try again",
          severity: "error",
        })
      );
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  const fetchUnreadCount = useCallback(async () => {
    try {
      const count = await getUnreadCount();
      dispatch(setUnreadCount(count));
    } catch (err: any) {
      dispatch(
        showSnackbar({
          message: err?.message || "Failed to fetch unread count.",
          severity: "error",
        })
      );
    }
  }, [dispatch]);

  return { fetchNotifications, fetchUnreadCount };
};
