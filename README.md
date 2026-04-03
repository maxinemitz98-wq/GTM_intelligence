# Legora GTM Intelligence Briefer

A web application that generates structured account briefings for law firms, designed for B2B SaaS sales teams selling legal AI software. Enter a law firm name, and the app uses Claude with web search to research the firm and produce a one-page sales intelligence brief.

## Features

- AI-powered research using Claude with real-time web search
- Structured output covering firm snapshot, target contacts, AI signals, recent activity, outreach strategy, and competitive flags
- Clean, professional UI with collapsible sections
- Copy as Markdown for easy sharing
- AI readiness rating with color-coded indicators

## Tech Stack

- **Frontend:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express
- **AI:** Anthropic Claude API (claude-sonnet-4-20250514) with web search

## Setup

### 1. Clone and install

```bash
git clone <repo-url>
cd GTM_intelligence
npm install
```

### 2. Configure API key

```bash
cp .env.example .env
```

Edit `.env` and set your Anthropic API key:

```
ANTHROPIC_API_KEY=sk-ant-...
```

### 3. Run

```bash
npm run dev
```

This starts both the backend (port 3001) and frontend (port 5173). Open http://localhost:5173 in your browser.

## Usage

1. Enter a law firm name (e.g. "Linklaters", "Cleary Gottlieb", "Bird & Bird")
2. Click **Generate Brief** and wait 30-60 seconds while Claude researches the firm
3. Review the structured brief across 6 sections
4. Use **Copy as Markdown** to export the brief
5. Click **New Brief** to research another firm

## Project Structure

```
├── client/          # React frontend (Vite)
│   └── src/
│       ├── components/   # UI components
│       └── utils/        # Markdown export
├── server/          # Express backend
│   ├── routes/      # API routes
│   └── services/    # Anthropic API integration
├── .env.example     # API key placeholder
└── package.json     # Root orchestration
```
