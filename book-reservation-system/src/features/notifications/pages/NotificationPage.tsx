import { Box, Typography } from "@mui/material";
import NotificationWrapper from "../components/NotificationWrapper";

const NotificationPage = () => {
    return (
        <Box p={3}>
            <Typography variant="h5" mb={2}>
                Notifications
            </Typography>
            <NotificationWrapper />
        </Box>
    );
};

export default NotificationPage;