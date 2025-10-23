import { Box, Typography } from "@mui/material";
import { Notification } from "../types";
import { format, toZonedTime } from "date-fns-tz";
import "../../../components/layout/navbar/Navbar.css";


interface Props {
  notification: Notification;
  onClick: (id: number) => void;
}

const NotificationTile = ({ notification, onClick }: Props) => {
  const timeZone = "Asia/Kolkata";

  const UtcDate = new Date(notification.createdDate);
  const istDate = toZonedTime(UtcDate, timeZone);

  const formattedDate = format(istDate, "dd MMM yyyy", { timeZone });
  const formattedTime = format(istDate, "hh:mm a", { timeZone });

  console.log("Raw:", notification.createdDate, 
            "| UtcDate:", UtcDate.toISOString(), 
            "| IST:", istDate);

  return (
    <Box
      onClick={() => onClick(notification.id)}
      className={`notification-card ${notification.isRead ? "read" : "unread"}`}
    >
      <Typography variant='caption' className="notification-card-message">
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
