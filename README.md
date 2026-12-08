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
│  └─ useLeaderboard.js  # lokálny rebríček (localStorage)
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

## TODO

- [ ] **Overiť pravidlá triedenia podľa mesta Poprad** (items.js) – napr. kam patria tetrapaky a kovy
- [ ] Nahradiť emoji vlastnými ikonami (staršie Windows 10 nezobrazia napr. 🫙 a 🪞)
- [ ] Pridať 10+ zradných predmetov (tetrapak, obal od čipsov, batéria…)
- [ ] Spoločný rebríček pre celú triedu (Supabase) – voliteľné
- [ ] QR kód na hru (nasadiť na Netlify/Vercel/GitHub Pages)
- [ ] Zvuky pri správnej/zlej odpovedi – voliteľné

## Prístupnosť (aj toto je argument na prezentáciu)

- Skutočné `<button>` elementy, ovládanie klávesnicou (1–7), viditeľný focus
- Koše majú farbu **aj** text, nikdy len farbu
- `aria-live` oznamuje padajúci predmet aj výsledok čítačke obrazovky
- Rešpektuje `prefers-reduced-motion`
