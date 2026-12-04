-- THE VAULT: real-rarity backend. Already applied to the Supabase project;
-- kept here so it can be recreated (paste into the SQL editor of a new project).

create or replace function public.vault_day()
returns integer language sql stable set search_path = ''
as $$ select (current_date - date '2026-12-01') + 1 $$;

create table public.answer_events (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  player_id uuid not null,
  day integer not null,
  prompt_id text not null check (char_length(prompt_id) between 1 and 40),
  stage smallint not null check (stage between 0 and 2),
  answer text not null check (char_length(answer) between 1 and 80),
  dial text not null check (dial in ('safe', 'bold', 'allin')),
  status text not null check (status in ('open', 'alarm')),
  unique (player_id, day, stage)
);
create index answer_events_day_idx on public.answer_events (day);

create table public.missing_reports (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  player_id uuid not null,
  day integer not null,
  prompt_id text not null check (char_length(prompt_id) between 1 and 40),
  stage smallint not null check (stage between 0 and 2),
  guess text not null check (char_length(guess) between 1 and 60),
  status text not null default 'new' check (status in ('new', 'added', 'rejected')),
  unique (player_id, day, stage, guess)
);

-- Counts per prompt (prompt ids look like "ranger-station-2"), whatever day or
-- lock position the prompt was played in.
create table public.answer_stats (
  prompt_id text not null,
  answer text not null,
  plays integer not null,
  updated_at timestamptz not null default now(),
  primary key (prompt_id, answer)
);

alter table public.answer_events enable row level security;
alter table public.missing_reports enable row level security;
alter table public.answer_stats enable row level security;

revoke all on public.answer_events, public.missing_reports, public.answer_stats from anon, authenticated;
grant insert on public.answer_events, public.missing_reports to anon, authenticated;
grant select on public.answer_stats to anon, authenticated;

create policy "insert recent answers" on public.answer_events
  for insert to anon, authenticated
  with check (day between public.vault_day() - 1 and public.vault_day() + 1);

create policy "insert recent reports" on public.missing_reports
  for insert to anon, authenticated
  with check (day between public.vault_day() - 1 and public.vault_day() + 1 and status = 'new');

create policy "read answer stats" on public.answer_stats
  for select to anon, authenticated using (true);

create or replace function public.refresh_answer_stats()
returns void language plpgsql security definer set search_path = ''
as $$
begin
  delete from public.answer_stats where true;
  insert into public.answer_stats (prompt_id, answer, plays)
  select e.prompt_id, e.answer, count(*)::integer
  from public.answer_events e
  where e.day < public.vault_day()
  group by e.prompt_id, e.answer;
end;
$$;
revoke execute on function public.refresh_answer_stats() from public, anon, authenticated;

create extension if not exists pg_cron;
select cron.schedule('vault-refresh-answer-stats', '0 8 * * *', 'select public.refresh_answer_stats()');
