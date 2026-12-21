-- SortIt! – spoločný rebríček
-- Spusti celé v Supabase: SQL Editor → New query → vlož → Run
-- Potom spusti skrytie-mien-1-pohlad.sql a skrytie-mien-2-prava.sql (bez nich rebríček nefunguje)

create table if not exists public.scores (
  id bigint generated always as identity primary key,
  name text not null check (char_length(name) between 1 and 16),
  score integer not null check (score between 0 and 3000), -- strop proti nezmyselným skóre
  accuracy integer check (accuracy between 0 and 100),
  created_at timestamptz not null default now()
);

create index if not exists scores_score_idx on public.scores (score desc);
create index if not exists scores_created_at_idx on public.scores (created_at desc);

-- Row Level Security: verejný kľúč smie len čítať a pridávať.
-- Žiadna politika pre update/delete = cez web nikto nič neprepíše ani nezmaže.
alter table public.scores enable row level security;

drop policy if exists "Anyone can read scores" on public.scores;
create policy "Anyone can read scores"
  on public.scores for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can add a score" on public.scores;
create policy "Anyone can add a score"
  on public.scores for insert
  to anon, authenticated
  with check (true);

-- v2: štatistiky triedy (správne/spolu, ktoré predmety boli chybné, poradie pokusu)
alter table public.scores add column if not exists correct integer check (correct between 0 and 200);
alter table public.scores add column if not exists total integer check (total between 0 and 200);
alter table public.scores add column if not exists mistakes text[] check (cardinality(mistakes) <= 100);
alter table public.scores add column if not exists attempt integer check (attempt between 1 and 1000);

-- Nevhodné meno zmažeš ručne: Table Editor → scores → označ riadok → Delete
