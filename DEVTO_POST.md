# Qwani Connect — Building a Community Hub for Nairobi's Young Creatives

## The Community

[Qwani](https://www.qwani.co.ke) is a youth-led creative community based in Nairobi, Kenya. What started as a platform for young writers to get published has grown into something much bigger — a home for artists, musicians, film-makers, illustrators, poets, and anyone who creates.

Every month, Qwani hosts events that bring people together: hikes through Ngong Hills ("positive suffering," as they call it), sketch tours along Kenyatta Avenue where you learn the history of buildings while drawing them, poetry and letter reading sessions at the American Corner on Moi Avenue, trivia nights, open mics, karaoke, picnics at the Arboretum, and cycling tours through Karura Forest.

I'm part of this community, and I noticed a gap.

## The Problem

Qwani's events are scattered across Instagram stories, WhatsApp groups, and word of mouth. There's no centralized place to:

- **Discover upcoming events** and RSVP
- **Submit written work** (poems, letters, stories) for reading sessions — currently done via email
- **Stay connected** between events
- **See who's going** to an event before you commit

The community's energy is incredible in person, but it dissipates between meetups. I wanted to build something that keeps that energy alive.

## The Solution: Qwani Connect

A community platform that serves three core needs:

### 1. Event Discovery & RSVP
Every Qwani event in one place — hikes, sketch tours, poetry sessions, trivia nights, open mics, karaoke, and more. Each event card shows the date, location, description, and a real-time view of **who's going** (avatar initials of people who've RSVP'd). This creates social proof and FOMO — if you see your friends are going, you're more likely to show up.

### 2. The Wall — A Live Poetry & Writing Feed
This is the feature I'm most proud of. After submitting a poem, letter, or story, it appears on a public masonry-layout feed called "The Wall." Community members can browse, filter by type, and heart pieces they love.

The Wall uses **Supabase Realtime** — when someone submits a new piece, it appears instantly for everyone viewing the page. No refresh needed. This turns the app from a static form into a living, breathing community space.

### 3. 🔥 The Suffering Streak
Qwani's monthly hikes are legendary. The community jokes about "positive suffering" — bonding through shared physical pain. I leaned into this humor with a gamification feature: the **Suffering Streak**.

Log your monthly hike, and the app tracks your consecutive attendance. Miss a month? Your streak resets. There's a leaderboard showing who has the longest streak, complete with fire emojis that scale with your commitment (🔥 for 1-2 months, 🔥🔥 for 3-5, 🔥🔥🔥 for 6+).

This feature works because it's deeply specific to Qwani's culture. It's not generic gamification — it's an inside joke turned into a feature.

## Tech Stack

| Layer | Choice | Why |
|-------|--------|-----|
| Framework | **Next.js 16** (App Router) | Server components for fast initial load, API routes for backend |
| Database | **Supabase** (Postgres) | Realtime subscriptions, Row Level Security, instant setup |
| Styling | **Tailwind CSS** | Rapid iteration, matches Qwani's design system |
| Font | **Montserrat** | Qwani's actual brand font |
| Icons | **Lucide React** | Clean, consistent iconography |
| Deployment | **Vercel** | Zero-config Next.js hosting |

### Design Decisions

I pulled the design language directly from [qwani.co.ke](https://www.qwani.co.ke):

- **Color**: `hsl(172, 32%, 37%)` — Qwani's teal/green primary
- **Layout**: Full-screen hero with dark gradient overlay, alternating image+text sections, dark footer
- **Photography**: Actual Qwani event photos (with permission) — hikes, sketch tours, poetry sessions, community gatherings
- **Typography**: Montserrat, matching their site exactly
- **Tone**: Casual, warm, and a little cheeky — just like the community itself

### Database Schema

```sql
-- Three core tables with RLS policies
events    → id, title, description, date, location, category, rsvp_count
rsvps     → id, event_id, name, email (unique per event+email)
submissions → id, author_name, title, content, type (poem|letter|story)
streaks   → id, email, name, hike_count, current_streak, last_hike_month
```

A trigger automatically increments `rsvp_count` on the events table when a new RSVP is inserted. The streak logic calculates month-over-month continuity server-side to prevent gaming.

### Realtime Features

Two features use Supabase Realtime subscriptions:

1. **The Wall** subscribes to `INSERT` events on the `submissions` table — new poems appear instantly
2. **Who's Going** subscribes to `INSERT` events on `rsvps` filtered by `event_id` — new RSVPs show up live on event cards

## What I Learned

**Build for the culture, not the feature list.** The Suffering Streak is technically simple — it's just a counter with date logic. But it resonates because it speaks the community's language. "Touch grass" counters and "positive suffering" leaderboards mean nothing to outsiders, but everything to Qwani members.

**Realtime changes everything.** The moment a submitted poem appears on The Wall without a page refresh, the app stops feeling like a tool and starts feeling like a place. That's the difference between utility and community.

**Borrow the brand.** Using Qwani's actual colors, fonts, photos, and tone made this feel like a natural extension of their existing presence — not a random side project.

## What's Next

- **Push notifications** for upcoming events (PWA)
- **Author profiles** with submission history
- **Event photo galleries** — upload and share memories from each event
- **Writing prompts** — weekly creative challenges to spark submissions between events
- **Qwani Mombasa, Eldoret, and Kisumu** — the community has chapters in multiple cities

## Try It

- 🌐 **Live**: [deployed-url]
- 💻 **Source**: [github-url]

---

*Built for the [Weekend Dev Challenge](https://dev.to) — "Build for Your Community"*

*Built with ❤️ for [Qwani](https://www.qwani.co.ke) — where Nairobi's creatives connect.*
