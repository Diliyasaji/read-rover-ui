import { Box, Typography } from "@mui/material";
import { Notification } from "../types";
import "../../../components/layout/navbar/Navbar.css";

interface Props {
  notification: Notification;
  onClick: (id: number) => void;
}

const NotificationTile = ({ notification, onClick }: Props) => {
  const createdDate = new Date(notification.createdDate);

  const formattedDate = createdDate.toLocaleDateString(undefined, {
    month: "2-digit",
    day: "2-digit",
    year: "numeric",
  });

  const formattedTime = createdDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Box
      onClick={() => onClick(notification.id)}
      className={`notification-card ${notification.isRead ? "read" : "unread"}`}
    >
      <Typography variant="body1" className="notification-card-message">
        {notification.message}
      </Typography>

      <Box className="notification-card-footer">
        <Typography variant="caption" className="notification-card-date">
          {formattedDate}
        </Typography>
        <Typography variant="caption" className="notification-card-time">
          {formattedTime}
        </Typography>
      </Box>
    </Box>
  );
};

export default NotificationTile;
