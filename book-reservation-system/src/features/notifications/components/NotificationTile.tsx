import { Box, Typography } from "@mui/material";
import { Notification } from "../types";
import "../../../components/layout/navbar/Navbar.css";
import { formatToLocalTime } from "../../../utils/dateUtils";
interface Props {
  notification: Notification;
  onClick: (id: number) => void;
}

const NotificationTile = ({ notification, onClick }: Props) => {
  const formattedDateTime = formatToLocalTime(notification.createdDate);

  const [formattedDate, formattedTime] = formattedDateTime.split(",");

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
