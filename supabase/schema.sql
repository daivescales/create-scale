-- DAIVE schema. Run this in the Supabase SQL editor.

create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  email text unique not null,
  full_name text,
  avatar_url text,
  has_access boolean not null default false,
  whop_membership_id text,
  discord_username text,
  is_admin boolean not null default false,
  created_at timestamptz not null default now()
);

create table if not exists public.modules (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text,
  order_index int not null,
  is_free boolean not null default false
);

create table if not exists public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid references public.modules on delete cascade,
  slug text not null,
  title text not null,
  description text,
  video_url text,
  duration_seconds int default 0,
  order_index int not null,
  resources jsonb default '[]'::jsonb,
  unique (module_id, slug)
);

create table if not exists public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  lesson_id uuid references public.lessons on delete cascade,
  completed boolean not null default false,
  watched_seconds int not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, lesson_id)
);

create table if not exists public.pending_grants (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  whop_membership_id text,
  payload jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.webhook_events (
  id uuid primary key default gen_random_uuid(),
  event_type text,
  email text,
  payload jsonb,
  created_at timestamptz not null default now()
);

create table if not exists public.wins (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users on delete cascade,
  amount_cents bigint not null check (amount_cents > 0),
  client_name text,
  deal_type text check (deal_type in ('retainer', 'rev_split', 'one_time')),
  proof_url text,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

create index if not exists lessons_module_order_idx on public.lessons (module_id, order_index);
create index if not exists modules_order_idx on public.modules (order_index);
create index if not exists lesson_progress_user_idx on public.lesson_progress (user_id);
create index if not exists pending_grants_email_idx on public.pending_grants (lower(email));
create index if not exists wins_user_idx on public.wins (user_id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.email, ''),
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

create or replace function public.claim_pending_grants()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  grant_row public.pending_grants%rowtype;
begin
  select * into grant_row
  from public.pending_grants
  where lower(email) = lower(new.email)
  order by created_at desc
  limit 1;

  if found then
    new.has_access := true;
    new.whop_membership_id := coalesce(grant_row.whop_membership_id, new.whop_membership_id);
    delete from public.pending_grants where id = grant_row.id;
  end if;

  return new;
end;
$$;

drop trigger if exists on_profile_claim_grants on public.profiles;
create trigger on_profile_claim_grants
  before insert on public.profiles
  for each row execute function public.claim_pending_grants();

create or replace view public.leaderboard as
select
  w.user_id,
  coalesce(p.full_name, p.email) as display_name,
  p.avatar_url,
  sum(w.amount_cents)::bigint as total_cents,
  count(*)::int as deal_count
from public.wins w
join public.profiles p on p.id = w.user_id
where w.status = 'approved'
group by w.user_id, p.full_name, p.email, p.avatar_url
order by total_cents desc;

alter table public.profiles enable row level security;
alter table public.modules enable row level security;
alter table public.lessons enable row level security;
alter table public.lesson_progress enable row level security;
alter table public.pending_grants enable row level security;
alter table public.webhook_events enable row level security;
alter table public.wins enable row level security;

drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

drop policy if exists "modules_select" on public.modules;
create policy "modules_select" on public.modules
  for select using (
    is_free = true
    or exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.has_access = true
    )
  );

drop policy if exists "lessons_select" on public.lessons;
create policy "lessons_select" on public.lessons
  for select using (
    exists (
      select 1 from public.modules m
      where m.id = lessons.module_id
        and (
          m.is_free = true
          or exists (
            select 1 from public.profiles p
            where p.id = auth.uid() and p.has_access = true
          )
        )
    )
  );

drop policy if exists "progress_select_own" on public.lesson_progress;
create policy "progress_select_own" on public.lesson_progress
  for select using (auth.uid() = user_id);

drop policy if exists "progress_insert_own" on public.lesson_progress;
create policy "progress_insert_own" on public.lesson_progress
  for insert with check (auth.uid() = user_id);

drop policy if exists "progress_update_own" on public.lesson_progress;
create policy "progress_update_own" on public.lesson_progress
  for update using (auth.uid() = user_id);

drop policy if exists "wins_insert_own" on public.wins;
create policy "wins_insert_own" on public.wins
  for insert with check (auth.uid() = user_id);

drop policy if exists "wins_select_own" on public.wins;
create policy "wins_select_own" on public.wins
  for select using (auth.uid() = user_id);

drop policy if exists "wins_select_approved" on public.wins;
create policy "wins_select_approved" on public.wins
  for select using (
    status = 'approved'
    and exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.has_access = true
    )
  );

drop policy if exists "wins_admin_update" on public.wins;
create policy "wins_admin_update" on public.wins
  for update using (
    exists (
      select 1 from public.profiles p
      where p.id = auth.uid() and p.is_admin = true
    )
  );

