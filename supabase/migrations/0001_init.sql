-- AgentBrowser schema. Run in Supabase Dashboard > SQL Editor (or `supabase db push`).
create extension if not exists pgcrypto;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email text, full_name text, company text,
  created_at timestamptz not null default now()
);
create table if not exists public.subscriptions (
  user_id uuid primary key references auth.users(id) on delete cascade,
  plan text not null default 'free' check (plan in ('free','starter','growth','scale','enterprise')),
  status text not null default 'active',
  stripe_session_id text, stripe_customer_email text, amount_total integer,
  updated_at timestamptz not null default now()
);
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  created_at timestamptz not null default now()
);
create table if not exists public.api_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 80),
  key_prefix text not null, key_hash text not null unique,
  last_used_at timestamptz, revoked_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.browser_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  project_id uuid references public.projects(id) on delete set null,
  status text not null default 'running' check (status in ('running','completed','stopped','failed')),
  region text not null default 'us-east',
  start_url text, keep_alive boolean not null default false,
  timeout_s integer not null default 300 check (timeout_s between 30 and 21600),
  connect_url text, source text not null default 'dashboard',
  started_at timestamptz not null default now(), ended_at timestamptz,
  created_at timestamptz not null default now()
);
create table if not exists public.extractions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  url text not null, prompt text not null, result jsonb, page_title text,
  status text not null default 'completed' check (status in ('completed','failed')),
  error text, source text not null default 'dashboard',
  created_at timestamptz not null default now()
);
create table if not exists public.usage_events (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  kind text not null check (kind in ('session','fetch','extract')),
  credits integer not null default 1, meta jsonb,
  created_at timestamptz not null default now()
);
create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  title text not null, body text, read boolean not null default false,
  created_at timestamptz not null default now()
);
create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null, email text not null, company text, message text not null,
  created_at timestamptz not null default now()
);
create index if not exists usage_user_time on public.usage_events(user_id, created_at desc);
create index if not exists sessions_user_time on public.browser_sessions(user_id, created_at desc);
create index if not exists extractions_user_time on public.extractions(user_id, created_at desc);

-- New-user bootstrap
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles(id,email,full_name,company)
    values (new.id,new.email,new.raw_user_meta_data->>'full_name',new.raw_user_meta_data->>'company')
    on conflict do nothing;
  insert into public.subscriptions(user_id) values (new.id) on conflict do nothing;
  insert into public.projects(user_id,name) values (new.id,'Default project');
  insert into public.notifications(user_id,title,body)
    values (new.id,'Welcome to AgentBrowser','Create an API key and launch your first session from the dashboard.');
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security
alter table public.profiles enable row level security;
alter table public.subscriptions enable row level security;
alter table public.projects enable row level security;
alter table public.api_keys enable row level security;
alter table public.browser_sessions enable row level security;
alter table public.extractions enable row level security;
alter table public.usage_events enable row level security;
alter table public.notifications enable row level security;
alter table public.contact_messages enable row level security;

create policy "own profile read" on public.profiles for select using (auth.uid() = id);
create policy "own profile update" on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
-- subscriptions: users may only read; the Stripe webhook (service role) writes.
create policy "own subscription read" on public.subscriptions for select using (auth.uid() = user_id);
create policy "own projects all" on public.projects for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own keys read" on public.api_keys for select using (auth.uid() = user_id);
create policy "own keys insert" on public.api_keys for insert with check (auth.uid() = user_id);
create policy "own keys update" on public.api_keys for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own sessions all" on public.browser_sessions for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "own extractions read" on public.extractions for select using (auth.uid() = user_id);
create policy "own extractions insert" on public.extractions for insert with check (auth.uid() = user_id);
create policy "own usage read" on public.usage_events for select using (auth.uid() = user_id);
create policy "own usage insert" on public.usage_events for insert with check (auth.uid() = user_id);
create policy "own notifications read" on public.notifications for select using (auth.uid() = user_id);
create policy "own notifications update" on public.notifications for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "anyone can send contact" on public.contact_messages for insert to anon, authenticated with check (true);
