import { Box, Typography } from "@mui/material";
import "./Common.css";

const LoadingRoutes = () => {
  return (
    <Box className="loadingContainer">
      <video autoPlay loop muted playsInline className="loadingBackgroundVideo">
        <source src="/loadingWindow.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <Box className="loadingOverlay">
        <div className="spinner"></div>
        <Typography variant="h5" className="loadingText">
          Loading...
        </Typography>
      </Box>
    </Box>
  );
};

export default LoadingRoutes;
