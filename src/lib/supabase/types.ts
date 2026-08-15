export type Profile = {
  id: string;
  email: string;
  full_name: string | null;
  avatar_url: string | null;
  has_access: boolean;
  whop_membership_id: string | null;
  discord_username: string | null;
  is_admin: boolean;
  created_at: string;
};

export type ModuleRow = {
  id: string;
  slug: string;
  title: string;
  summary: string | null;
  order_index: number;
  is_free: boolean;
};

export type LessonResource = {
  label: string;
  url: string;
};

export type LessonRow = {
  id: string;
  module_id: string;
  slug: string;
  title: string;
  description: string | null;
  video_url: string | null;
  duration_seconds: number | null;
  order_index: number;
  resources: LessonResource[] | null;
};

export type ProgressRow = {
  id: string;
  user_id: string;
  lesson_id: string;
  completed: boolean;
  watched_seconds: number;
  updated_at: string;
};

export type PendingGrant = {
  id: string;
  email: string;
  whop_membership_id: string | null;
  payload: unknown;
  created_at: string;
};

export type WinRow = {
  id: string;
  user_id: string;
  amount_cents: number;
  client_name: string | null;
  deal_type: "retainer" | "rev_split" | "one_time" | null;
  proof_url: string | null;
  status: "pending" | "approved" | "rejected";
  created_at: string;
};

export type LeaderboardRow = {
  user_id: string;
  display_name: string;
  avatar_url: string | null;
  total_cents: number;
  deal_count: number;
};
