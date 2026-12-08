// Herné režimy – všetka obtiažnosť na jednom mieste

export const MODES = {
  challenge: {
    id: 'challenge',
    durationMs: 60_000, // dĺžka kola
    startFallS: 4.5, // ako dlho padá prvý predmet
    minFallS: 1.8, // najrýchlejšie padanie
    speedupS: 0.12, // zrýchlenie po každej správnej odpovedi
    itemLimit: null, // koniec určuje čas
    pauseOnMistake: false,
    ranked: true, // ukladá sa do rebríčka
  },
  practice: {
    id: 'practice',
    durationMs: null, // bez časového limitu
    startFallS: 7,
    minFallS: 7,
    speedupS: 0,
    itemLimit: 12, // tréning končí po 12 predmetoch
    pauseOnMistake: true, // pri chybe sa hra zastaví a vysvetlí
    ranked: false,
  },
}

export const SCORING = {
  correct: 10,
  wrongPenalty: 5,
  comboStep: 5, // každých 5 správnych v rade = násobič o 1 vyšší
  maxMultiplier: 3,
}
