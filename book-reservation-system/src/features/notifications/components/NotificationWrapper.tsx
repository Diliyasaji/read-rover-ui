import { Box, Typography, CircularProgress } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../../redux/store";
import { markAsRead } from "../redux/notificationSlice";
import NotificationTile from "./NotificationTile";
import { markNotificationAsRead } from "../services/notificationService";
import { Notification } from "../types";
import { showSnackbar } from "../../../redux/snackbar/snackbarSlice";

const NotificationWrapper = () => {
  const dispatch = useDispatch<AppDispatch>();

  const { notifications, loading, error } = useSelector(
    (state: RootState) => state.notifications
  );

  const handleMarked = async (id: number) => {
    try {
      await markNotificationAsRead(id);
      dispatch(markAsRead(id));
    } catch {
      dispatch(
        showSnackbar({
          message: "Failed to mark notification as read.",
          severity: "error",
        })
      );
    }
  };

  if (loading)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100px"
      >
        <CircularProgress />
      </Box>
    );

  if (error)
    return (
      <Typography color="error" textAlign="center">
        {error}
      </Typography>
    );

  if (notifications.length === 0)
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100px"
        borderRadius="8px"
        m={1}
      >
        <Typography variant="body1" color="black" fontWeight="500">
          No notifications available.
        </Typography>
      </Box>
    );

  return (
    <Box className="notificationPopover">
      <Box className="notification-header">
        <Typography className="notification-header-title">
          Notifications
        </Typography>
      </Box>

      <Box p={0} pt={1}>
        {notifications.map((n: Notification) => (
          <NotificationTile
            key={n.id}
            notification={n}
            onClick={() => handleMarked(n.id)}
          />
        ))}
      </Box>
    </Box>
  );
};

export default NotificationWrapper;
