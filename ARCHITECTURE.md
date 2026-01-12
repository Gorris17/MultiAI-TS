# Multi-Agent Architecture

## Visual Layout

```
┌──────────────────────────────────────────────────────────────────────┐
│                         UIGen Multi-Agent Interface                   │
├────────────┬────────────┬────────────┬──────────────────────────────┤
│   Claude   │   Groq ⚡  │   Gemini   │      Preview / Code          │
│ (Anthropic)│  (Llama)   │  (Google)  │                              │
├────────────┼────────────┼────────────┤                              │
│            │            │            │  ┌────────────────────────┐  │
│ Messages   │ Messages   │ Messages   │  │                        │  │
│            │            │            │  │   Live Preview         │  │
│  - User    │  - User    │  - User    │  │   (React Component)    │  │
│  - AI      │  - AI      │  - AI      │  │                        │  │
│            │            │            │  │   OR                   │  │
│            │            │            │  │                        │  │
│            │            │            │  │   Code Editor          │  │
│            │            │            │  │   ├─ File Tree         │  │
│            │            │            │  │   └─ Monaco Editor     │  │
│            │            │            │  │                        │  │
│            │            │            │  └────────────────────────┘  │
│            │            │            │                              │
│ ┌────────┐ │ ┌────────┐ │ ┌────────┐ │                              │
│ │ Input  │ │ │ Input  │ │ │ Input  │ │                              │
│ └────────┘ │ └────────┘ │ └────────┘ │                              │
└────────────┴────────────┴────────────┴──────────────────────────────┘
                              ▲
                              │
                    Shared File System
                    (All agents read/write)
```

## Data Flow

```
User Input (Chat 1)          User Input (Chat 2)          User Input (Chat 3)
       │                             │                             │
       ▼                             ▼                             ▼
  Claude Agent                  Groq Agent                  Gemini Agent
       │                             │                             │
       ├─────────────────────────────┼─────────────────────────────┤
       │                             │                             │
       ▼                             ▼                             ▼
                         API Route (/api/chat)
                    (agentType: claude|groq|gemini)
                                   │
                                   ▼
                         Multi-Agent Provider
                    ┌──────────────┴──────────────┐
                    │                             │
              Check API Key                  Get Model
                    │                             │
                    ├─────────────────────────────┤
                    │                             │
             API Key Found?                API Key Missing
                    │                             │
                    ▼                             ▼
            Real AI Provider              Mock Provider
       (Claude/Groq/Gemini)            (Static Components)
                    │                             │
                    └─────────────┬───────────────┘
                                  │
                                  ▼
                         Stream Response
                    (Text + Tool Calls)
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    ▼             ▼             ▼
            Create File    Update File    Delete File
                    │             │             │
                    └─────────────┼─────────────┘
                                  ▼
                      Virtual File System
                    (Shared by all agents)
                                  │
                    ┌─────────────┼─────────────┐
                    │             │             │
                    ▼             ▼             ▼
              Preview Panel   Code Editor   Database
                                              (Save)
```

## Component Architecture

```
app/
├── multi-agent-main-content.tsx
│   └── FileSystemProvider (Shared)
│       └── MultiAgentChatProvider
│           ├── Claude Chat (useAIChat)
│           ├── Groq Chat (useAIChat)
│           └── Gemini Chat (useAIChat)
│
├── api/chat/route.ts
│   └── Handles requests from all agents
│       ├── Receives: { messages, files, agentType, projectId }
│       ├── Calls: getLanguageModelForAgent(agentType)
│       └── Returns: Streaming response with tool calls
│
lib/
├── multi-agent-provider.ts
│   ├── getLanguageModelForAgent()
│   │   ├── "claude" → anthropic(model) or MockLanguageModel
│   │   ├── "groq" → groq(model) or MockLanguageModel
│   │   └── "gemini" → google(model) or MockLanguageModel
│   ├── getAgentDisplayName()
│   └── getAgentColor()
│
├── contexts/
│   ├── file-system-context.tsx
│   │   └── VirtualFileSystem (shared instance)
│   │       ├── handleToolCall() - Processes file operations
│   │       └── serialize() - Converts to JSON for API calls
│   │
│   └── multi-agent-chat-context.tsx
│       ├── Claude: { messages, input, handleSubmit, status }
│       ├── Groq: { messages, input, handleSubmit, status }
│       └── Gemini: { messages, input, handleSubmit, status }
│
└── tools/
    ├── str-replace.ts - File creation/editing tool
    └── file-manager.ts - File rename/delete tool
```

