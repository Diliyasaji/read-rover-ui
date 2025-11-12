import { useState, useEffect, useRef } from "react";
import {
  Box,
  IconButton,
  Paper,
  Typography,
  Stack,
  TextField,
  Button,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import "../chatbot/ChatBot.css";
import ChatBotLoading from "./components/chatBotLoading";
import { ChatMessage } from "../types/chatBotTypes";
import { initSocket, sendMessage } from "./websocket/wsClient";

const ChatBot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    if (open) {
      setLoading(true);
      const loadTimer = window.setTimeout(() => setLoading(false), 1200);
      timersRef.current.push(loadTimer);

      const socket = initSocket((msg: ChatMessage) => {
        setMessages((prev) => [...prev, msg]);
        if (msg.sender !== "user") {
          setLoading(false);
          timersRef.current.forEach((t) => clearTimeout(t));
          timersRef.current = [];
        }
      });

      return () => {
        timersRef.current.forEach((t) => clearTimeout(t));
        timersRef.current = [];
        socket.close();
      };
    }
  }, [open]);

  const toggleChat = () => setOpen((v) => !v);

  const handleSend = () => {
    if (input.trim()) {
      const userMessage: ChatMessage = { content: input, sender: "user" };
      setMessages((prev) => [...prev, userMessage]);
      sendMessage(userMessage);
      setInput("");
      // show loading until bot replies (or until fallback timeout)
      setLoading(true);
      const replyTimeout = window.setTimeout(() => {
        setLoading(false);
      }, 15000); // fallback: stop loading after 15s
      timersRef.current.push(replyTimeout);
    }
  };

  return (
    <>
      {!open ? (
        <Box className="chatBotBox" onClick={toggleChat}>
          <Box
            component="img"
            src="/chatBotBgNew.gif"
            alt="ChatBot"
            className="chatBotVideo"
          />
        </Box>
      ) : (
        <Paper elevation={6} className="chatBotPaper">
          <Box className="chatHeader">
            <Stack direction="row" alignItems="center" spacing={1}>
              <AutoStoriesIcon />
              <Typography variant="subtitle1" fontWeight={600}>
                Library Assistant
              </Typography>
            </Stack>
            <IconButton
              onClick={toggleChat}
              size="small"
              sx={{ color: "#fff" }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          {/* Message area */}
          <Box
            className="messagesContainer"
            sx={{
              flex: 1,
              bgcolor: "#fff",
              p: 2,
              overflowY: "auto",
              position: "relative",
            }}
          >
            {messages.map((msg, index) => (
              <Box
                key={index}
                className={`message-bubble ${
                  msg.sender === "user" ? "user-message" : "bot-message"
                }`}
              >
                <Typography>{msg.content}</Typography>
              </Box>
            ))}

            {loading && <ChatBotLoading message="Connecting to assistant..." />}
          </Box>
          <Box
            sx={{
              bgcolor: "#fff",
              p: 2,
              borderTop: "1px solid #e0e0e0",
              display: "flex",
              gap: 1,
            }}
          >
            <TextField
              className="chat-input"
              fullWidth
              size="small"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSend();
              }}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "20px",
                  bgcolor: "#f0f2f5",
                }
              }}
              disabled={loading}
            />
            <Button
              variant="contained"
              onClick={handleSend}
              sx={{
                borderRadius: "20px",
                minWidth: "40px",
                height: "40px",
              }}
              disabled={loading}
            >
              Send
            </Button>
          </Box>
        </Paper>
      )}
    </>
  );
};
export default ChatBot;
