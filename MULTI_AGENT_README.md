# Multi-Agent UI Generator

This project has been enhanced to support multiple AI agents working simultaneously on component generation.

## Overview

The application now features a **4-panel layout**:

1. **Left Panel**: Claude (Anthropic) chat interface
2. **Middle-Left Panel**: GPT-4o (OpenAI) chat interface
3. **Middle-Right Panel**: Gemini (Google) chat interface
4. **Right Panel**: Preview/Code view (shared across all agents)

All three AI agents share the same **virtual file system**, meaning changes made by one agent are immediately visible to the others and in the preview.

## Features

### Multi-Agent Chat
- Each agent has its own independent chat interface
- Send different prompts to different agents simultaneously
- All agents can modify the same files (last write wins)
- Conversation history is saved per-agent in the database

### Supported AI Providers

| Provider | Model | API Key Required |
|----------|-------|------------------|
| **Claude** | claude-haiku-4-5 | `ANTHROPIC_API_KEY` |
| **OpenAI** | gpt-4o | `OPENAI_API_KEY` |
| **Gemini** | gemini-2.0-flash-exp | `GOOGLE_GENERATIVE_AI_API_KEY` |

### Mock Mode
If no API keys are provided, all agents fall back to a **mock provider** that generates static demo components. This is useful for:
- Testing the UI without API costs
- Demoing the multi-agent interface
- Development without API access

## Setup

### 1. Install Dependencies

```bash
npm install
```

The following packages have been added:
- `@ai-sdk/openai` - OpenAI integration
- `@ai-sdk/google` - Google Gemini integration

### 2. Configure API Keys

Copy the example environment file:

```bash
cp .env.example .env
```

Then add your API keys to `.env`:

```env
# Anthropic Claude API Key
ANTHROPIC_API_KEY="sk-ant-..."

# OpenAI API Key (for GPT-4o)
OPENAI_API_KEY="sk-..."

# Google Generative AI API Key (for Gemini)
GOOGLE_GENERATIVE_AI_API_KEY="..."
```

**Note**: You can use any combination of API keys. Agents without valid keys will use the mock provider.

### 3. Run Database Migrations

```bash
npx prisma generate
npx prisma migrate dev
```

### 4. Start Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` to see the multi-agent interface.

## How It Works

### Architecture

```
┌─────────────┬─────────────┬─────────────┬──────────────┐
│   Claude    │   OpenAI    │   Gemini    │ Preview/Code │
│   Chat      │   Chat      │   Chat      │              │
│             │             │             │              │
│  ┌───────┐  │  ┌───────┐  │  ┌───────┐  │  ┌────────┐  │
│  │ Input │  │  │ Input │  │  │ Input │  │  │Preview │  │
│  └───────┘  │  └───────┘  │  └───────┘  │  │   or   │  │
│             │             │             │  │  Code  │  │
└─────────────┴─────────────┴─────────────┤  └────────┘  │
                                          │              │
              Shared Virtual File System   │              │
              ────────────────────────────►│              │
                                          └──────────────┘
```

### Key Components

#### 1. Multi-Agent Provider ([multi-agent-provider.ts](src/lib/multi-agent-provider.ts))
- Manages language model selection per agent type
- Handles API key validation
- Falls back to mock provider when needed

#### 2. Multi-Agent Chat Context ([multi-agent-chat-context.tsx](src/lib/contexts/multi-agent-chat-context.tsx))
- Maintains 3 independent chat states (one per agent)
- Each agent has its own message history
- All agents share the same file system context

#### 3. Chat API Route ([api/chat/route.ts](src/app/api/chat/route.ts))
- Accepts `agentType` parameter to route to correct model
- Saves messages per-agent in database
- Handles backward compatibility with old single-agent format

#### 4. Multi-Agent Main Content ([multi-agent-main-content.tsx](src/app/multi-agent-main-content.tsx))
- 4-panel resizable layout
- Renders 3 independent chat interfaces
- Single shared preview/code panel

### Database Schema

Messages are stored as JSON in the following format:

```json
{
  "claude": [
    { "role": "user", "content": "Create a button" },
    { "role": "assistant", "content": "I'll create that..." }
  ],
  "openai": [
    { "role": "user", "content": "Add a form" },
    { "role": "assistant", "content": "Creating form..." }
  ],
  "gemini": [
    { "role": "user", "content": "Style the page" },
    { "role": "assistant", "content": "Adding styles..." }
  ]
}
```

This allows each agent to maintain its own conversation history while sharing the same project.

## Usage Examples

### Scenario 1: Parallel Component Development
- **Claude**: "Create a login form with email and password fields"
- **OpenAI**: "Create a navigation bar with logo and menu items"
- **Gemini**: "Create a footer with social media links"

All three components will be created simultaneously in the shared file system.

### Scenario 2: Iterative Refinement
- **Claude**: "Create a basic counter component"
- **OpenAI**: "Add styling to the counter to make it look modern"
- **Gemini**: "Add increment/decrement animations to the counter"

Each agent builds upon what the others have created.

### Scenario 3: A/B Testing Approaches
Ask the same question to all three agents and compare their implementations:
- All agents: "Create a responsive card component with image, title, and description"

Compare the different approaches and pick the best one.

## File Structure

```
src/
├── app/
│   ├── api/chat/route.ts              # Updated with multi-agent support
│   ├── multi-agent-main-content.tsx   # New 4-panel layout
│   ├── [projectId]/page.tsx           # Updated to use multi-agent layout
│   └── page.tsx                       # Updated to use multi-agent layout
├── components/
│   └── chat/
│       └── MultiAgentChatInterface.tsx # New per-agent chat component
├── lib/
│   ├── contexts/
│   │   └── multi-agent-chat-context.tsx # New multi-agent chat state
│   └── multi-agent-provider.ts         # New provider system
└── ...
```

## Troubleshooting

### "No API key found" messages
This is normal if you haven't set up API keys. The app will use mock providers.

### Agents are not responding
1. Check that API keys are correctly set in `.env`
2. Verify API keys have sufficient credits
3. Check browser console and server logs for errors

### Changes from one agent aren't visible
The file system is shared, so all changes should be immediately visible. If not:
1. Check the Code view to verify files were created
2. Refresh the preview panel
3. Check for JavaScript errors in the preview iframe

## Development Notes

### Adding More Agents
To add additional AI providers:

1. Install the provider SDK: `npm install @ai-sdk/provider-name`
2. Add to [multi-agent-provider.ts](src/lib/multi-agent-provider.ts):
   ```typescript
   case "newprovider":
     return providerName(model);
   ```
3. Update `AgentType` union type
4. Add to chat context in [multi-agent-chat-context.tsx](src/lib/contexts/multi-agent-chat-context.tsx)
5. Add panel to layout in [multi-agent-main-content.tsx](src/app/multi-agent-main-content.tsx)

### Customizing Models
Edit the `DEFAULT_MODELS` object in [multi-agent-provider.ts](src/lib/multi-agent-provider.ts):

```typescript
const DEFAULT_MODELS: Record<AgentType, string> = {
  claude: "claude-haiku-4-5",    // or claude-opus-4-5
  openai: "gpt-4o",               // or gpt-4-turbo
  gemini: "gemini-2.0-flash-exp", // or gemini-pro
};
```

## Credits

Original UIGen project enhanced with multi-agent capabilities.

Built with:
- Next.js 15
- AI SDK by Vercel
- Anthropic Claude API
- OpenAI API
- Google Gemini API
