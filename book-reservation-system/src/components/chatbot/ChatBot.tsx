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
import SendIcon from "@mui/icons-material/Send";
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
  const [currentStreamingMessage, setCurrentStreamingMessage] =
    useState<string>("");
  const [isStreaming, setIsStreaming] = useState(false);
  const timersRef = useRef<number[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    setLoading(true);
    const loadTimer = window.setTimeout(() => setLoading(false), 1200);
    timersRef.current.push(loadTimer);
    socketRef.current = initSocket((msg: ChatMessage) => {
      if (msg.type === "session_started") {
        setSessionId(msg.session_id || `session_${Date.now()}`);
        setMessages((prev) => [...prev, msg]);
      } else if (msg.type === "streaming") {
        if (msg.streaming && msg.content) {
          setIsStreaming(true);
          setMessages((prev) => {
            const lastMessageIndex = prev.length - 1;
            const lastMessage = prev[lastMessageIndex];

            if (
              lastMessage &&
              lastMessage.sender === "bot" &&
              lastMessage.type === "streaming" &&
              !lastMessage.complete
            ) {
              return [
                ...prev.slice(0, -1),
                { ...lastMessage, content: msg.content },
              ];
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
            if (
              lastMessage &&
              lastMessage.sender === "bot" &&
              lastMessage.type === "streaming"
            ) {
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
              className="chatbotIcon"
              size="small"
            >
              <CloseIcon />
            </IconButton>
          </Box>
          <Box className={`messagesContainer ${loading ? "no-scroll" : ""}`}>
            {messages.map((msg, index) => (
              <Box key={index}>
                {msg.type !== "book_recommendation" ? (
                  <Box
                    className={`message-bubble ${msg.sender === "user" ? "user-message" : "bot-message"}`}
                  >
                    <Typography>{msg.content}</Typography>
                  </Box>
                ) : (
                  <>
                    <Box className="messageBubble botMessage">
                      <Typography>{msg.content}</Typography>
                    </Box>
                    <Box className="booksScrollContainer">
                      {msg.books?.map((book, idx) => (
                        <Paper key={idx} className="bookCardChatbot">
                          <Box className="bookImageWrapper">
                            <img
                              src={book.image_url || "./no-cover.png"}
                              alt={book.title}
                              className="bookImageChatbot"
                            />
                          </Box>

                          <Box className="bookDetails">
                            <Typography variant="h6" className="bookTitle">
                              {book.title}
                            </Typography>

                            <Typography
                              variant="subtitle2"
                              className="bookAuthor"
                            >
                              {book.author}
                            </Typography>

                            <Typography
                              variant="body2"
                              className="bookDescription"
                            >
                              {book.description}
                            </Typography>
                          </Box>
                        </Paper>
                      ))}
                    </Box>
                  </>
                )}
              </Box>
            ))}
            <div ref={messagesEndRef} />
            {loading && !isStreaming && (
              <ChatBotLoading message={"thinking..."} />
            )}
          </Box>
          <Box className="chatbotInputContainer">
            <TextField
              className="sendInputBox"
              fullWidth
              size="small"
              placeholder="Type your message..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              error={input.length > 180}
              helperText={
                input.length > 180
                  ? "Maximum 180 characters allowed"
                  : `${input.length}/180`
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" && input.length <= 180) handleSend();
              }}
              disabled={loading}
            />

            <Button
              variant="contained"
              onClick={handleSend}
              className="sendIcon"
              disabled={loading || !input.trim() || input.length > 180}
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
