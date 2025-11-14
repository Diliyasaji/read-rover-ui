// chatBotTypes.ts

export interface ChatMessage {
  sender: "user" | "bot";
  content: string;
  type?: string; // Optional field for chunk/complete/streaming
  session_id?: string | null; // Optional session ID
  streaming?: boolean; // For streaming messages
  complete?: boolean; // For completion status
  chunk?: string; // For streaming chunks
  thread_id?: string; // For thread tracking
}

export interface UseWebSocketReturn {
  messages: ChatMessage[];
  send: (text: string) => void;
}