## Message Flow Example

### Scenario: User asks Groq to create a button component

```
1. User types in Groq chat panel
   Input: "Create a blue button component"

2. MultiAgentChatInterface (Groq)
   └── Calls groqChat.handleSubmit()

3. useAIChat hook
   └── POST to /api/chat
       Body: {
         messages: [...],
         files: { /* current file system */ },
         agentType: "groq",
         projectId: "abc123"
       }

4. API Route
   ├── Gets model: groq("llama-3.3-70b-versatile")
   ├── Calls streamText() with tools
   └── Streams response back

5. Groq AI generates tool calls
   Tool: str_replace_editor
   Args: {
     command: "create",
     path: "/components/Button.jsx",
     file_text: "export default function Button() { ... }"
   }

6. File System Context
   ├── handleToolCall() intercepts the tool call
   ├── Creates file in VirtualFileSystem
   └── Triggers refreshTrigger

7. UI Updates
   ├── File Tree shows new file
   ├── Preview re-renders with new component
   └── Other agents can now see this file
   └── Message appears in Groq chat panel

8. Database (if authenticated)
   └── Saves groq messages: [
         { role: "user", content: "Create a blue button..." },
         { role: "assistant", content: "I'll create...", tool_calls: [...] }
       ]
```

## Shared File System

All three agents operate on the **same VirtualFileSystem instance**:

```typescript
// In FileSystemProvider (single instance)
const [fileSystem] = useState(() => new VirtualFileSystem());

// All agents use the same instance
claudeChat.body = { files: fileSystem.serialize() }
groqChat.body = { files: fileSystem.serialize() }
geminiChat.body = { files: fileSystem.serialize() }
```

When any agent modifies a file:
1. Tool call is executed on shared `fileSystem` instance
2. `refreshTrigger` increments, forcing UI refresh
3. All agents see the change in their next request
4. Preview updates immediately

## Database Schema

```prisma
model Project {
  id        String
  name      String
  userId    String?
  messages  String   // JSON: { claude: [], groq: [], gemini: [] }
  data      String   // JSON: { "/App.jsx": {...}, ... }
  createdAt DateTime
  updatedAt DateTime
}
```

Each agent's conversation is stored separately but in the same project.

## API Key Resolution

```
Request comes in with agentType: "groq"
                    │
                    ▼
         getLanguageModelForAgent("groq")
                    │
                    ▼
         Check process.env.GROQ_API_KEY
                    │
        ┌───────────┴────────────┐
        │                        │
    Key Found              Key Missing
        │                        │
        ▼                        ▼
groq("llama-3.3...")   MockLanguageModel
        │                        │
        └───────────┬────────────┘
                    │
                    ▼
           Return LanguageModelV1
```

## Benefits of This Architecture

1. **Independent Chats**: Each agent maintains its own conversation
2. **Shared State**: All agents work on the same files
3. **Scalable**: Easy to add more agents (just add to AgentType union)
4. **Flexible**: Mix real and mock providers seamlessly
5. **Persistent**: Each agent's history saved to database
6. **Type-Safe**: TypeScript ensures agent types are valid
7. **Fast**: Streaming responses for real-time feedback

## Adding a New Agent

To add a 4th agent (e.g., "mistral"):

1. **Install SDK**: `npm install @ai-sdk/mistral`
2. **Update Type**: `export type AgentType = "claude" | "groq" | "gemini" | "mistral"`
3. **Add Model**: `DEFAULT_MODELS.mistral = "mistral-large-latest"`
4. **Add Provider Case**:
   ```typescript
   case "mistral": {
     const apiKey = process.env.MISTRAL_API_KEY;
     if (!apiKey) return new MockLanguageModel("mock-mistral");
     return mistral(model);
   }
   ```
5. **Add Display Name**: `case "mistral": return "Mistral AI"`
6. **Add Color**: `case "mistral": return "bg-red-500"`
7. **Update Context**: Add `mistral: AgentChatState` to interface
8. **Add Chat Hook**: `const mistralChat = useAIChat({ agentType: "mistral" })`
9. **Update Layout**: Add 4th panel with `<MultiAgentChatInterface agentType="mistral" />`
10. **Update DB Defaults**: `{ claude: [], groq: [], gemini: [], mistral: [] }`

Done! Your new agent is fully integrated.
