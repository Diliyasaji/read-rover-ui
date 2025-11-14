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
import SendIcon from '@mui/icons-material/Send';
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
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentStreamingMessage, setCurrentStreamingMessage] = useState<string>("");
  const [isStreaming, setIsStreaming] = useState(false);
  const timersRef = useRef<number[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    if (open) {
      setLoading(true);
      const loadTimer = window.setTimeout(() => setLoading(false), 1200);
      timersRef.current.push(loadTimer);

      // Initialize WebSocket connection
      socketRef.current = initSocket((msg: ChatMessage) => {

        if (msg.type === "session_started") {
          // Handle session start
          setSessionId(msg.session_id || `session_${Date.now()}`);
          setMessages((prev) => [...prev, msg]);

        } else if (msg.type === "streaming") {
          // Handle streaming messages
          if (msg.streaming && msg.content) {
            setIsStreaming(true);
            setCurrentStreamingMessage(msg.content);

            // Update or create streaming message in the UI
            setMessages((prev) => {
              const lastMessage = prev[prev.length - 1];
              if (lastMessage && lastMessage.sender === "bot" && lastMessage.type === "streaming") {
                // Update existing streaming message
                return [...prev.slice(0, -1), { ...msg, content: msg.content }];
              } else {
                // Create new streaming message
                return [...prev, { ...msg, content: msg.content }];
              }
            });
          }

          // Check if streaming is complete
          if (msg.complete) {
            setIsStreaming(false);
            setCurrentStreamingMessage("");
            setLoading(false);
            timersRef.current.forEach((t) => clearTimeout(t));
            timersRef.current = [];
          }

        } else {
          // Handle regular messages
          setMessages((prev) => [...prev, msg]);
          if (msg.sender !== "user") {
            setLoading(false);
            timersRef.current.forEach((t) => clearTimeout(t));
            timersRef.current = [];
          }
        }

        // Set session ID if provided
        if (msg.session_id && !sessionId) {
          setSessionId(msg.session_id);
        }
      });

      return () => {
        timersRef.current.forEach((t) => clearTimeout(t));
        timersRef.current = [];
        socketRef.current?.close();
      };
    }
  }, [open]);

  const toggleChat = () => setOpen((v) => !v);

  const handleSend = () => {
    if (input.trim()) {
      // If no session ID yet, create one
      const currentSessionId = sessionId || `session_${Date.now()}`;
      if (!sessionId) {
        setSessionId(currentSessionId);
      }

      const userMessage: ChatMessage = {
        content: input,
        sender: "user",
        session_id: currentSessionId,
      };

      setMessages((prev) => [...prev, userMessage]);
      sendMessage(userMessage);
      setInput("");
      // Show loading until bot replies (or fallback timeout)
      setLoading(true);
      const replyTimeout = window.setTimeout(() => {
        setLoading(false);
      }, 15000); // Fallback: stop loading after 15s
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
                Lexi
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
                className={`message-bubble ${msg.sender === "user" ? "user-message" : "bot-message"
                  }`}
              >
                <Typography>{msg.content}</Typography>
                {msg.type === "streaming" && isStreaming && index === messages.length - 1 && (
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', ml: 1 }}>
                    <Box
                      sx={{
                        width: 4,
                        height: 4,
                        borderRadius: '50%',
                        bgcolor: '#1976d2',
                        animation: 'blink 1s infinite',
                      }}
                    />
                  </Box>
                )}
              </Box>
            ))}

            {(loading || isStreaming) && <ChatBotLoading message={isStreaming ? "Assistant is typing..." : "Connecting to assistant..."} />}
          </Box>

          {/* Input section */}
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
                },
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
              <SendIcon />
            </Button>
          </Box>
        </Paper>
      )}
    </>
  );
};

export default ChatBot;
