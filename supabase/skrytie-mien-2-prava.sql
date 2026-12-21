-- Skrytie mien, krok 2 – spusti AŽ PO nasadení novej verzie hry
-- (stará verzia číta mená priamo z tabuľky a prestal by jej fungovať rebríček)
--
-- Verejný kľúč už nesmie čítať stĺpec name; pridávať skóre môže ďalej.

begin;
revoke select on public.scores from public, anon, authenticated;
grant select (id, score, accuracy, created_at, correct, total, mistakes, attempt)
  on public.scores to anon, authenticated;
commit;

-- Návrat späť, keby bolo treba:
-- grant select on public.scores to anon, authenticated;
