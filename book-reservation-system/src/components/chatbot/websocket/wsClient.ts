import { ChatMessage } from "../../types/chatBotTypes";
let socket: WebSocket | null = null;

export const initSocket = (onMessage: (msg: ChatMessage) => void): WebSocket => {
  
const ws = new WebSocket("ws://127.0.0.1:8000/ws/chat");

  ws.onopen = () => console.log("WebSocket connected");
  ws.onmessage = (event: MessageEvent) => {
    try {
      const data: ChatMessage = JSON.parse(event.data);
      onMessage(data);
    } catch (err) {
      console.error("Invalid WebSocket message:", err);
    }
  };
  ws.onclose = () => console.log("WebSocket closed");
  ws.onerror = (err) => console.error("WebSocket error:", err);
  socket = ws;
  return ws;
};

export const sendMessage = (message: ChatMessage): void => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    socket.send(JSON.stringify(message));
  } else {
    console.warn("WebSocket is not open. Cannot send message.");
  }
};
