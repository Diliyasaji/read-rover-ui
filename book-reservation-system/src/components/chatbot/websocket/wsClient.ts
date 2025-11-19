import { ChatMessage } from "../../types/chatBotTypes";

let socket: WebSocket | null = null;

export const initSocket = (
  onMessage: (msg: ChatMessage) => void
): WebSocket => {
  const ws = new WebSocket("ws://127.0.0.1:8000/v1/chat/ws");

  ws.onopen = () => {
    console.log("WebSocket connected");
  };

  ws.onmessage = (event: MessageEvent) => {
    let data: any = null;

    // -----------------------------
    // 1. Parse safely
    // -----------------------------
    try {
      data = JSON.parse(event.data);
    } catch (error) {
      console.error("JSON Parse Error:", event.data);
      onMessage({
        sender: "bot",
        type: "text",
        content: "Received invalid message: " + event.data,
        session_id: null,
      });
      return;
    }

    // -----------------------------
    // 2. FULL LOGGING
    // -----------------------------
    console.log("🔥 FULL WEBSOCKET MESSAGE:", data);
    console.log("📌 type:", data.type);
    console.log("📌 answer:", data.answer);
    console.log("📌 formatted_response:", data.formatted_response);
    console.log("📌 title:", data.title);
    console.log("📌 books:", data.formatted_response?.books);
    console.log("📌 metadata:", data.formatted_response?.metadata);

    // -------------------------------------------------------
    // IGNORE SYSTEM / GUARDRAIL / PROGRESS EVENTS
    // -------------------------------------------------------
    if (
      data.type === "query_received" ||
      data.type === "progress" ||
      data.type === "input_guardrails" ||
      data.type === "output_guardrails" ||
      data.type === "info"
    ) {
      return;
    }
    const intent =
      data.intent || data.formatted_response?.intent || data.detected_intent;

    // =====================================================
    // 3. BOOK RECOMMENDATION (MUST COME FIRST!!)
    // =====================================================
    if (intent === "BOOK_RECOMMENDATION") {
      console.log("📚 BOOKS RECEIVED:", data);

      onMessage({
        sender: "bot",
        type: "book_recommendation",
        content: data.formatted_response?.answer || "",
        books: data.formatted_response?.books || [],
        session_id: data.session_id || null,
        intent: data.intent,
      });
      return;
    }

    // =====================================================
    // 4. GENERIC RESPONSE (comes AFTER book recommendation)
    // =====================================================
    if (data.type === "response") {
      onMessage({
        sender: "bot",
        type: "text",
        content: data.formatted_response?.answer || "",
        session_id: data.session_id || null,
      });
      return;
    }

    // =====================================================
    // 5. STREAMING MESSAGE
    // =====================================================
    if (data.type === "message" && data.role === "assistant") {
      onMessage({
        sender: "bot",
        type: "streaming",
        content: data.content || "",
        chunk: data.chunk || "",
        complete: data.complete || false,
        streaming: data.streaming,
        thread_id: data.thread_id,
        session_id: data.thread_id,
      });
      return;
    }

    // =====================================================
    // 6. FALLBACK (formatted response)
    // =====================================================
    if (data.formatted_response?.answer) {
      onMessage({
        sender: "bot",
        type: "text",
        content: data.formatted_response.answer,
        session_id: data.session_id,
      });
      return;
    }

    // =====================================================
    // 7. FINAL FALLBACK (any answer or text)
    // =====================================================
    if (data.response || data.reply || data.answer) {
      onMessage({
        sender: "bot",
        type: "text",
        content: data.response || data.reply || data.answer,
        session_id: data.session_id,
      });
      return;
    }

    // =====================================================
    // 8. LAST RESORT
    // =====================================================
    onMessage({
      sender: "bot",
      type: "text",
      content: data.message || data.text,
      session_id: data.session_id || null,
    });
  };

  ws.onclose = () => {
    console.log("WebSocket connection closed");
  };

  ws.onerror = (err) => {
    console.error("WebSocket error:", err);
  };

  socket = ws;
  return ws;
};

export const sendMessage = (message: ChatMessage): void => {
  if (socket && socket.readyState === WebSocket.OPEN) {
    const payload = {
      query: message.content,
      session_id: message.session_id || null,
    };

    socket.send(JSON.stringify(payload));
  } else {
    console.warn(
      "WebSocket is not open. Cannot send message. State:",
      socket?.readyState
    );
  }
};
