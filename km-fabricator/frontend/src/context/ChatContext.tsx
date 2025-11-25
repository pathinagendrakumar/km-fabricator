import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
} from "react";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: string;
  sources?: string[];
};

type ChatContextValue = {
  messages: ChatMessage[];
  isLoading: boolean;
  selectedFabricId: string | null;
  setSelectedFabricId: (id: string | null) => void;
  sendMessage: (input: string) => Promise<void>;
  resetChat: () => void;
};

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export const ChatProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedFabricId, setSelectedFabricId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const sendMessage = async (input: string) => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
      role: "user",
      content: input,
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);

    // TODO: replace this with real backend /chat API call
    setIsLoading(true);
    try {
      const assistantMessage: ChatMessage = {
        id: "assistant-" + Date.now(),
        role: "assistant",
        content: `Mock response for: "${input}" (wire to FastAPI later)`,
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const resetChat = () => setMessages([]);

  const value: ChatContextValue = {
    messages,
    isLoading,
    selectedFabricId,
    setSelectedFabricId,
    sendMessage,
    resetChat,
  };

  return (
    <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
  );
};

export const useChat = () => {
  const ctx = useContext(ChatContext);
  if (!ctx) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return ctx;
};