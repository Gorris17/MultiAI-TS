"use client";

import { MessageList } from "./MessageList";
import { MessageInput } from "./MessageInput";
import { useMultiAgentChat } from "@/lib/contexts/multi-agent-chat-context";
import { getAgentDisplayName, getAgentColor, type AgentType } from "@/lib/multi-agent-provider";

interface MultiAgentChatInterfaceProps {
  agentType: AgentType;
}

export function MultiAgentChatInterface({ agentType }: MultiAgentChatInterfaceProps) {
  const chats = useMultiAgentChat();
  const chat = chats[agentType];

  return (
    <div className="h-full flex flex-col">
      {/* Agent Header */}
      <div className={`px-4 py-3 ${getAgentColor(agentType)} text-white font-medium text-sm`}>
        {getAgentDisplayName(agentType)}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-hidden">
        <MessageList messages={chat.messages} isLoading={chat.status === "in_progress"} />
      </div>

      {/* Input */}
      <div className="border-t border-neutral-200">
        <MessageInput
          input={chat.input}
          handleInputChange={chat.handleInputChange}
          handleSubmit={chat.handleSubmit}
          isLoading={chat.status === "in_progress"}
        />
      </div>
    </div>
  );
}