-- Seed: 8 modules and all lessons from src/content/site.ts
insert into public.modules (slug, title, summary, order_index, is_free)
values ('the-setup', 'The Setup', 'Get the map in your head and your tools ready before you touch anything else.', 0, true);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'welcome-and-how-to-actually-use-this', 'Welcome, and how to actually use this', null, null, 0, 0
from public.modules where slug = 'the-setup';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-creator-product-scaling-map-on-one-page', 'The Creator Product Scaling map on one page', null, null, 0, 1
from public.modules where slug = 'the-setup';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-two-rails-when-to-use-shopify-vs-whop', 'The two rails: when to use Shopify vs Whop', null, null, 0, 2
from public.modules where slug = 'the-setup';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'tool-stack-setup-cursor-vercel-whop-shopify-supabase', 'Tool stack setup: Cursor, Vercel, Whop, Shopify, Supabase', null, null, 0, 3
from public.modules where slug = 'the-setup';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'getting-set-up-to-receive-money-on-day-one', 'Getting set up to receive money on day one', null, null, 0, 4
from public.modules where slug = 'the-setup';

insert into public.modules (slug, title, summary, order_index, is_free)
values ('finding-creators-worth-building-for', 'Finding Creators Worth Building For', 'Where they are, how to spot a payday, and which ones to run from.', 1, false);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-green-light-checklist', 'The Green Light Checklist', null, null, 0, 0
from public.modules where slug = 'finding-creators-worth-building-for';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'why-follower-count-is-a-trap', 'Why follower count is a trap', null, null, 0, 1
from public.modules where slug = 'finding-creators-worth-building-for';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'hunting-grounds-tiktok-instagram-youtube-whop-live-shopify-stores', 'Hunting grounds: TikTok, Instagram, YouTube, Whop, live Shopify stores', null, null, 0, 2
from public.modules where slug = 'finding-creators-worth-building-for';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'building-your-first-list-of-100-targets', 'Building your first list of 100 targets', null, null, 0, 3
from public.modules where slug = 'finding-creators-worth-building-for';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'reading-a-creators-monetisation-gap-in-60-seconds', 'Reading a creator''s monetisation gap in 60 seconds', null, null, 0, 4
from public.modules where slug = 'finding-creators-worth-building-for';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'red-flags-that-will-cost-you-three-weeks', 'Red flags that will cost you three weeks', null, null, 0, 5
from public.modules where slug = 'finding-creators-worth-building-for';

insert into public.modules (slug, title, summary, order_index, is_free)
values ('outreach-that-gets-replies', 'Outreach That Gets Replies', 'The exact messages, why they work, and how to follow up without being a pest.', 2, false);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'why-im-a-web-developer-gets-ignored-every-time', 'Why ''I''m a web developer'' gets ignored every time', null, null, 0, 0
from public.modules where slug = 'outreach-that-gets-replies';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-free-value-first-offer', 'The free-value-first offer', null, null, 0, 1
from public.modules where slug = 'outreach-that-gets-replies';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'dm-scripts-for-instagram-tiktok-and-x', 'DM scripts for Instagram, TikTok and X', null, null, 0, 2
from public.modules where slug = 'outreach-that-gets-replies';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'cold-email-scripts-and-deliverability-setup', 'Cold email scripts and deliverability setup', null, null, 0, 3
from public.modules where slug = 'outreach-that-gets-replies';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-follow-up-sequence', 'The follow-up sequence', null, null, 0, 4
from public.modules where slug = 'outreach-that-gets-replies';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'booking-the-call-and-framing-price-before-its-asked', 'Booking the call and framing price before it''s asked', null, null, 0, 5
from public.modules where slug = 'outreach-that-gets-replies';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'handling-i-already-have-a-guy', 'Handling ''I already have a guy''', null, null, 0, 6
from public.modules where slug = 'outreach-that-gets-replies';

insert into public.modules (slug, title, summary, order_index, is_free)
values ('the-call-and-the-close', 'The Call And The Close', 'Twenty minutes from hello to deposit.', 3, false);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-20-minute-close-framework', 'The 20-minute close framework', null, null, 0, 0
from public.modules where slug = 'the-call-and-the-close';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'diagnosing-their-path-live-on-the-call', 'Diagnosing their path live on the call', null, null, 0, 1
from public.modules where slug = 'the-call-and-the-close';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'pricing-a-shopify-retainer', 'Pricing a Shopify retainer', null, null, 0, 2
from public.modules where slug = 'the-call-and-the-close';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'pricing-a-whop-revenue-split-and-making-them-want-it', 'Pricing a Whop revenue split — and making them want it', null, null, 0, 3
from public.modules where slug = 'the-call-and-the-close';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'contracts-deposits-and-getting-paid-before-you-build', 'Contracts, deposits, and getting paid before you build', null, null, 0, 4
from public.modules where slug = 'the-call-and-the-close';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'objections-price-timeline-trust', 'Objections: price, timeline, trust', null, null, 0, 5
from public.modules where slug = 'the-call-and-the-close';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'what-to-do-when-they-ghost', 'What to do when they ghost', null, null, 0, 6
from public.modules where slug = 'the-call-and-the-close';

