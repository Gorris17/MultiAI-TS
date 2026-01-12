import type { FileNode } from "@/lib/file-system";
import { VirtualFileSystem } from "@/lib/file-system";
import { streamText, appendResponseMessages } from "ai";
import { buildStrReplaceTool } from "@/lib/tools/str-replace";
import { buildFileManagerTool } from "@/lib/tools/file-manager";
import { prisma } from "@/lib/prisma";
import { getSession } from "@/lib/auth";
import { getLanguageModelForAgent, type AgentType } from "@/lib/multi-agent-provider";
import { generationPrompt } from "@/lib/prompts/generation";

export async function POST(req: Request) {
  const {
    messages,
    files,
    projectId,
    agentType = "claude",
  }: {
    messages: any[];
    files: Record<string, FileNode>;
    projectId?: string;
    agentType?: AgentType;
  } = await req.json();

  messages.unshift({
    role: "system",
    content: generationPrompt,
    providerOptions: {
      anthropic: { cacheControl: { type: "ephemeral" } },
    },
  });

  // Reconstruct the VirtualFileSystem from serialized data
  const fileSystem = new VirtualFileSystem();
  fileSystem.deserializeFromNodes(files);

  const model = getLanguageModelForAgent(agentType);
  // Use fewer steps for mock provider to prevent repetition
  const isMockProvider =
    !process.env.ANTHROPIC_API_KEY &&
    !process.env.OPENAI_API_KEY &&
    !process.env.GOOGLE_GENERATIVE_AI_API_KEY;
  const result = streamText({
    model,
    messages,
    maxTokens: 10_000,
    maxSteps: isMockProvider ? 4 : 40,
    onError: (err: any) => {
      console.error(err);
    },
    tools: {
      str_replace_editor: buildStrReplaceTool(fileSystem),
      file_manager: buildFileManagerTool(fileSystem),
    },
    onFinish: async ({ response }) => {
      // Save to project if projectId is provided and user is authenticated
      if (projectId) {
        try {
          // Check if user is authenticated
          const session = await getSession();
          if (!session) {
            console.error("User not authenticated, cannot save project");
            return;
          }

          // Get the current project to retrieve existing messages
          const currentProject = await prisma.project.findUnique({
            where: { id: projectId },
          });

          if (!currentProject) {
            console.error("Project not found");
            return;
          }

          // Parse existing messages
          let existingMessages: any = { claude: [], groq: [], gemini: [] };
          try {
            const parsed = JSON.parse(currentProject.messages);
            // Handle both old format (array) and new format (object)
            if (Array.isArray(parsed)) {
              existingMessages.claude = parsed;
            } else {
              existingMessages = parsed;
            }
          } catch {
            // If parsing fails, use empty messages
          }

          // Get the messages from the response
          const responseMessages = response.messages || [];
          // Combine original messages with response messages for this agent
          const allMessages = appendResponseMessages({
            messages: [...messages.filter((m) => m.role !== "system")],
            responseMessages,
          });

          // Update messages for the specific agent
          const updatedMessages = {
            ...existingMessages,
            [agentType]: allMessages,
          };

          await prisma.project.update({
            where: {
              id: projectId,
              userId: session.userId,
            },
            data: {
              messages: JSON.stringify(updatedMessages),
              data: JSON.stringify(fileSystem.serialize()),
            },
          });
        } catch (error) {
          console.error("Failed to save project data:", error);
        }
      }
    },
  });

  return result.toDataStreamResponse();
}

export const maxDuration = 120;
