# Project Delphy

**A 10-analyst AI ensemble for portfolio analysis, built on the Delphi Method.**

I'm a 24-year-old MSBA student at USC Marshall. This is what happened when I got curious about whether a 1950s RAND Corporation forecasting technique could be applied to modern LLM orchestration.

The short version: it works. The longer version is below.

---

## What It Is

Most AI finance tools do the same thing: pass your portfolio to a language model, get one answer back. One model, one perspective, no mechanism to challenge its own reasoning.

Real investment decisions don't work that way. They come from structured debate — analysts with genuinely different philosophies pushing back on each other until something coherent emerges.

**Project Delphy** applies the [Delphi Method](https://en.wikipedia.org/wiki/Delphi_method) to this problem:

- **Round 1** — 10 AI analyst personas (Goldman Sachs, Bridgewater, Citadel, Renaissance, and 7 more) independently analyze your portfolio in parallel
- **Round 2** — Each analyst reads the other nine and revises their view
- **Round 3** — Final convergence on remaining disagreements
- **CIO Synthesis** — A meta-agent acts as Chief Investment Officer and synthesizes the full panel into a final Investment Committee Report

The ML framing: this is Stacked Generalization with Mixture of Experts. The business framing: this is how an investment committee actually works.

---

## The Two Parts

This project has a technical half and a business half. Both are documented.

**Part I — Data Science** ([Project Notes](https://ensemble-finance-agent.pages.dev/notes))
The architecture, the Delphi Method analogy, the implementation, and what I learned. Written for a technical audience.

**Part II — Business Analysis** ([Case Study](https://ensemble-finance-agent.pages.dev/business))
After building it, I put on a different hat and spent two weeks trying to find a real path to market. Consumer SaaS, B2B, platform licensing — I explored everything seriously. This is what the analysis revealed.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19 + Vite |
| Backend | Node.js + Express (6 REST endpoints) |
| AI | Anthropic Claude Sonnet 4 |
| Live Data | Claude `web_search_20250305` tool (RAG) |
| Site | Astro 4 + Tailwind CSS |
| Deploy | Cloudflare Pages |

---

## Running It Locally

### Prerequisites
- Node.js 18+
- An Anthropic API key ([get one here](https://console.anthropic.com))

### Setup

```bash
# Clone the repo
git clone https://github.com/HosungKim48/ensemble-finance-agent.git
cd ensemble-finance-agent

# Install dependencies
npm install

# Add your API key
echo "ANTHROPIC_API_KEY=your_key_here" > .env

# Start the dev server
npm run dev
```

### Running an Analysis

Upload a portfolio file (Vanguard QFX, BofA TXT, PDF, or Excel), hit **Run Analysis**, and wait about 90 seconds for all 3 rounds to complete.

A full Delphy run makes 33 API calls and costs roughly **$0.10–0.30** depending on portfolio size.

### Daily Market Report

A standalone script that generates an 8-section market briefing using live web search:

```bash
python daily_report.py
```

Costs ~$0.05–0.10 per run. Schedule with cron for a daily briefing.

---

## Project Structure

```
/
├── src/                  # Astro site source
│   ├── components/       # UI components
│   ├── pages/            # index, notes, business
│   └── styles/           # Global CSS
├── public/               # Static assets, _headers
├── daily_report.py       # Standalone daily briefing script
└── README.md
```

---

## Cost Per Run

| Action | API Calls | Approx. Cost |
|---|---|---|
| Full Delphy run | 33 | ~$0.10–0.30 |
| Daily market report | ~8 | ~$0.05–0.10 |

---

## What I Learned

Building this taught me more about AI system design than any single course. Getting one agent to give a good answer is easy. Getting 10 agents to give *diverse* answers, then synthesizing those into something coherent, requires careful prompt engineering at every layer.

The business analysis taught me something different: a market gap is not the same as an opportunity. The regulatory cost floor for personalized AI investment advice is prohibitive without institutional backing. Good judgment includes knowing when the data has given you a clear answer.

Both lessons feel worth sharing.

---

## About Me

Hosung Kim — MSBA student at USC Marshall School of Business, focused on AI systems and Data Science.

- GitHub: [@HosungKim48](https://github.com/HosungKim48)
- Site: [ensemble-finance-agent.pages.dev](https://ensemble-finance-agent.pages.dev)

---

*Built as part of my MSBA portfolio. Open source — use it, fork it, adapt it.*
