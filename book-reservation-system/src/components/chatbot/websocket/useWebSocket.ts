import { useEffect, useState, useRef } from "react";
import { initSocket, sendMessage } from "./wsClient";
import { ChatMessage, UseWebSocketReturn } from "../../types/chatBotTypes";

export const useWebSocket = (): UseWebSocketReturn => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);  // Store chat messages
  const [sessionId, setSessionId] = useState<string | null>(null);  // Store session ID
  const socketRef = useRef<WebSocket | null>(null);  // Store socket reference

  useEffect(() => {
    socketRef.current = initSocket((msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);  // Update messages state on receiving new message
    });

    return () => {
      socketRef.current?.close();
    };
  }, []);
  useEffect(() => {
    const socket = socketRef.current;

    if (socket) {
      const handleMessage = (event: MessageEvent) => {
        const data = JSON.parse(event.data);
        if (data.type === "session_started" && data.session_id) {
          setSessionId(data.session_id);
        }
      };

      socket.addEventListener("message", handleMessage);

      return () => {
        socket.removeEventListener("message", handleMessage);
      };
    }
  }, []);

  const send = (text: string) => {
    if (sessionId) {
      sendMessage({
        sender: "user",         // Message sender is always the user
        content: text,          // The content is the user's input
        session_id: sessionId,  // Pass the session ID with each message
      });
    } else {
      console.warn("Session ID is missing. Cannot send message.");
    }
  };

  return { messages, send };
};
