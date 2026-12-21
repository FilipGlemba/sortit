# SortIt! ♻️

Rýchla hra na triedenie odpadu – projekt na súťaž z angličtiny (SDG 12 + SDG 4).

## Spustenie

```bash
npm install
npm run dev      # vývoj na http://localhost:5173
npm run build    # produkčný build do priečinka dist/
npm run preview  # vyskúšaj build
```

Build má relatívne cesty (`base: './'`), takže priečinok `dist/` funguje aj z USB kľúča – záloha na prezentáciu.

## Štruktúra

```
src/
├─ data/
│  ├─ bins.js        # koše (farby, názvy, poradie = klávesy 1–7)
│  ├─ items.js       # padajúce predmety + tipy (SK/EN)
│  └─ i18n.js        # texty rozhrania SK/EN
├─ hooks/
│  ├─ useGame.js     # celá herná logika (reducer, časovač, body, séria)
│  └─ useLeaderboard.js  # spoločný rebríček (Supabase), záloha v localStorage
├─ components/
│  ├─ StartScreen.jsx
│  ├─ GameScreen.jsx     # HUD, padajúci predmet, spätná väzba, koše
│  ├─ EndScreen.jsx      # výsledky, uloženie mena, „čo sa naučiť"
│  ├─ Leaderboard.jsx
│  └─ ui.jsx             # Logo, Button, Card, Stat, LanguageToggle
└─ App.jsx
```

## Ladenie obtiažnosti

Konštanty na začiatku `src/hooks/useGame.js`: dĺžka hry, body, rýchlosť padania, násobič série.

## Rebríček a mená

Hráč ukladá skóre pod prezývkou. Rebríček sa číta cez pohľad `leaderboard`, ktorý prezývku vráti len 3 hodiny po hre, potom „Hráč <id>“. Verejný kľúč stĺpec `name` priamo čítať nesmie. V databáze prezývky ostávajú, zmazať sa dajú ručne v Supabase.

Nová databáza: v SQL Editore spusti postupne `supabase/schema.sql`, `skrytie-mien-1-pohlad.sql` a `skrytie-mien-2-prava.sql`. Pri existujúcej databáze spusti krok 1 pred nasadením hry a krok 2 až po ňom.

## TODO

- [ ] **Overiť pravidlá triedenia podľa mesta Poprad** (items.js) – napr. kam patria tetrapaky a kovy
- [ ] Nahradiť emoji vlastnými ikonami (staršie Windows 10 nezobrazia napr. 🫙 a 🪞)
- [ ] Pridať 10+ zradných predmetov (tetrapak, obal od čipsov, batéria…)
- [x] Spoločný rebríček pre celú triedu (Supabase)
- [ ] QR kód na hru (nasadiť na Netlify/Vercel/GitHub Pages)
- [ ] Zvuky pri správnej/zlej odpovedi – voliteľné

## Prístupnosť (aj toto je argument na prezentáciu)

- Skutočné `<button>` elementy, ovládanie klávesnicou (1–7), viditeľný focus
- Koše majú farbu **aj** text, nikdy len farbu
- `aria-live` oznamuje padajúci predmet aj výsledok čítačke obrazovky
- Rešpektuje `prefers-reduced-motion`
