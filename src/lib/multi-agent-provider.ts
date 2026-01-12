import { anthropic } from "@ai-sdk/anthropic";
import { openai } from "@ai-sdk/openai";
import { google } from "@ai-sdk/google";
import { groq } from "@ai-sdk/groq";
import type { LanguageModelV1 } from "@ai-sdk/provider";
import { MockLanguageModel } from "./provider";

export type AgentType = "claude" | "groq" | "gemini";

export interface AgentConfig {
  type: AgentType;
  model: string;
  apiKey?: string;
}

const DEFAULT_MODELS: Record<AgentType, string> = {
  claude: "claude-haiku-4-5",
  groq: "llama-3.3-70b-versatile",
  gemini: "gemini-2.0-flash-exp",
};

export function getLanguageModelForAgent(
  agentType: AgentType
): any {
  const model = DEFAULT_MODELS[agentType];

  switch (agentType) {
    case "claude": {
      const apiKey = process.env.ANTHROPIC_API_KEY;
      if (!apiKey || apiKey.trim() === "") {
        console.log(
          `No ANTHROPIC_API_KEY found for Claude, using mock provider`
        );
        return new MockLanguageModel("mock-claude-sonnet-4-0");
      }
      return anthropic(model);
    }

    case "groq": {
      const apiKey = process.env.GROQ_API_KEY;
      if (!apiKey || apiKey.trim() === "") {
        console.log(`No GROQ_API_KEY found for Groq, using mock provider`);
        return new MockLanguageModel("mock-llama-3.3-70b");
      }
      return groq(model);
    }

    case "gemini": {
      const apiKey = process.env.GOOGLE_GENERATIVE_AI_API_KEY;
      if (!apiKey || apiKey.trim() === "") {
        console.log(
          `No GOOGLE_GENERATIVE_AI_API_KEY found for Gemini, using mock provider`
        );
        return new MockLanguageModel("mock-gemini-2.0-flash");
      }
      return google(model);
    }

    default:
      throw new Error(`Unknown agent type: ${agentType}`);
  }
}

export function getAgentDisplayName(agentType: AgentType): string {
  switch (agentType) {
    case "claude":
      return "Claude (Anthropic)";
    case "groq":
      return "Llama 3.3 (Groq) ⚡";
    case "gemini":
      return "Gemini (Google)";
    default:
      return agentType;
  }
}

export function getAgentColor(agentType: AgentType): string {
  switch (agentType) {
    case "claude":
      return "bg-orange-500";
    case "groq":
      return "bg-purple-600";
    case "gemini":
      return "bg-blue-500";
    default:
      return "bg-gray-500";
  }
}
