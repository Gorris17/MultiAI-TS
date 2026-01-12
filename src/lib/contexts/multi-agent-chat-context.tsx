"use client";

import {
  createContext,
  useContext,
  ReactNode,
  useEffect,
} from "react";
import { useChat as useAIChat } from "@ai-sdk/react";
import { Message } from "ai";
import { useFileSystem } from "./file-system-context";
import { setHasAnonWork } from "@/lib/anon-work-tracker";
import { AgentType } from "@/lib/multi-agent-provider";

interface MultiAgentChatContextProps {
  projectId?: string;
  initialMessages?: {
    claude: Message[];
    groq: Message[];
    gemini: Message[];
  };
}

interface AgentChatState {
  messages: Message[];
  input: string;
  handleInputChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
  handleSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  status: string;
}

interface MultiAgentChatContextType {
  claude: AgentChatState;
  groq: AgentChatState;
  gemini: AgentChatState;
}

const MultiAgentChatContext = createContext<
  MultiAgentChatContextType | undefined
>(undefined);

export function MultiAgentChatProvider({
  children,
  projectId,
  initialMessages = { claude: [], groq: [], gemini: [] },
}: MultiAgentChatContextProps & { children: ReactNode }) {
  const { fileSystem, handleToolCall } = useFileSystem();

  // Claude chat
  const claudeChat = useAIChat({
    api: "/api/chat",
    initialMessages: initialMessages.claude,
    body: {
      files: fileSystem.serialize(),
      projectId,
      agentType: "claude" as AgentType,
    },
    onToolCall: ({ toolCall }) => {
      handleToolCall(toolCall);
    },
  });

  // Groq chat
  const groqChat = useAIChat({
    api: "/api/chat",
    initialMessages: initialMessages.groq,
    body: {
      files: fileSystem.serialize(),
      projectId,
      agentType: "groq" as AgentType,
    },
    onToolCall: ({ toolCall }) => {
      handleToolCall(toolCall);
    },
  });

  // Gemini chat
  const geminiChat = useAIChat({
    api: "/api/chat",
    initialMessages: initialMessages.gemini,
    body: {
      files: fileSystem.serialize(),
      projectId,
      agentType: "gemini" as AgentType,
    },
    onToolCall: ({ toolCall }) => {
      handleToolCall(toolCall);
    },
  });

  // Track anonymous work
  useEffect(() => {
    if (!projectId) {
      const allMessages = [
        ...claudeChat.messages,
        ...groqChat.messages,
        ...geminiChat.messages,
      ];
      if (allMessages.length > 0) {
        setHasAnonWork(allMessages, fileSystem.serialize());
      }
    }
  }, [
    claudeChat.messages,
    groqChat.messages,
    geminiChat.messages,
    fileSystem,
    projectId,
  ]);

  return (
    <MultiAgentChatContext.Provider
      value={{
        claude: {
          messages: claudeChat.messages,
          input: claudeChat.input,
          handleInputChange: claudeChat.handleInputChange,
          handleSubmit: claudeChat.handleSubmit,
          status: claudeChat.status,
        },
        groq: {
          messages: groqChat.messages,
          input: groqChat.input,
          handleInputChange: groqChat.handleInputChange,
          handleSubmit: groqChat.handleSubmit,
          status: groqChat.status,
        },
        gemini: {
          messages: geminiChat.messages,
          input: geminiChat.input,
          handleInputChange: geminiChat.handleInputChange,
          handleSubmit: geminiChat.handleSubmit,
          status: geminiChat.status,
        },
      }}
    >
      {children}
    </MultiAgentChatContext.Provider>
  );
}

export function useMultiAgentChat() {
  const context = useContext(MultiAgentChatContext);
  if (context === undefined) {
    throw new Error(
      "useMultiAgentChat must be used within a MultiAgentChatProvider"
    );
  }
  return context;
}
