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
    setLoading(true);
    const loadTimer = window.setTimeout(() => setLoading(false), 1200);
    timersRef.current.push(loadTimer);

    // Initialize WebSocket connection
    socketRef.current = initSocket((msg: ChatMessage) => {

      if (msg.type === "session_started") {
        setSessionId(msg.session_id || `session_${Date.now()}`);
        setMessages((prev) => [...prev, msg]); // <-- This adds the welcome message

      } else if (msg.type === "streaming") {
        // Handle streaming messages
        if (msg.streaming && msg.content) {
          setIsStreaming(true);
          setMessages((prev) => {
            const lastMessageIndex = prev.length - 1;
            const lastMessage = prev[lastMessageIndex];
            
            if (lastMessage && lastMessage.sender === "bot" && lastMessage.type === "streaming" && !lastMessage.complete) {
              return [...prev.slice(0, -1), { ...lastMessage, content: msg.content }];
            } else {
              return [...prev, { ...msg, content: msg.content, sender: "bot" }];
            }
          });
        }

        if (msg.complete) {
          setIsStreaming(false);
          setCurrentStreamingMessage("");
          setLoading(false);
          
          setMessages((prev) => {
            const lastMessage = prev[prev.length - 1];
            if (lastMessage && lastMessage.sender === "bot" && lastMessage.type === "streaming") {
                return [...prev.slice(0, -1), { ...lastMessage, complete: true }];
            }
            return prev;
          });
          
          timersRef.current.forEach((t) => clearTimeout(t));
          timersRef.current = [];
        }

      } else {
        setMessages((prev) => [...prev, msg]);
        if (msg.sender !== "user") {
          setLoading(false);
          timersRef.current.forEach((t) => clearTimeout(t));
          timersRef.current = [];
        }
      }
    });

    return () => {
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current = [];
      socketRef.current?.close();
    };
  }, []);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);
  
  const toggleChat = () => setOpen((v) => !v);

  const handleSend = () => {
    if (input.trim() && !loading) {
      // Use the existing session ID or create a temporary one if none exists (for the first message)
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
      setLoading(true);
      const replyTimeout = window.setTimeout(() => {
        setLoading(false);
      }, 15000); 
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
                className={`message-bubble ${msg.sender === "user" ? "user-message" : "bot-message"}`}
              >
                <Typography>{msg.content}</Typography>
                {isStreaming && msg.sender === "bot" && index === messages.length - 1 && (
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
            {/* Add ref for auto-scrolling */}
            <div ref={messagesEndRef} /> 

            {loading && !isStreaming && <ChatBotLoading message={"Connecting to assistant..."} />}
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
              disabled={loading || !input.trim()}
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