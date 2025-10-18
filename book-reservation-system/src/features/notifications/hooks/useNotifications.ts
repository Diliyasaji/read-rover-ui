import { useCallback } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../../redux/store";
import { setNotifications, setLoading } from "../redux/notificationSlice";
import { getAllNotifications } from "../services/notificationService";

export const useNotifications = () => {
  const dispatch = useDispatch<AppDispatch>();

  const fetchNotifications = useCallback(async () => {
    try {
      dispatch(setLoading(true));
      const data = await getAllNotifications();
      dispatch(setNotifications({ notifications: data }));
    } catch (err: any) {
      dispatch(setNotifications({ notifications: [], error: err.message }));
    } finally {
      dispatch(setLoading(false));
    }
  }, [dispatch]);

  return { fetchNotifications };
};
