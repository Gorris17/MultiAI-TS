# UIGen - Multi-Agent AI Component Generator

AI-powered React component generator with **3 concurrent AI agents** and live preview.

## 🎉 What's New - Multi-Agent Mode!

UIGen now features **3 AI agents working simultaneously**:

- **Claude** (Anthropic) - High-quality code generation
- **Groq** ⚡ - Ultra-fast, completely FREE (14,400 requests/day)
- **Gemini** (Google) - Smart & FREE (1M tokens/day)

All agents share the same virtual file system, allowing you to:
- Compare different AI approaches to the same problem
- Have agents collaborate on different parts of your UI
- Get 3x faster development with parallel generation

**Best part:** Groq and Gemini are **100% FREE** with no credit card required!

## Prerequisites

- Node.js 18+
- npm

## Setup

### 1. Get Free API Keys (Optional but Recommended)

**Free Options (No Credit Card):**

- **Groq** (Fastest & Free): [console.groq.com](https://console.groq.com/)
- **Gemini** (Smart & Free): [aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

**Limited Free Credits:**

- **Claude** ($5 credit): [console.anthropic.com](https://console.anthropic.com/)

See [FREE_AI_PROVIDERS.md](FREE_AI_PROVIDERS.md) for detailed setup instructions.

### 2. Configure Environment

Edit `.env` and add your API keys:

```env
# FREE - No credit card needed! ✅
GROQ_API_KEY="gsk_..."                        # Get at console.groq.com
GOOGLE_GENERATIVE_AI_API_KEY="AI..."         # Get at aistudio.google.com

# OPTIONAL - Free credits available
ANTHROPIC_API_KEY="sk-ant-..."               # Get at console.anthropic.com
```

**Note:** The project will run without API keys using mock providers (static demo components).

### 3. Install Dependencies

```bash
npm run setup
```

This command will:

- Install all dependencies (including Groq, Gemini, and Claude SDKs)
- Generate Prisma client
- Run database migrations

## Running the Application

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Usage

### Multi-Agent Workflow

1. **Sign up** or continue as anonymous user
2. **Choose your strategy:**
   - **Parallel Development**: Ask different agents to build different components
   - **Comparison Mode**: Ask all 3 agents the same question and compare results
   - **Collaborative**: Have one agent build, another refine, another add features
3. **View results** in the shared preview panel (right side)
4. **Switch to Code view** to see all generated files
5. **Continue iterating** - all agents can modify the same files

### Example Multi-Agent Prompts

**Parallel Development:**
- Claude: "Create a login form with email and password"
- Groq: "Create a navigation bar with logo and menu"
- Gemini: "Create a footer with social links"

**Comparison Mode:**
- All agents: "Create a responsive pricing card component"
- Compare the 3 different implementations

**Collaborative:**
- Claude: "Create a basic dashboard layout"
- Groq: "Add interactive charts to the dashboard"
- Gemini: "Style the dashboard with modern design"

## Features

### Multi-Agent Capabilities
- **3 concurrent AI chats** (Claude, Groq, Gemini)
- **Shared virtual file system** - all agents see each other's changes
- **Independent conversations** - each agent maintains its own chat history
- **Real-time collaboration** - watch agents build together
- **Free options available** - Groq & Gemini are 100% free

### Core Features
- AI-powered component generation
- Live preview with hot reload
- Virtual file system (no files written to disk)
- Monaco code editor with syntax highlighting
- Component persistence for registered users
- Resizable panels for custom layout

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **UI**: React 19, TypeScript, Tailwind CSS v4
- **Database**: Prisma with SQLite
- **AI Providers**:
  - Anthropic Claude (claude-haiku-4-5)
  - Groq (llama-3.3-70b-versatile) ⚡
  - Google Gemini (gemini-2.0-flash-exp)
- **AI SDK**: Vercel AI SDK with multi-provider support

## Documentation

- [MULTI_AGENT_README.md](MULTI_AGENT_README.md) - Complete multi-agent documentation
- [FREE_AI_PROVIDERS.md](FREE_AI_PROVIDERS.md) - How to get free API keys

## Tips for Free Usage

1. **Start with Groq** - Fastest & most generous free tier
2. **Use Gemini for heavy work** - 1M tokens/day is massive
3. **Save Claude for quality** - Best results but limited free credit
4. **Mix and match** - Use any combination of API keys you have
