# ARB.SCAN Pro - Sports Arbitrage SaaS Platform

Premium sports arbitrage scanner that detects opportunities across Pinnacle & Sprintwin, calculates optimal stakes, and surfaces profitable bets in real-time.

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         FRONTEND                                 │
│                     (Next.js 14 on Vercel)                      │
│  ┌─────────┐  ┌──────────┐  ┌───────────┐  ┌────────────────┐   │
│  │ Landing │  │  Auth    │  │ Dashboard │  │   Calculator   │   │
│  └─────────┘  └──────────┘  └──────────┘  └────────────────┘   │
│                            │                                    │
│                     ┌──────┴──────┐                             │
│                     │ Supabase     │                             │
│                     │ (Auth+DB)    │                             │
│                     └─────────────┘                             │
└─────────────────────────────────────────────────────────────────┘
                              ▲
                              │ Real-time (Supabase Realtime)
┌─────────────────────────────────────────────────────────────────┐
│                      SCRAPER DAEMON                             │
│                   (Python on Hetzner VPS)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌───────────────┐  │
│  │ Pinnacle │  │Sprintwin│  │Calculator│  │    Webhook     │  │
│  │  Scraper │  │ Scraper │  │ (Arb Detect)│ →│  POST /api    │  │
│  └──────────┘  └──────────┘  └──────────┘  └───────────────┘  │
│                      90-second cycle                            │
└─────────────────────────────────────────────────────────────────┘
```

## Features

- **Real-time Arbitrage Detection** - Scrapes Pinnacle & Sprintwin every 90 seconds
- **Smart Stake Calculator** - Input bankroll, get exact stakes for both bookmakers
- **Mobile-First Design** - Optimized for iPhone (375px), works on tablet & desktop
- **Free Tier** - 3 opportunities/day with 5-minute delay
- **Pro Tier** - Unlimited opportunities, real-time access, ROI filter
- **Live Updates** - Supabase Realtime pushes new opportunities instantly

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS, Framer Motion |
| Database | Supabase (PostgreSQL + Auth + Realtime) |
| Scraper | Python 3.11, BeautifulSoup, APScheduler |
| Deploy | Vercel (frontend), Hetzner VPS (scraper) |

## Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/arb-scan-pro.git
cd arb-scan-pro
npm install
```

### 2. Supabase Setup (via Composio MCP)

```bash
# Link Supabase account
composio link supabase

# Create tables via Composio MCP
# (Run supabase migration scripts)
```

### 3. Environment Variables

```bash
cp .env.example .env.local
```

Fill in:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SCRAPER_WEBHOOK_URL=https://your-domain.com/api/scraper-webhook
```

### 4. Run Locally

```bash
npm run dev
```

Open http://localhost:3000

### 5. Scraper Setup (Hetzner VPS)

```bash
cd scraper
docker-compose up -d
```

## File Structure

```
arb-scan-pro/
├── app/                    # Next.js App Router pages
│   ├── page.tsx           # Landing page
│   ├── auth/              # Login & signup
│   ├── dashboard/         # Main app pages
│   └── api/               # API routes
├── components/            # React components
│   ├── mobile/           # Mobile-specific (BottomNav, BottomSheet)
│   ├── opportunities/    # Opportunity cards & indicators
│   ├── calculator/       # Stake calculator
│   └── landing/          # Landing page sections
├── lib/                   # Utilities
│   ├── supabase/         # Supabase client/server
│   ├── types/            # TypeScript interfaces
│   └── utils/            # Arb calculator, formatters
└── scraper/              # Python scraper daemon
    ├── main.py           # APScheduler 90s job
    ├── pinnacle.py       # Pinnacle odds parser
    ├── sprintwin.py      # Sprintwin odds parser
    ├── calculator.py     # Arb detection algorithm
    └── webhook.py        # POST to Next.js API
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/scraper-webhook` | Receives arb opportunities from scraper |

## Dashboard Pages

- `/dashboard` - Overview with live opportunities count
- `/dashboard/opportunities` - Live arb list with filters
- `/dashboard/calculator` - Stake calculator (bankroll → stakes)
- `/dashboard/alerts` - Telegram (v2) / Email preferences
- `/dashboard/profile` - Account & tier info

## Deployment

### Frontend (Vercel)

```bash
npm run build
vercel deploy
```

### Scraper (Hetzner VPS)

```bash
ssh root@your-server
cd /opt/arb-scan-pro/scraper
docker-compose up -d
```

## V2 Roadmap

- [ ] Telegram alerts with bot
- [ ] Stripe payments for Pro tier
- [ ] More bookmakers (Bet365, Betfair)
- [ ] Email digest summaries
- [ ] Browser extension

## License

MIT