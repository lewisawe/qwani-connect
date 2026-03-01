-- Run this in your Supabase SQL Editor

create table events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  date timestamptz not null,
  location text not null,
  category text not null,
  rsvp_count int default 0,
  created_at timestamptz default now()
);

create table rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid references events(id) on delete cascade,
  name text not null,
  email text not null,
  created_at timestamptz default now(),
  unique(event_id, email)
);

create table submissions (
  id uuid primary key default gen_random_uuid(),
  author_name text not null,
  title text not null,
  content text not null,
  type text not null check (type in ('poem', 'letter', 'story')),
  event_id uuid references events(id) on delete set null,
  created_at timestamptz default now()
);

-- Seed events
insert into events (title, description, date, location, category, rsvp_count) values
  ('Monthly Hike — Ngong Hills', 'Touch some grass, breathe fresh air, and bond through positive suffering. Last Saturday of the month tradition!', '2026-03-28T08:00:00+03:00', 'Ngong Hills Main Gate', 'hike', 23),
  ('Sketch Tour — Kenyatta Avenue', 'Walk, learn the history of iconic buildings, and sketch the city around you. Bring your sketchbook!', '2026-03-22T10:00:00+03:00', 'Kenyatta Avenue, Nairobi CBD', 'sketch-tour', 15),
  ('Poetry & Letter Reading Session', 'Submit your poem or unconventional letter, and we''ll read and openly critique them together. Improve your craft!', '2026-03-17T17:00:00+03:00', 'American Corner, 5th Floor Bazaar Building, Moi Avenue', 'poetry', 18),
  ('Trivia Night', 'Board games, Kahoot, and team quizzes. Think you know all 55 African capitals? Prove it.', '2026-04-10T18:00:00+03:00', 'TBA', 'trivia', 12),
  ('Open Mic Night', 'Poets, musicians, spoken-word artists — this is your stage. Come perform or come cheer.', '2026-04-18T17:00:00+03:00', 'TBA', 'open-mic', 20),
  ('Karaoke & Crafts Saturday', 'Sing Sauti Sol with your friends, learn bead-making, painting, or crochet. Something for everyone.', '2026-05-09T14:00:00+03:00', 'TBA', 'karaoke', 16),
  ('Book Discussion', 'A panel of authors discuss their work, followed by audience Q&A and an autograph session.', '2026-04-21T17:00:00+03:00', 'American Corner, 5th Floor Bazaar Building, Moi Avenue', 'poetry', 14),
  ('Cycling Tour — Karura Forest', 'Increase the mass of your thighs while enjoying nature. Helmets required!', '2026-05-16T07:00:00+03:00', 'Karura Forest Main Gate', 'hike', 10),
  ('Picnic at Arboretum', 'Quality time is your love language? Join us for a chill Saturday at the Arboretum.', '2026-05-23T11:00:00+03:00', 'Nairobi Arboretum', 'picnic', 19);

-- Enable RLS
alter table events enable row level security;
alter table rsvps enable row level security;
alter table submissions enable row level security;

-- Public read for events
create policy "Events are public" on events for select using (true);

-- Anyone can insert RSVPs and submissions
create policy "Anyone can RSVP" on rsvps for insert with check (true);
create policy "RSVPs are public" on rsvps for select using (true);
create policy "Anyone can submit" on submissions for insert with check (true);
create policy "Submissions are public" on submissions for select using (true);

-- Function to auto-increment rsvp_count
create or replace function increment_rsvp_count()
returns trigger as $$
begin
  update events set rsvp_count = rsvp_count + 1 where id = NEW.event_id;
  return NEW;
end;
$$ language plpgsql;

create trigger on_rsvp_insert
  after insert on rsvps
  for each row execute function increment_rsvp_count();

-- Streaks: track hike attendance
create table streaks (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  name text not null,
  hike_count int default 0,
  current_streak int default 0,
  last_hike_month text,
  updated_at timestamptz default now(),
  unique(email)
);

alter table streaks enable row level security;
create policy "Streaks are public" on streaks for select using (true);
create policy "Anyone can upsert streaks" on streaks for insert with check (true);
create policy "Anyone can update streaks" on streaks for update using (true);
