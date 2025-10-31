import React from "react";
import { Box, Typography } from "@mui/material";
import "./Common.css";

interface LoadingStateProps {
  loading: boolean;
  message?:string;
}

const LoadingState: React.FC<LoadingStateProps> = ({ loading,message }) => {
  if (!loading) return null;

  return (
    <Box className="loadingComponentOverlay">
      <Box className="loadingContent">
        <img src="/loader.gif" alt="Loading..." className="loadingGif" />
        <Typography variant="h6" className="loadingComponentText">
          {message || "Please wait"}.....
        </Typography>
      </Box>
    </Box>
  );
};

export default LoadingState;
