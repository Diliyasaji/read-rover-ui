import { ChatMessage } from "../../types/chatBotTypes";

let socket: WebSocket | null = null;

export const initSocket = (onMessage: (msg: ChatMessage) => void): WebSocket => {
  // Connect to the WebSocket server
  const ws = new WebSocket("ws://127.0.0.1:8000/v1/chat/ws");

  ws.onopen = () => {
    console.log("WebSocket connected");
  };

  // Handle incoming messages from the server
  ws.onmessage = (event: MessageEvent) => {
    try {
      const data = JSON.parse(event.data);
      
      // Handle different message types from server
      if (data.type === "session_started") {
        // Session initialization message
        const sessionMessage: ChatMessage = {
          content: data.message || "Chat session started!",
          sender: "bot",
          session_id: data.session_id,
          type: "session_started"
        };
        onMessage(sessionMessage);
        
      } else if (data.type === "message_received") {
        return; // Skip showing this in UI
        
      } else if (data.type === "message" && data.role === "assistant") {
        // Streaming bot response
        const streamMessage: ChatMessage = {
          type: "streaming",
          streaming: data.streaming,
          complete: data.complete || false,
          content: data.content || "",
          chunk: data.chunk || "",
          thread_id: data.thread_id,
          sender: "bot" as const,
          session_id: data.thread_id
        };
        
        onMessage(streamMessage);
        
      } else if (data.reply || data.response) {
        // Standard reply format
        const chatMessage: ChatMessage = {
          content: data.reply || data.response,
          sender: "bot",
          session_id: data.session_id || null
        };
        onMessage(chatMessage);
        
      } else if (data.content && data.sender) {
        // Already proper ChatMessage format
        onMessage(data);
        
      } else {
        // Fallback for any other format
        const fallbackMessage: ChatMessage = {
          content: data.message || data.text || data.content || JSON.stringify(data),
          sender: "bot",
          session_id: data.session_id || null
        };
        onMessage(fallbackMessage);
      }
    } catch (err) {
      console.error("❌ Error parsing WebSocket message:", err);
      console.error("Raw data that failed:", event.data);
      
      // Still try to show something to the user
      onMessage({
        content: `Error: Received invalid message format: ${event.data}`,
        sender: "bot",
        session_id: null
      });
    }
  };

  // Log WebSocket close event
  ws.onclose = () => {
    console.log("WebSocket connection closed");
  };

  // Handle WebSocket errors
  ws.onerror = (err) => {
    console.error("WebSocket error:", err);
  };

  socket = ws;  // Store socket reference
  return ws;
};

export const sendMessage = (message: ChatMessage): void => {
  // Ensure WebSocket is open before sending a message
  if (socket && socket.readyState === WebSocket.OPEN) {
    
    // Send the message with query field as the server might expect
    const payload = {
      query: message.content,
      session_id: message.session_id || null
    };
    
    socket.send(JSON.stringify(payload));
  } else {
    console.warn("⚠️ WebSocket is not open. Cannot send message. State:", socket?.readyState);
    console.warn("WebSocket states: 0=CONNECTING, 1=OPEN, 2=CLOSING, 3=CLOSED");
  }
};
