import React from "react";
import { Box, Typography } from "@mui/material";
import "../ChatBot.css";

type Props = {
  message?: string;
};

export const ChatBotLoading: React.FC<Props> = ({ message = "Loading..." }) => {
  return (
    <Box className="loading-overlay">
      <Box component="img" src="../public/chatbotloading.gif" alt="loading" className="loading-gif" />
      <Typography variant="body2" sx={{ mt: 1, color: "#666" }}>
        {message}
      </Typography>
    </Box>
  );
};

export default ChatBotLoading;