insert into public.modules (slug, title, summary, order_index, is_free)
values ('vibecoding-the-build', 'Vibecoding The Build', 'How I ship a full site in a day without writing code by hand.', 4, false);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-cursor-workflow-end-to-end', 'The Cursor workflow end to end', null, null, 0, 0
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'my-prompt-system-steal-it', 'My prompt system — steal it', null, null, 0, 1
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'design-that-looks-expensive-without-a-designer', 'Design that looks expensive without a designer', null, null, 0, 2
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'building-a-shopify-storefront-that-converts', 'Building a Shopify storefront that converts', null, null, 0, 3
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'building-a-digital-product-site-page-vsl-checkout', 'Building a digital product site: page, VSL, checkout', null, null, 0, 4
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'wiring-whop-checkout-and-member-access', 'Wiring Whop checkout and member access', null, null, 0, 5
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'wiring-shopify-payments-and-product-sync', 'Wiring Shopify payments and product sync', null, null, 0, 6
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'domains-hosting-and-clean-handoff', 'Domains, hosting, and clean handoff', null, null, 0, 7
from public.modules where slug = 'vibecoding-the-build';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-qa-checklist-before-you-send-it', 'The QA checklist before you send it', null, null, 0, 8
from public.modules where slug = 'vibecoding-the-build';

insert into public.modules (slug, title, summary, order_index, is_free)
values ('getting-paid-and-staying-paid', 'Getting Paid, And Staying Paid', 'Turning one build into income that keeps arriving.', 5, false);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'setting-up-whop-for-a-revenue-split', 'Setting up Whop for a revenue split', null, null, 0, 0
from public.modules where slug = 'getting-paid-and-staying-paid';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'setting-up-shopify-and-your-retainer-invoice', 'Setting up Shopify and your retainer invoice', null, null, 0, 1
from public.modules where slug = 'getting-paid-and-staying-paid';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-monthly-deliverable-schedule-that-justifies-a-retainer', 'The monthly deliverable schedule that justifies a retainer', null, null, 0, 2
from public.modules where slug = 'getting-paid-and-staying-paid';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'turning-one-build-into-three-revenue-streams', 'Turning one build into three revenue streams', null, null, 0, 3
from public.modules where slug = 'getting-paid-and-staying-paid';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-upsell-ladder-site-funnel-community-ads', 'The upsell ladder: site, funnel, community, ads', null, null, 0, 4
from public.modules where slug = 'getting-paid-and-staying-paid';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'when-and-how-to-raise-your-price', 'When and how to raise your price', null, null, 0, 5
from public.modules where slug = 'getting-paid-and-staying-paid';

insert into public.modules (slug, title, summary, order_index, is_free)
values ('scaling-past-yourself', 'Scaling Past Yourself', 'Systems, referrals, and getting creators to come to you.', 6, false);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'templates-components-and-reusable-blocks', 'Templates, components, and reusable blocks', null, null, 0, 0
from public.modules where slug = 'scaling-past-yourself';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'hiring-your-first-builder', 'Hiring your first builder', null, null, 0, 1
from public.modules where slug = 'scaling-past-yourself';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'getting-referred-inside-creator-circles', 'Getting referred inside creator circles', null, null, 0, 2
from public.modules where slug = 'scaling-past-yourself';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'building-your-own-brand-so-inbound-replaces-outreach', 'Building your own brand so inbound replaces outreach', null, null, 0, 3
from public.modules where slug = 'scaling-past-yourself';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-portfolio-page-that-closes-while-you-sleep', 'The portfolio page that closes while you sleep', null, null, 0, 4
from public.modules where slug = 'scaling-past-yourself';

insert into public.modules (slug, title, summary, order_index, is_free)
values ('the-vault', 'The Vault', 'Every script, template and file, ready to copy.', 7, false);

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'every-outreach-script-in-one-place', 'Every outreach script in one place', null, null, 0, 0
from public.modules where slug = 'the-vault';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-contract-template', 'The contract template', null, null, 0, 1
from public.modules where slug = 'the-vault';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-pricing-calculator', 'The pricing calculator', null, null, 0, 2
from public.modules where slug = 'the-vault';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'the-full-cursor-prompt-library', 'The full Cursor prompt library', null, null, 0, 3
from public.modules where slug = 'the-vault';

insert into public.lessons (module_id, slug, title, description, video_url, duration_seconds, order_index)
select id, 'shopify-and-whop-setup-walkthroughs', 'Shopify and Whop setup walkthroughs', null, null, 0, 4
from public.modules where slug = 'the-vault';
