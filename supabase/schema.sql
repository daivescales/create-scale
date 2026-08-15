create table lesson_progress (
  id uuid primary key default gen_random_uuid(),
  whop_user_id text not null,
  lesson_id text not null,
  completed boolean not null default false,
  watched_seconds int not null default 0,
  updated_at timestamptz not null default now(),
  unique (whop_user_id, lesson_id)
);
create index on lesson_progress (whop_user_id);
alter table lesson_progress enable row level security;
-- no client policies: the anon key must never be able to read or write this table
