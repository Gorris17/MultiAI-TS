# Free AI Providers Guide

This guide shows you how to get started with **completely free AI providers** for the Multi-Agent UI Generator.

## 🎉 Best Free Options (No Credit Card Required!)

### 1. **Groq - FASTEST & FREE** ⚡ (RECOMMENDED)

**Why Choose Groq:**
- ⚡ **Super fast** - Up to 10x faster than competitors
- 🎁 **Completely free** - No credit card needed
- 📊 **Generous limits** - 14,400 requests/day, 7,200/min
- 🤖 **Models**: Llama 3.3 70B (excellent quality)

**How to Get API Key:**
1. Visit [console.groq.com](https://console.groq.com/)
2. Sign up with email (no credit card needed)
3. Click "API Keys" in sidebar
4. Click "Create API Key"
5. Copy the key and add to your `.env` file:
   ```
   GROQ_API_KEY="gsk_..."
   ```

**Limits:**
- ✅ 14,400 requests per day
- ✅ 7,200 requests per minute
- ✅ Perfect for development and production use

---

### 2. **Google Gemini - GENEROUS FREE TIER** ✅

**Why Choose Gemini:**
- 🎁 **Completely free** - No credit card needed
- 📊 **Very generous** - 1 million tokens per day
- 🧠 **Smart** - Excellent code generation
- 🤖 **Models**: Gemini 2.0 Flash (fast & capable)

**How to Get API Key:**
1. Visit [Google AI Studio](https://aistudio.google.com/app/apikey)
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the key and add to your `.env` file:
   ```
   GOOGLE_GENERATIVE_AI_API_KEY="AI..."
   ```

**Limits:**
- ✅ 15 requests per minute
- ✅ 1,000,000 tokens per day
- ✅ Great for personal projects

---

## 💳 Limited Free Credits

### 3. **Anthropic Claude - $5 Free Credits**

**What You Get:**
- 💰 $5 in free credits on signup
- 🤖 Access to Claude models (excellent quality)
- ⏰ Credits last until used or expire

**How to Get:**
1. Visit [console.anthropic.com](https://console.anthropic.com/)
2. Sign up and verify email
3. Get $5 in free credits
4. Create API key in Settings > API Keys
5. Add to `.env`:
   ```
   ANTHROPIC_API_KEY="sk-ant-..."
   ```

**Usage:**
- Claude Haiku: ~5M tokens with $5 credit
- Good for testing and small projects

---

## 🚫 Not Free Options

### OpenAI (NOT INCLUDED)
- ❌ **No free tier** - Requires credit card
- 💰 **Minimum deposit**: $5
- 💸 **Pricing**: ~$2.50 per 1M tokens (GPT-4o)

**We replaced OpenAI with Groq in the default layout because Groq is completely free!**

---

## 🎯 Recommended Setup for Free Usage

### **Best Combination (100% Free):**

1. **Groq** (Left Panel) - Fast, free, unlimited for most use cases
2. **Gemini** (Right Panel) - Smart, free, 1M tokens/day
3. **Claude** (Middle Panel) - High quality, $5 free credit

### **Steps to Set Up:**

1. Get your API keys (5-10 minutes total):
   - [Groq Console](https://console.groq.com/) - 2 minutes
   - [Google AI Studio](https://aistudio.google.com/app/apikey) - 2 minutes
   - [Anthropic Console](https://console.anthropic.com/) (optional) - 3 minutes

2. Add to `.env` file:
   ```bash
   GROQ_API_KEY="gsk_..."
   GOOGLE_GENERATIVE_AI_API_KEY="AI..."
   ANTHROPIC_API_KEY="sk-ant-..."  # optional
   ```

3. Restart the dev server:
   ```bash
   npm run dev
   ```

4. Visit `http://localhost:3000` and start chatting!

---

## 📊 Comparison Table

| Provider | Free Tier | Speed | Quality | Credit Card | Best For |
|----------|-----------|-------|---------|-------------|----------|
| **Groq** | ✅ 14,400/day | ⚡⚡⚡ | ⭐⭐⭐⭐ | ❌ No | Speed + Volume |
| **Gemini** | ✅ 1M tokens/day | ⚡⚡ | ⭐⭐⭐⭐ | ❌ No | High volume |
| **Claude** | 💰 $5 credit | ⚡⚡ | ⭐⭐⭐⭐⭐ | ✅ Yes | Quality |
| **OpenAI** | ❌ None | ⚡⚡ | ⭐⭐⭐⭐⭐ | ✅ Yes | - |

---

## 🔧 Troubleshooting

### "No API key found" message
- This is normal if you haven't set up keys yet
- The app will use mock providers (static demo components)
- Add API keys to `.env` to enable real AI generation

### Rate limits exceeded
- **Groq**: Switch to Gemini panel or wait for rate limit reset
- **Gemini**: 15 req/min limit, wait 60 seconds between bursts
- **Claude**: Monitor your $5 credit usage in Anthropic console

### API key not working
1. Check the key is correctly copied (no extra spaces)
2. Restart the dev server (`npm run dev`)
3. Check the console for specific error messages
4. Verify the key is valid in the provider's console

---

## 💡 Tips for Maximizing Free Usage

1. **Start with Groq** - It's the fastest and most generous
2. **Use Gemini for heavy workloads** - 1M tokens/day is huge
3. **Save Claude for quality checks** - Best quality but limited credit
4. **Test prompts with mock provider first** - No API calls needed
5. **Share file system** - All agents see each other's changes

---

## 🎓 Examples

### Get a Groq API Key (Step-by-Step)

1. Go to [console.groq.com](https://console.groq.com/)
2. Click "Sign Up" (top right)
3. Enter email and create password
4. Verify your email
5. Once logged in, click "API Keys" in left sidebar
6. Click "Create API Key" button
7. Name it "UIGen Dev" (or whatever you like)
8. Click "Create"
9. **Copy the key immediately** (starts with `gsk_`)
10. Paste into your `.env` file:
    ```
    GROQ_API_KEY="gsk_xxxxxxxxxxxxx"
    ```
11. Save the file and restart your dev server

That's it! You now have ultra-fast, free AI generation! 🎉

---

## 🤝 Support

If you have questions about getting API keys or setting up free providers:

1. Check the provider's documentation
2. Each provider has a Discord/support channel
3. Most issues are solved by restarting the dev server

**Enjoy free AI-powered component generation!** 🚀
