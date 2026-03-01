# Qwani Connect

A community platform for [Qwani](https://www.qwani.co.ke) — Nairobi's youth-led creative community.

## Features

- **Event Discovery & RSVP** — Browse upcoming events, RSVP, see who's going (realtime)
- **The Wall** — Live feed of poems, letters, and stories submitted by the community
- **🔥 Suffering Streak** — Track your consecutive monthly hike attendance with a leaderboard
- **Submit Work** — Share poems, letters, or stories for reading sessions

## Tech Stack

- Next.js 16 (App Router)
- Supabase (Postgres + Realtime)
- Tailwind CSS
- Vercel

## Setup

```bash
npm install
cp .env.local.example .env.local
# Add your Supabase credentials
```

Run `supabase-schema.sql` in your Supabase SQL Editor, then:

```bash
npm run dev
```

## License

MIT
