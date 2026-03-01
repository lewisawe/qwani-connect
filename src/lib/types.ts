export type Event = {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: "hike" | "sketch-tour" | "poetry" | "karaoke" | "picnic" | "open-mic" | "trivia";
  rsvp_count: number;
};

export type Submission = {
  id: string;
  author_name: string;
  title: string;
  content: string;
  type: "poem" | "letter" | "story";
  event_id: string | null;
  created_at: string;
};

export type RSVP = {
  id: string;
  event_id: string;
  name: string;
  email: string;
  created_at: string;
};
