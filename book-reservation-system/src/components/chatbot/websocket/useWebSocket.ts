import { useEffect, useState, useRef } from "react";
import { initSocket, sendMessage } from "./wsClient";
import { ChatMessage, UseWebSocketReturn } from "../../types/chatBotTypes";

export const useWebSocket = (): UseWebSocketReturn => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const socketRef = useRef<WebSocket | null>(null);

  useEffect(() => {
    socketRef.current = initSocket((msg: ChatMessage) => {
      setMessages((prev) => [...prev, msg]);
    });

    return () => {
      socketRef.current?.close();
    };
  }, []);

  const send = (text: string) => {
    sendMessage({ sender: "user", content: text });
  };

  return { messages, send };
};
