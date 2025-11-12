export interface ChatMessage {
  sender: "user" | "bot" | string;
  content: string;
}


export interface UseWebSocketReturn {
  messages: ChatMessage[];
  send: (text: string) => void;
}