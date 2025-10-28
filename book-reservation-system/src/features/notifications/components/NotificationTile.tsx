import { Box, Typography } from "@mui/material";
import {  Notification } from "../types";
import "../../../components/layout/navbar/Navbar.css";
import { formatUTCToLocalTime } from "../../../utils/dateUtils";
interface Props {
  notification: Notification;
  onClick: (id: number) => void;
}

const NotificationTile = ({ notification, onClick }: Props) => {
  const createdDate = notification.createdDate;

  const formattedDate = formatUTCToLocalTime(createdDate, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const formattedTime = formatUTCToLocalTime(createdDate, {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  

  return (
    <Box
      onClick={() => onClick(notification.id)}
      className={`notification-card ${notification.isRead ? "read" : "unread"}`}
    >

      <Box className="notification-card-content">
        <Box className="notification-card-header">
          {!notification.isRead && <span className="notification-dot" />}
          <Typography variant="caption" className="notification-card-message">
            {notification.message}
          </Typography>
        </Box>

        <Box className="notification-card-footer">
          <Typography variant="caption" className="notification-card-date">
            {formattedDate}
          </Typography>
          <Typography variant="caption" className="notification-card-time">
            {formattedTime}
          </Typography>
        </Box>
      </Box>
    </Box>
  );
};

export default NotificationTile;
