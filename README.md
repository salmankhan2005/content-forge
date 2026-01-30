# ContentForge 🔨

A professional, gamified AI content creation studio built with Next.js 14.

![ContentForge](https://img.shields.io/badge/Next.js-14-black) ![TypeScript](https://img.shields.io/badge/TypeScript-5-blue) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

- 🤖 **AI-Powered Content Generation** - Generate blog posts, social media, scripts, and more
- 🎮 **Gamification System** - Level up, earn XP, unlock achievements
- 🌙 **Dark/Light Mode** - Beautiful themes with smooth transitions
- 📱 **Fully Responsive** - Works on desktop and mobile
- 💾 **Persistent Storage** - Chat history and progress saved locally

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- n8n instance with Content Maker Agent workflow

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/contentforge.git

# Install dependencies
cd contentforge
npm install

# Set up environment
cp .env.example .env.local
# Edit .env.local with your n8n webhook URL

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## ⚙️ Environment Variables

| Variable | Description |
|----------|-------------|
| `N8N_WEBHOOK_URL` | Your n8n webhook URL |

## 🎯 n8n Workflow Setup

1. Import the workflow from `workflow_v2.json`
2. Configure your LLM (Gemini/Groq)
3. Set Agent "Source for Prompt" to "Define below"
4. Set Prompt to `{{ $json.chatInput }}`
5. Activate the workflow

## 📦 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **AI Backend**: n8n + Gemini/Groq

## 🏆 Gamification

| Level | Title | XP Required |
|-------|-------|-------------|
| 1 | Content Rookie | 0 |
| 2 | Content Creator | 50 |
| 3 | Content Crafter | 150 |
| 4 | Content Pro | 300 |
| 5 | Content Master | 500 |
| 6 | Content Legend | 800 |

## 📄 License

MIT License - feel free to use for personal or commercial projects.
