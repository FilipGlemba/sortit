-- Skrytie mien, krok 1 – spusti PRED nasadením novej verzie hry (starú verziu nerozbije)
-- Supabase: SQL Editor → New query → vlož → Run
--
-- Rebríček sa číta cez tento pohľad: meno je v ňom len 3 hodiny po hre,
-- potom „Hráč <id>“. Skóre, poradie aj štatistiky ostávajú.

create or replace view public.leaderboard
  -- Zámerne s právami vlastníka: verejný kľúč po kroku 2 nesmie čítať stĺpec name priamo
  with (security_invoker = false, security_barrier = true)
as
select
  id,
  case when created_at > now() - interval '3 hours' then name else 'Hráč ' || id end as name,
  score,
  accuracy,
  created_at
from public.scores;

-- Supabase dáva novým pohľadom všetky práva; cez pohľad sa smie len čítať
revoke all on public.leaderboard from public, anon, authenticated;
grant select on public.leaderboard to anon, authenticated;
