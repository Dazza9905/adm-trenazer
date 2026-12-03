export const PHASE_META = {
  start: { label: "Štart", short: "1 · Štart" },
  loop: { label: "V cykle", short: "2 · V cykle" },
  continue: { label: "Ďalej", short: "3 · Ďalej" },
  end: { label: "Koniec", short: "4 · Koniec" },
};

export const cheatVisuals = {
  /* ========================================================================
     CVIČENIE 8 — Teória grafov
     ======================================================================== */
  counts: {
    nodes: [
      { id: "A", x: 146, y: 94 },
      { id: "B", x: 256, y: 54 },
      { id: "C", x: 64, y: 128 },
      { id: "D", x: 280, y: 130 },
    ],
    edges: [
      { id: "e1", a: "A", b: "C" },
      { id: "e2", a: "A", b: "B", curve: -24 },
      { id: "e3", a: "A", b: "B", curve: 24 },
      { id: "e4", a: "A", b: "A", loop: "top" },
      { id: "e5", a: "B", b: "D" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Urči, čo sa pýta zadanie",
        explain:
          "Zameraj sa na označený vrchol A. Všímaj si rozdiel medzi bežnou hranou, násobnými hranami (A–B) a slučkou (A–A).",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "dim" },
        token: "A",
        badge: "Cieľ: vrchol A",
      },
      {
        phaseKind: "loop",
        title: "Susedia vs. incidentné hrany",
        explain:
          "Rôzni susedia vrcholu A sú {A, B, C} = 3 (dve hrany do B pridajú len jedného suseda, slučka pridá A). Incidentných hrán je 4.",
        nodeStates: { A: "active", B: "done", C: "done", D: "dim" },
        nodeSub: { A: "sused", B: "sused", C: "sused" },
        edgeStates: { e1: "active", e2: "active", e3: "active", e4: "active", e5: "dim" },
        token: "B",
        badge: "Susedia = 3 · Incidentné = 4",
      },
      {
        phaseKind: "continue",
        title: "Stupeň počíta konce hrán",
        explain:
          "Bežná hrana pridá +1, každá paralelná hrana +1, ale slučka má v A oba konce (+2). Spolu deg(A) = 1 + 1 + 1 + 2 = 5.",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim" },
        nodeSub: { A: "deg = 5" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "warn", e5: "dim" },
        token: "A",
        badge: "deg(A) = 1 + 2 + 2(slučka) = 5",
      },
      {
        phaseKind: "end",
        title: "Kontrola celého grafu: ∑deg = 2|E|",
        explain:
          "Spolu má graf |E| = 5 hrán. Každá neorientovaná hrana má dva konce, preto súčet všetkých stupňov musí vyjsť presne 2 × 5 = 10.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        nodeSub: { A: "5", B: "3", C: "1", D: "1" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "done" },
        badge: "|E| = 5 ⇒ ∑deg = 10",
      },
    ],
  },

  types: {
    nodes: [
      { id: "A", x: 96, y: 42 },
      { id: "B", x: 244, y: 42 },
      { id: "C", x: 244, y: 122 },
      { id: "D", x: 96, y: 122 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "C", b: "D" },
      { id: "e4", a: "D", b: "A" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Skontroluj šípky, váhy a jednoduchosť",
        explain:
          "Najprv rýchlo skontroluj základ: bez šípok = neorientovaný, bez čísel = neohodnotený, bez slučiek a násobných hrán = jednoduchý.",
        nodeStates: { A: "active", B: "default", C: "default", D: "default" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default" },
        badge: "Jednoduchý ✓ · Neorientovaný ✓",
      },
      {
        phaseKind: "loop",
        title: "Over súvislosť a 2-farebnosť (bipartitný)",
        explain:
          "Z A sa dostaneš ku všetkým (súvislý). Skús vrcholy zafarbiť 2 farbami: {A, C} a {B, D} — žiadna hrana nespája rovnakú farbu ⇒ bipartitný (aj K₂,₂).",
        nodeStates: { A: "active", C: "active", B: "done", D: "done" },
        nodeSub: { A: "Sk.1", C: "Sk.1", B: "Sk.2", D: "Sk.2" },
        edgeStates: { e1: "active", e2: "active", e3: "active", e4: "active" },
        badge: "Súvislý ✓ · Bipartitný (K₂,₂) ✓",
      },
      {
        phaseKind: "continue",
        title: "Spočítaj nepárne stupne pre Eulera",
        explain:
          "V súvislom neorientovanom grafe spočítaj vrcholy s nepárnym stupňom: 0 nepárnych = eulerovský, presne 2 = semi-eulerovský.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        nodeSub: { A: "deg 2", B: "deg 2", C: "deg 2", D: "deg 2" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done" },
        badge: "0 nepárnych stupňov ⇒ Eulerovský ✓",
      },
      {
        phaseKind: "end",
        title: "Označ všetky pravdivé vlastnosti naraz",
        explain:
          "Vlastnosti sa nevylučujú! Označ každú, ktorá platí — tu jednoduchý, súvislý, bipartitný, kompletne bipartitný aj eulerovský.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done" },
        badge: "Skontroluj každú položku zvlášť",
      },
    ],
  },

  degree: {
    nodes: [
      { id: "A", x: 56, y: 112 },
      { id: "B", x: 162, y: 98 },
      { id: "C", x: 266, y: 74 },
      { id: "D", x: 274, y: 134 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C", curve: -22 },
      { id: "e3", a: "B", b: "C", curve: 22 },
      { id: "e4", a: "B", b: "B", loop: "top" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Nájdi zvýraznený vrchol",
        explain:
          "Sústreď sa len na hrany, ktoré sa priamo dotýkajú zvýrazneného vrcholu B. Ostatné vrcholy (ako izolované D) ignoruj.",
        nodeStates: { A: "dim", B: "active", C: "dim", D: "dim" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default" },
        token: "B",
        badge: "Začíname: deg(B) = 0",
      },
      {
        phaseKind: "loop",
        title: "Spočítaj bežné a násobné hrany (+1)",
        explain:
          "Prejdi okolo B: hrana A–B pridá +1 a dve paralelné hrany B–C pridajú každá po +1 (spolu +2). Priebežne máme 3.",
        nodeStates: { A: "default", B: "active", C: "default", D: "dim" },
        nodeSub: { B: "zatiaľ 3" },
        edgeStates: { e1: "done", e2: "active", e3: "active", e4: "default" },
        token: "B",
        badge: "1 (A–B) + 2 (násobné B–C) = 3",
      },
      {
        phaseKind: "continue",
        title: "Za každú slučku pripočítaj +2",
        explain:
          "Slučka B–B vychádza z B aj sa do B vracia — má vo vrchole B dva konce, preto pridáva +2, nie +1!",
        nodeStates: { A: "dim", B: "active", C: "dim", D: "dim" },
        nodeSub: { B: "3 + 2 = 5" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "warn" },
        token: "B",
        badge: "Slučka = 2 konce (+2)",
      },
      {
        phaseKind: "end",
        title: "Zapíš konečný stupeň",
        explain:
          "Všetky incidentné hrany sme spočítali: deg(B) = 5. (Pre porovnanie: izolovaný vrchol D má deg(D) = 0.)",
        nodeStates: { A: "default", B: "done", C: "default", D: "default" },
        nodeSub: { B: "deg = 5", D: "deg = 0" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done" },
        badge: "Výsledok: deg(B) = 5",
      },
    ],
  },

  walk: {
    nodes: [
      { id: "A", x: 76, y: 82 },
      { id: "B", x: 170, y: 36 },
      { id: "C", x: 170, y: 128 },
      { id: "D", x: 274, y: 82 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "C", b: "A" },
      { id: "e4", a: "B", b: "D" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Over, či existujú všetky prechody",
        explain:
          "Sleduj zadanú prechádzku A → B → C → A po dvojiciach. Každý krok ide po reálnej hrane grafu ⇒ určite je to Sled.",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim" },
        edgeStates: { e1: "active", e2: "default", e3: "default", e4: "dim" },
        token: "A",
        badge: "A → B → C → A · Sled ✓",
      },
      {
        phaseKind: "loop",
        title: "Skontroluj opakovanie hrán (Ťah)",
        explain:
          "Postupne prejdeme hrany A–B, B–C a C–A. Žiadna hrana sa nezopakovala (pozor: A–B je tá istá hrana ako B–A) ⇒ je to aj Ťah.",
        nodeStates: { A: "done", B: "active", C: "active", D: "dim" },
        edgeStates: { e1: "done", e2: "active", e3: "default", e4: "dim" },
        token: "C",
        badge: "Hrany sa neopakujú ⇒ Ťah ✓",
      },
      {
        phaseKind: "continue",
        title: "Skontroluj vrcholy a návrat do štartu",
        explain:
          "Návrat C → A zopakuje štartovací vrchol A (preto nie je otvorená Cesta), ale keďže je to uzavretý ťah bez opakovania hrán, ide o Okruh.",
        nodeStates: { A: "active", B: "done", C: "done", D: "dim" },
        edgeStates: { e1: "done", e2: "done", e3: "active", e4: "dim" },
        token: "A",
        badge: "Štart = koniec (bez opak. hrán) ⇒ Okruh ✓",
      },
      {
        phaseKind: "end",
        title: "Označ všetky platné pojmy",
        explain:
          "Nezabudni označiť aj všeobecnejšie pojmy! Tu platia súčasne: Sled, Ťah aj Okruh (Cesta ⇒ Ťah ⇒ Sled).",
        nodeStates: { A: "done", B: "done", C: "done", D: "dim" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "dim" },
        badge: "Platí: Sled ✓ · Ťah ✓ · Okruh ✓",
      },
    ],
  },

  cost: {
    nodes: [
      { id: "A", x: 64, y: 82 },
      { id: "B", x: 158, y: 40 },
      { id: "C", x: 264, y: 82 },
      { id: "D", x: 158, y: 128 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "4" },
      { id: "e2", a: "B", b: "C", weight: "7" },
      { id: "e3", a: "C", b: "D", weight: "3" },
      { id: "e4", a: "A", b: "D", weight: "5" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Rozdeľ prechádzku na kroky",
        explain:
          "Prechádzku A → B → C → B rozdeľ na jednotlivé hrany: A–B, B–C a návrat C–B. Začíname v A so sumou 0.",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim" },
        edgeStates: { e1: "default", e2: "default", e3: "dim", e4: "dim" },
        token: "A",
        badge: "Trasa: A → B → C → B · Suma = 0",
      },
      {
        phaseKind: "loop",
        title: "Priebežne sčítavaj váhy hrán",
        explain:
          "Prechod A → B stojí 4, ďalší B → C stojí 7. Čítaj vždy váhu presne tej hrany, po ktorej kráčaš (4 + 7 = 11).",
        nodeStates: { A: "done", B: "done", C: "active", D: "dim" },
        edgeStates: { e1: "done", e2: "active", e3: "dim", e4: "dim" },
        token: "C",
        badge: "Suma: 4 + 7 = 11",
      },
      {
        phaseKind: "continue",
        title: "Opakovanú hranu započítaj znova!",
        explain:
          "Krok C → B ide po hrane B–C druhýkrát — jej cenu 7 musíš pripočítať znova! Platí sa za každý prechod.",
        nodeStates: { A: "done", B: "active", C: "done", D: "dim" },
        edgeStates: { e1: "done", e2: "warn", e3: "dim", e4: "dim" },
        token: "B",
        badge: "Znova B–C (+7): 11 + 7 = 18",
      },
      {
        phaseKind: "end",
        title: "Zadaj celkový súčet",
        explain:
          "Dorazili sme do posledného vrcholu B. Výsledná cena celej prechádzky je 4 + 7 + 7 = 18.",
        nodeStates: { A: "done", B: "done", C: "done", D: "dim" },
        edgeStates: { e1: "done", e2: "done", e3: "dim", e4: "dim" },
        badge: "Celková cena = 18",
      },
    ],
  },

  fleury: {
    nodes: [
      { id: "B", x: 64, y: 40 },
      { id: "C", x: 64, y: 124 },
      { id: "A", x: 176, y: 82 },
      { id: "D", x: 278, y: 82 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "C", b: "A" },
      { id: "e4", a: "A", b: "D" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Začni v nepárnom vrchole (ak existujú)",
        explain:
          "Nepárne stupne majú A (deg 3) a D (deg 1) ⇒ musíme začať v jednom z nich, napr. v A. (Pri 0 nepárnych kdekoľvek.)",
        nodeStates: { A: "active", B: "default", C: "default", D: "warn" },
        nodeSub: { A: "deg 3", D: "deg 1" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default" },
        token: "A",
        badge: "Štart v nepárnom vrchole A",
      },
      {
        phaseKind: "loop",
        title: "Most odlož — vyber nemostovú hranu",
        explain:
          "Z A je hrana A–D most (odrezala by zvyšok trojuholníka!). Keďže máme iné možnosti (A–B, A–C), vyberieme A → B.",
        nodeStates: { A: "default", B: "active", C: "default", D: "dim" },
        edgeStates: { e1: "active", e2: "default", e3: "default", e4: "warn" },
        edgeLabels: { e4: "MOST!" },
        token: "B",
        badge: "A–D je most ⇒ choď po A–B",
      },
      {
        phaseKind: "continue",
        title: "Most použi až ako poslednú možnosť",
        explain:
          "Dokončíme cyklus B → C → A (čiarkované hrany sú už spotrebované). V A ostala jediná voľná hrana A–D — teraz už smieme prejsť most!",
        nodeStates: { A: "active", B: "dim", C: "dim", D: "default" },
        edgeStates: { e1: "used", e2: "used", e3: "used", e4: "active" },
        token: "A",
        badge: "Žiadna iná možnosť ⇒ prejdi A–D",
      },
      {
        phaseKind: "end",
        title: "Koniec: 0 nepoužitých hrán",
        explain:
          "Dorazili sme do D a každá hrana grafu bola použitá práve raz. Eulerovský ťah A → B → C → A → D je hotový.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done" },
        token: "D",
        badge: "Hotovo: A → B → C → A → D",
      },
    ],
  },

  hierholzer: {
    nodes: [
      { id: "A", x: 64, y: 40 },
      { id: "C", x: 64, y: 124 },
      { id: "B", x: 170, y: 82 },
      { id: "D", x: 276, y: 40 },
      { id: "E", x: 276, y: 124 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "C", b: "A" },
      { id: "e4", a: "B", b: "D" },
      { id: "e5", a: "D", b: "E" },
      { id: "e6", a: "E", b: "B" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Uzavri prvý cyklus z ľubovoľného štartu",
        explain:
          "V eulerovskom grafe (všetky stupne párne) vyraz z A po nepoužitých hranách, až sa vrátiš do A: vznikne cyklus A–B–C–A.",
        nodeStates: { A: "done", B: "done", C: "done", D: "dim", E: "dim" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "default", e5: "default", e6: "default" },
        token: "A",
        badge: "Okruh 1: A → B → C → A",
      },
      {
        phaseKind: "loop",
        title: "Nájdi vrchol okruhu s voľnými hranami",
        explain:
          "Ešte ostali nepoužité hrany! Vyber vrchol z doterajšieho okruhu, z ktorého nejaká nepoužitá hrana vychádza — tu je to vrchol B.",
        nodeStates: { A: "dim", B: "active", C: "dim", D: "default", E: "default" },
        nodeSub: { B: "voľné hrany!" },
        edgeStates: { e1: "used", e2: "used", e3: "used", e4: "active", e5: "default", e6: "active" },
        token: "B",
        badge: "Spoločný vrchol: B",
      },
      {
        phaseKind: "continue",
        title: "Postav ďalší uzavretý cyklus",
        explain:
          "Z vrcholu B prejdi po nepoužitých hranách nový uzavretý cyklus B → D → E → B. Mosty tu neriešiš — stačí uzavrieť cyklus.",
        nodeStates: { A: "dim", B: "active", C: "dim", D: "active", E: "active" },
        edgeStates: { e1: "used", e2: "used", e3: "used", e4: "active", e5: "active", e6: "active" },
        token: "E",
        badge: "Nový cyklus: B → D → E → B",
      },
      {
        phaseKind: "end",
        title: "Vlož nový cyklus do okruhu v bode B",
        explain:
          "Nahraď vrchol B v pôvodnom okruhu novým cyklom: A → [B → D → E → B] → C → A. Všetky hrany sú použité ⇒ koniec!",
        nodeStates: { A: "done", B: "done", C: "done", D: "done", E: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "done", e6: "done" },
        token: "A",
        badge: "A → B → D → E → B → C → A",
      },
    ],
  },

  /* ========================================================================
     CVIČENIE 9 — Eulerizácia, Hamilton a TSP
     ======================================================================== */
  eulerize: {
    nodes: [
      { id: "A", x: 78, y: 42 },
      { id: "B", x: 262, y: 42 },
      { id: "C", x: 262, y: 122 },
      { id: "D", x: 78, y: 122 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "B", b: "C", weight: "2" },
      { id: "e3", a: "C", b: "D", weight: "4" },
      { id: "e4", a: "D", b: "A", weight: "3" },
      { id: "e5", a: "A", b: "C", weight: "6" },
      { id: "d1", a: "A", b: "B", curve: -22, dashed: true },
      { id: "d2", a: "B", b: "C", curve: 22, dashed: true },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Vypíš všetky nepárne vrcholy",
        explain:
          "Spočítaj stupne: A (3) a C (3) sú nepárne, zatiaľ čo B (2) a D (2) sú párne. Cieľom je opraviť všetky nepárne na párne.",
        nodeStates: { A: "warn", B: "default", C: "warn", D: "default" },
        nodeSub: { A: "deg 3", B: "2", C: "deg 3", D: "2" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default", d1: "hidden", d2: "hidden" },
        badge: "Nepárne vrcholy: A, C",
      },
      {
        phaseKind: "loop",
        title: "Spáruj nepárne najlacnejšou cestou",
        explain:
          "Porovnaj cesty medzi A a C: priama hrana A–C stojí 6, ale obchádzka A–B–C stojí iba 2 + 2 = 4! Berieme lacnejšiu cestu.",
        nodeStates: { A: "active", B: "active", C: "active", D: "dim" },
        edgeStates: { e1: "active", e2: "active", e3: "dim", e4: "dim", e5: "warn", d1: "hidden", d2: "hidden" },
        badge: "A–B–C (4) < priama A–C (6)",
      },
      {
        phaseKind: "continue",
        title: "Duplikuj všetky hrany vybranej cesty",
        explain:
          "Zdvoj hrany A–B a B–C. Konce A a C dostanú +1 (stanú sa párne), vnútorný vrchol B dostane +2 (zostane párny!).",
        nodeStates: { A: "done", B: "done", C: "done", D: "default" },
        nodeSub: { A: "+1→4", B: "+2→4", C: "+1→4", D: "2" },
        edgeStates: { e1: "done", e2: "done", e3: "default", e4: "default", e5: "default", d1: "dup", d2: "dup" },
        badge: "Duplikované: A–B, B–C (+4)",
      },
      {
        phaseKind: "end",
        title: "Over: 0 nepárnych a najmenšia cena",
        explain:
          "Všetky vrcholy majú párny stupeň (4, 4, 4, 2) — graf je eulerovský s minimálnou cenou duplikácie 4.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        nodeSub: { A: "deg 4", B: "deg 4", C: "deg 4", D: "deg 2" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "done", d1: "dup", d2: "dup" },
        badge: "Eulerovský ✓ · Cena navyše = 4",
      },
    ],
  },

  semi9: {
    nodes: [
      { id: "A", x: 86, y: 42 },
      { id: "B", x: 254, y: 42 },
      { id: "C", x: 254, y: 122 },
      { id: "D", x: 86, y: 122 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "B", b: "C", weight: "5" },
      { id: "e3", a: "C", b: "D", weight: "4" },
      { id: "e4", a: "D", b: "A", weight: "6" },
      { id: "e5", a: "A", b: "C", weight: "7", labelOffset: { x: -24, y: -12 } },
      { id: "e6", a: "B", b: "D", weight: "6", labelOffset: { x: 24, y: -12 } },
      { id: "d1", a: "A", b: "B", curve: -24, dashed: true },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Spočítaj nepárne vrcholy (cieľ = presne 2)",
        explain:
          "Všetky 4 vrcholy A, B, C, D majú stupeň 3 (nepárny). Pre semi-eulerovský graf chceme opraviť len niektoré a nechať presne 2 nepárne.",
        nodeStates: { A: "warn", B: "warn", C: "warn", D: "warn" },
        nodeSub: { A: "3", B: "3", C: "3", D: "3" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default", e6: "default", d1: "hidden" },
        badge: "4 nepárne ⇒ nechaj 2, spáruj 2",
      },
      {
        phaseKind: "loop",
        title: "Vyber najlacnejšiu dvojicu na opravu",
        explain:
          "Najlacnejšia cesta spája A–B za cenu 2. Opravíme A a B na párne; vrcholy C a D zámerne necháme nepárne ako štart a cieľ ťahu.",
        nodeStates: { A: "active", B: "active", C: "warn", D: "warn" },
        edgeStates: { e1: "active", e2: "dim", e3: "dim", e4: "dim", e5: "dim", e6: "dim", d1: "hidden" },
        badge: "Oprav A–B (2), nechaj C a D",
      },
      {
        phaseKind: "continue",
        title: "Duplikuj len vybranú cestu",
        explain:
          "Duplikovaním A–B stúpnu stupne A a B na 4 (párne). Neopravuj C–D — tým by si z grafu spravil eulerovský namiesto semi-eulerovského!",
        nodeStates: { A: "done", B: "done", C: "warn", D: "warn" },
        nodeSub: { A: "deg 4", B: "deg 4", C: "deg 3", D: "deg 3" },
        edgeStates: { e1: "done", e2: "default", e3: "default", e4: "default", e5: "default", e6: "default", d1: "dup" },
        badge: "Párne: A, B · Nepárne: C, D",
      },
      {
        phaseKind: "end",
        title: "Hotovo: presne 2 nepárne vrcholy",
        explain:
          "Graf má presne dva nepárne vrcholy (C a D) a najmenšiu cenu duplikácie 2. (Pozn.: ak mal 0 nepárnych, duplikuj 1 najlacnejšiu hranu.)",
        nodeStates: { A: "done", B: "done", C: "active", D: "active" },
        nodeSub: { A: "4", B: "4", C: "3 (koniec)", D: "3 (štart)" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "done", e6: "done", d1: "dup" },
        badge: "Semi-eulerovský ✓ · Cena = 2",
      },
    ],
  },

  hamilton: {
    nodes: [
      { id: "A", x: 170, y: 28 },
      { id: "B", x: 266, y: 66 },
      { id: "C", x: 230, y: 134 },
      { id: "D", x: 110, y: 134 },
      { id: "E", x: 74, y: 66 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "C", b: "D" },
      { id: "e4", a: "D", b: "E" },
      { id: "e5", a: "E", b: "A" },
      { id: "e6", a: "A", b: "C" },
      { id: "e7", a: "B", b: "E" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Pokrývaj vrcholy, nie všetky hrany",
        explain:
          "Over, či zadanie chce Hamiltonovskú cestu alebo cyklus. Začni v A — cieľom je prejsť každý vrchol práve raz.",
        nodeStates: { A: "active", B: "default", C: "default", D: "default", E: "default" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default", e6: "default", e7: "default" },
        token: "A",
        badge: "Navštívené: A (1 / 5)",
      },
      {
        phaseKind: "loop",
        title: "Kráčaj len do nenavštívených vrcholov",
        explain:
          "Pokračuj po hranách A → B → C → D. Do už navštíveného vrcholu sa nevracaj; vnútorné priečky (A–C, B–E) kľudne ostanú nepoužité.",
        nodeStates: { A: "done", B: "done", C: "done", D: "active", E: "default" },
        edgeStates: { e1: "done", e2: "done", e3: "active", e4: "default", e5: "default", e6: "dim", e7: "dim" },
        token: "D",
        badge: "Trasa: A → B → C → D (4 / 5)",
      },
      {
        phaseKind: "continue",
        title: "Navštív posledný vrchol (pri slepej vetve sa vráť)",
        explain:
          "Krok D → E pokryje všetkých 5 vrcholov — ak zadanie žiada cestu, tu končíš! (Ak by z D neviedla cesta do E, vráť sa o krok späť a skús inú vetvu.)",
        nodeStates: { A: "done", B: "done", C: "done", D: "done", E: "active" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "active", e5: "default", e6: "dim", e7: "dim" },
        token: "E",
        badge: "Cesta hotová: A–B–C–D–E (5 / 5)",
      },
      {
        phaseKind: "end",
        title: "Pre cyklus uzavri hranou späť do štartu",
        explain:
          "Existuje hrana E → A? Áno! Jej pridaním uzavrieš Hamiltonovský cyklus A → B → C → D → E → A.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done", E: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "done", e6: "dim", e7: "dim" },
        token: "A",
        badge: "Cyklus ✓: A → B → C → D → E → A",
      },
    ],
  },

  conditions9: {
    nodes: [
      { id: "A", x: 170, y: 28 },
      { id: "B", x: 266, y: 66 },
      { id: "C", x: 230, y: 134 },
      { id: "D", x: 110, y: 134 },
      { id: "E", x: 74, y: 66 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "C", b: "D" },
      { id: "e4", a: "D", b: "E" },
      { id: "e5", a: "E", b: "A" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Nutné podmienky: súvislosť a deg ≥ 2",
        explain:
          "Najprv skontroluj nutné podmienky cyklu: graf C₅ je súvislý a každý vrchol má stupeň aspoň 2 (všetky majú deg = 2).",
        nodeStates: { A: "done", B: "done", C: "done", D: "done", E: "done" },
        nodeSub: { A: "2", B: "2", C: "2", D: "2", E: "2" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default" },
        badge: "Súvislý ✓ · Každý deg ≥ 2 ✓",
      },
      {
        phaseKind: "loop",
        title: "Hľadaj artikuláciu (odstráň v duchu vrchol)",
        explain:
          "Ak v duchu odoberieš ľubovoľný vrchol (napr. B) aj s jeho hranami, zvyšok E–D–C–A ostane súvislý ⇒ graf nemá artikuláciu.",
        nodeStates: { A: "done", B: "dim", C: "done", D: "done", E: "done" },
        nodeSub: { B: "test" },
        edgeStates: { e1: "dim", e2: "dim", e3: "done", e4: "done", e5: "done" },
        badge: "Žiadna artikulácia ✓",
      },
      {
        phaseKind: "continue",
        title: "Over Diracovu podmienku: deg(v) ≥ n / 2",
        explain:
          "Pre n = 5 je n / 2 = 2,5 (treba stupeň aspoň 3). Tu má každý vrchol len deg = 2 < 2,5 ⇒ Diracova podmienka NEPLATÍ.",
        nodeStates: { A: "warn", B: "warn", C: "warn", D: "warn", E: "warn" },
        nodeSub: { A: "2<2.5", B: "2<2.5", C: "2<2.5", D: "2<2.5", E: "2<2.5" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default" },
        badge: "Dirac: 2 ≥ 2,5 neplatí ✗",
      },
      {
        phaseKind: "end",
        title: "Pozor: Dirac je postačujúca, nie nutná!",
        explain:
          "Hoci Dirac neplatí, cyklus A–B–C–D–E–A zjavne existuje! Existenciu cyklu over vždy priamo, nie len podľa Diraca.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done", E: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "done" },
        badge: "Dirac ✗, ale Ham. cyklus ✓!",
      },
    ],
  },

  complete9: {
    nodes: [
      { id: "A", x: 96, y: 40 },
      { id: "B", x: 244, y: 40 },
      { id: "C", x: 244, y: 124 },
      { id: "D", x: 96, y: 124 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "C", b: "D" },
      { id: "e4", a: "D", b: "A" },
      { id: "e5", a: "A", b: "C" },
      { id: "e6", a: "B", b: "D" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Zisti počet vrcholov n",
        explain:
          "V kompletnom grafe Kₙ je každý vrchol spojený so všetkými ostatnými. Na ukážke K₄ máme n = 4 vrcholy.",
        nodeStates: { A: "active", B: "active", C: "active", D: "active" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default", e6: "default" },
        badge: "K₄ ⇒ n = 4 vrcholy",
      },
      {
        phaseKind: "loop",
        title: "Stupeň = n − 1 · Počet hrán = n(n−1)/2",
        explain:
          "Z vrcholu A vedú hrany do všetkých ostatných 3 vrcholov ⇒ deg = n − 1 = 3. Všetkých hrán je 4 × 3 / 2 = 6.",
        nodeStates: { A: "active", B: "done", C: "done", D: "done" },
        nodeSub: { A: "deg = 3" },
        edgeStates: { e1: "active", e2: "default", e3: "default", e4: "active", e5: "active", e6: "default" },
        badge: "deg = 3 · |E| = 4·3 / 2 = 6",
      },
      {
        phaseKind: "continue",
        title: "Počet cyklov: zafixuj štart, vydeľ 2",
        explain:
          "Zafixuj A a usporiadaj zvyšné n − 1 vrcholy: (n − 1)! = 3! = 6 poradí. Keďže opačný smer je ten istý cyklus, vydeľ 2 ⇒ 3 cykly.",
        nodeStates: { A: "done", B: "active", C: "active", D: "active" },
        nodeSub: { A: "fix" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "dim", e6: "dim" },
        badge: "Cykly = (n−1)! / 2 = 3! / 2 = 3",
      },
      {
        phaseKind: "end",
        title: "Dosadzuj správny vzorec podľa otázky",
        explain:
          "Prečítaj si pozorne, na čo sa pýta: stupeň (n−1), hrany n(n−1)/2 alebo rôzne neorientované cykly (n−1)!/2.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "done", e6: "done" },
        badge: "deg: n−1 · E: n(n−1)/2 · C: (n−1)!/2",
      },
    ],
  },

  nn9: {
    nodes: [
      { id: "A", x: 84, y: 40 },
      { id: "B", x: 256, y: 40 },
      { id: "C", x: 256, y: 124 },
      { id: "D", x: 84, y: 124 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "B", b: "C", weight: "3" },
      { id: "e3", a: "C", b: "D", weight: "4" },
      { id: "e4", a: "D", b: "A", weight: "8" },
      { id: "e5", a: "A", b: "C", weight: "6", labelOffset: { x: -24, y: -12 } },
      { id: "e6", a: "B", b: "D", weight: "5", labelOffset: { x: 24, y: -12 } },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Začni v zadanom štarte",
        explain:
          "Postav sa do štartu A a označ ho ako navštívený. Z A sa pozeráš iba na hrany vedúce z A (nie na celý graf!).",
        nodeStates: { A: "active", B: "default", C: "default", D: "default" },
        edgeStates: { e1: "active", e2: "dim", e3: "dim", e4: "active", e5: "active", e6: "dim" },
        token: "A",
        badge: "Z A: B(2), C(6), D(8) → vyber B",
      },
      {
        phaseKind: "loop",
        title: "Vždy najlacnejší nenavštívený sused",
        explain:
          "Prešli sme A → B (cena 2). Teraz z B ignoruj navštívené A a porovnaj B–C (3) vs B–D (5) ⇒ vyber C (3).",
        nodeStates: { A: "done", B: "active", C: "default", D: "default" },
        edgeStates: { e1: "done", e2: "active", e3: "dim", e4: "dim", e5: "dim", e6: "default" },
        token: "B",
        badge: "Z B: C(3) < D(5) → choď do C",
      },
      {
        phaseKind: "continue",
        title: "Opakuj do vyčerpania vrcholov",
        explain:
          "Z C ostal jediný nenavštívený vrchol D, preto prejdeme C → D (cena 4). Všetky vrcholy sú už navštívené.",
        nodeStates: { A: "done", B: "done", C: "done", D: "active" },
        edgeStates: { e1: "done", e2: "done", e3: "active", e4: "default", e5: "dim", e6: "dim" },
        token: "D",
        badge: "Trasa: A → B → C → D (zatiaľ 9)",
      },
      {
        phaseKind: "end",
        title: "Uzavri návratom do štartu A",
        explain:
          "Nakoniec sa vráť priamo D → A (8). Celková cena je 2 + 3 + 4 + 8 = 17. (Heuristika — nemusí dať globálne optimum!)",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "dim", e6: "dim" },
        token: "A",
        badge: "Hotovo: A–B–C–D–A = 17",
      },
    ],
  },

  rnn9: {
    nodes: [
      { id: "A", x: 84, y: 40 },
      { id: "B", x: 256, y: 40 },
      { id: "C", x: 256, y: 124 },
      { id: "D", x: 84, y: 124 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "B", b: "C", weight: "4" },
      { id: "e3", a: "C", b: "D", weight: "3" },
      { id: "e4", a: "D", b: "A", weight: "9" },
      { id: "e5", a: "A", b: "C", weight: "3", labelOffset: { x: -24, y: -12 } },
      { id: "e6", a: "B", b: "D", weight: "5", labelOffset: { x: 24, y: -12 } },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Beh #1: spusti NN z prvého štartu A",
        explain:
          "Prejdi celý Nearest Neighbor zo štartu A vrátane návratu: A → B (2) → C (4) → D (3) → A (9). Zapíš celkovú cenu 18.",
        nodeStates: { A: "active", B: "done", C: "done", D: "done" },
        nodeSub: { A: "štart 1" },
        edgeStates: { e1: "active", e2: "active", e3: "active", e4: "warn", e5: "dim", e6: "dim" },
        token: "A",
        badge: "Beh z A: 2+4+3+9 = 18",
      },
      {
        phaseKind: "loop",
        title: "Resetuj a spusti NN z ďalšieho vrcholu",
        explain:
          "Zabudni navštívené vrcholy a skús ďalší štart — napr. z C: C → A (3) → B (2) → D (5) → C (3). Úplne iná trasa za cenu 13!",
        nodeStates: { A: "done", B: "done", C: "active", D: "done" },
        nodeSub: { C: "štart 3" },
        edgeStates: { e1: "done", e2: "dim", e3: "done", e4: "dim", e5: "done", e6: "done" },
        token: "C",
        badge: "Beh z C: 3+2+5+3 = 13!",
      },
      {
        phaseKind: "continue",
        title: "Zopakuj pre všetky vrcholy grafu",
        explain:
          "Spusti rovnaký NN postup postupne z každého vrcholu (A, B, C, D) a pre každý si zapíš celkovú cenu uzavretého cyklu.",
        nodeStates: { A: "default", B: "default", C: "done", D: "done" },
        nodeSub: { A: "18", B: "18", C: "13", D: "13" },
        edgeStates: { e1: "done", e2: "dim", e3: "done", e4: "dim", e5: "done", e6: "done" },
        badge: "Výsledky: A:18 · B:18 · C:13 · D:13",
      },
      {
        phaseKind: "end",
        title: "Vyber najlacnejší z dokončených behov",
        explain:
          "Porovnaj celkové ceny (nie len prvé hrany!). Víťazom je cyklus za 13 (C–A–B–D–C). Stále je to heuristika, ale lepšia než jeden beh.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "dim", e3: "done", e4: "dim", e5: "done", e6: "done" },
        badge: "Najlepší beh = 13 ✓",
      },
    ],
  },

  cheap9: {
    nodes: [
      { id: "A", x: 84, y: 40 },
      { id: "B", x: 256, y: 40 },
      { id: "C", x: 256, y: 124 },
      { id: "D", x: 84, y: 124 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "1" },
      { id: "e2", a: "B", b: "C", weight: "2" },
      { id: "e3", a: "C", b: "D", weight: "4" },
      { id: "e4", a: "D", b: "A", weight: "5" },
      { id: "e5", a: "A", b: "C", weight: "3", labelOffset: { x: -24, y: -12 } },
      { id: "e6", a: "B", b: "D", weight: "6", labelOffset: { x: 24, y: -12 } },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Zoraď hrany celého grafu od najlacnejšej",
        explain:
          "Nerozhoduješ z jedného vrcholu, ale z celého grafu! Najlacnejšia je A–B (1), potom B–C (2), A–C (3), C–D (4), A–D (5)… Berieme A–B (1).",
        nodeStates: { A: "active", B: "active", C: "default", D: "default" },
        edgeStates: { e1: "active", e2: "default", e3: "default", e4: "default", e5: "default", e6: "dim" },
        badge: "1. najlacnejšia: A–B (1)",
      },
      {
        phaseKind: "loop",
        title: "Pridaj ďalšiu prípustnú najlacnejšiu",
        explain:
          "Ďalšia najlacnejšia je B–C (2). Nikto nemá stupeň 3 a nevznikol malý cyklus ⇒ pridaj B–C (2).",
        nodeStates: { A: "done", B: "done", C: "active", D: "default" },
        nodeSub: { A: "1", B: "2", C: "1" },
        edgeStates: { e1: "done", e2: "active", e3: "default", e4: "default", e5: "default", e6: "dim" },
        badge: "Pridané: A–B (1), B–C (2)",
      },
      {
        phaseKind: "continue",
        title: "Pozor na 2 zákazy: stupeň > 2 alebo malý cyklus!",
        explain:
          "Ďalšia je A–C (3), ale ZAKÁZANÁ — uzavrela by trojuholník bez D! Preskoč ju a zober ďalšiu platnú C–D (4).",
        nodeStates: { A: "done", B: "done", C: "done", D: "active" },
        edgeStates: { e1: "done", e2: "done", e3: "active", e4: "default", e5: "warn", e6: "dim" },
        edgeLabels: { e5: "3 ✗" },
        badge: "A–C (3) tvorí malý cyklus ✗ → ber C–D (4)",
      },
      {
        phaseKind: "end",
        title: "Posledná hrana uzavrie celý cyklus",
        explain:
          "Pridaj A–D (5) — každý vrchol má stupeň presne 2 a všetkých n = 4 vrcholov tvorí jeden cyklus (cena 1 + 2 + 4 + 5 = 12).",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        nodeSub: { A: "2", B: "2", C: "2", D: "2" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done", e5: "dim", e6: "dim" },
        badge: "Hotovo: 1 + 2 + 4 + 5 = 12",
      },
    ],
  },

  insert9: {
    nodes: [
      { id: "A", x: 76, y: 42 },
      { id: "B", x: 186, y: 34 },
      { id: "C", x: 158, y: 126 },
      { id: "D", x: 274, y: 102 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "B", b: "C", weight: "3" },
      { id: "e3", a: "A", b: "C", weight: "5" },
      { id: "e4", a: "C", b: "D", weight: "2" },
      { id: "e5", a: "A", b: "D", weight: "4", curve: 26 },
      { id: "e6", a: "B", b: "D", weight: "6" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Vytvor počiatočný trojuholník",
        explain:
          "Vyber najlacnejšiu hranu grafu A–B (2), pripoj k nej najlacnejšiu susednú B–C (3) a uzavri trojuholník A–B–C–A.",
        nodeStates: { A: "done", B: "done", C: "done", D: "dim" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "dim", e5: "dim", e6: "dim" },
        badge: "Štartovací cyklus: A–B–C–A",
      },
      {
        phaseKind: "loop",
        title: "Nájdi najlacnejšiu hranu Y–X von z cyklu",
        explain:
          "Spomedzi hrán z cyklu {A,B,C} do vonkajšieho vrcholu D je najlacnejšia C–D (2). Získame bod na cykle Y = C a nový vrchol X = D.",
        nodeStates: { A: "done", B: "done", C: "active", D: "active" },
        nodeSub: { C: "Y", D: "X" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "active", e5: "default", e6: "default" },
        token: "D",
        badge: "Najlacnejšia von: C–D (2) ⇒ Y=C, X=D",
      },
      {
        phaseKind: "continue",
        title: "Porovnaj oboch susedov Z vrcholu Y",
        explain:
          "Susedia vrcholu C na cykle sú A a B. Spočítaj Δ = w(YX)+w(XZ)−w(YZ): pre A je Δ = 2+4−5 = 1, pre B je Δ = 2+6−3 = 5. Vyhráva Z = A!",
        nodeStates: { A: "active", B: "dim", C: "active", D: "active" },
        nodeSub: { A: "Δ = 1 ✓", B: "Δ = 5" },
        edgeStates: { e1: "done", e2: "dim", e3: "warn", e4: "active", e5: "active", e6: "dim" },
        badge: "Z = A (Δ = 1) < Z = B (Δ = 5)",
      },
      {
        phaseKind: "end",
        title: "Nahraď hranu Y–Z dvojicou Y–X–Z",
        explain:
          "Vyhoď starú hranu C–A (5) a vlož namiesto nej C–D (2) a D–A (4). Opakuj, kým nie sú všetky vrcholy v cykle — tu hotovo!",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "hidden", e4: "done", e5: "done", e6: "dim" },
        badge: "Nový cyklus: A–B–C–D–A",
      },
    ],
  },

  tsp9: {
    nodes: [
      { id: "A", x: 84, y: 40 },
      { id: "B", x: 256, y: 40 },
      { id: "C", x: 256, y: 124 },
      { id: "D", x: 84, y: 124 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "B", b: "C", weight: "6" },
      { id: "e3", a: "C", b: "D", weight: "2" },
      { id: "e4", a: "D", b: "A", weight: "6" },
      { id: "e5", a: "A", b: "C", weight: "3", labelOffset: { x: -24, y: -12 } },
      { id: "e6", a: "B", b: "D", weight: "3", labelOffset: { x: 24, y: -12 } },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Zafixuj štartovací vrchol A",
        explain:
          "Vždy začni aj skonči v A — zabrániš zbytočnému rátaniu toho istého cyklu z iných začiatkov. Pre 4 vrcholy stačí preveriť 3 rôzne cykly.",
        nodeStates: { A: "active", B: "default", C: "default", D: "default" },
        nodeSub: { A: "fix" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default", e6: "default" },
        token: "A",
        badge: "Možnosti pre K₄: (4−1)!/2 = 3 trasy",
      },
      {
        phaseKind: "loop",
        title: "Skúšaj poradia + návrat do štartu",
        explain:
          "Trasa 1: A → B → C → D → A stojí 2 + 6 + 2 + 6 = 16. Nezabudni nikdy započítať poslednú návratovú hranu!",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "warn", e2: "warn", e3: "warn", e4: "warn", e5: "dim", e6: "dim" },
        badge: "Trasa 1 (A–B–C–D–A) = 16",
      },
      {
        phaseKind: "continue",
        title: "Porovnaj ďalšie poradie (a orezávaj)",
        explain:
          "Trasa 2: A → B → D → C → A stojí 2 + 3 + 2 + 3 = 10 — lepšie! Ak rozpracovaná trasa 3 už presiahne 10, môžeš ju hneď zahodiť.",
        nodeStates: { A: "active", B: "active", C: "active", D: "active" },
        edgeStates: { e1: "active", e2: "dim", e3: "active", e4: "dim", e5: "active", e6: "active" },
        badge: "Trasa 2 (A–B–D–C–A) = 10 < 16!",
      },
      {
        phaseKind: "end",
        title: "Najnižšia zo všetkých = globálne optimum",
        explain:
          "Porovnaním všetkých možností (16, 10, 18) máme istotu, že optimum je presne 10. Heuristika by toto mohla minúť.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "dim", e3: "done", e4: "dim", e5: "done", e6: "done" },
        badge: "Optimum TSP = 10 ✓",
      },
    ],
  },

  /* ========================================================================
     CVIČENIE 10 — Digrafy, Dijkstra a kritická cesta
     ======================================================================== */
  digraph10: {
    directed: true,
    nodes: [
      { id: "A", x: 64, y: 42 },
      { id: "C", x: 64, y: 124 },
      { id: "B", x: 174, y: 82 },
      { id: "D", x: 280, y: 82 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "C", b: "B" },
      { id: "e3", a: "B", b: "D", curve: -22 },
      { id: "e4", a: "D", b: "B", curve: -22 },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Sleduj smer každej šípky",
        explain:
          "V orientovanom grafe (digrafe) rozhoduje hrot šípky. Zameraj sa na vrchol B a rozlišuj šípky dnu a šípky von.",
        nodeStates: { A: "default", B: "active", C: "default", D: "default" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default" },
        token: "B",
        badge: "Cieľ: vrchol B v digrafe",
      },
      {
        phaseKind: "loop",
        title: "Vstupný stupeň deg⁻(B) = šípky DNU",
        explain:
          "Spočítaj šípky končiace v B: A → B, C → B a spätná D → B. Spolu deg⁻(B) = 3.",
        nodeStates: { A: "default", B: "active", C: "default", D: "default" },
        nodeSub: { B: "deg⁻ = 3" },
        edgeStates: { e1: "active", e2: "active", e3: "dim", e4: "active" },
        badge: "Vstupné (dnu): deg⁻(B) = 3",
      },
      {
        phaseKind: "continue",
        title: "Výstupný stupeň deg⁺(B) = šípky VON",
        explain:
          "Spočítaj šípky vychádzajúce z B: iba B → D. Dvojica B → D a D → B sú dve rôzne orientované hrany! Spolu deg⁺(B) = 1.",
        nodeStates: { A: "dim", B: "active", C: "dim", D: "done" },
        nodeSub: { B: "deg⁺ = 1" },
        edgeStates: { e1: "dim", e2: "dim", e3: "done", e4: "dim" },
        badge: "Výstupné (von): deg⁺(B) = 1",
      },
      {
        phaseKind: "end",
        title: "Celkový stupeň a kontrola súčtu",
        explain:
          "deg(B) = deg⁻(B) + deg⁺(B) = 3 + 1 = 4. V celom digrafe vždy platí ∑deg⁻ = ∑deg⁺ = |A| (tu 4 hrany).",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        nodeSub: { B: "3+1=4" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done" },
        badge: "deg(B) = 4 · ∑deg⁻ = ∑deg⁺ = |A|",
      },
    ],
  },

  dtsp10: {
    directed: true,
    nodes: [
      { id: "A", x: 84, y: 40 },
      { id: "B", x: 256, y: 40 },
      { id: "C", x: 256, y: 124 },
      { id: "D", x: 84, y: 124 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2", curve: -18 },
      { id: "e1r", a: "B", b: "A", weight: "7", curve: -18 },
      { id: "e2", a: "B", b: "C", weight: "3" },
      { id: "e3", a: "C", b: "D", weight: "2" },
      { id: "e4", a: "D", b: "A", weight: "4" },
      { id: "e5", a: "A", b: "C", weight: "6" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Čítaj iba vychádzajúce šípky (riadok v matici)",
        explain:
          "V digrafe majú opačné smery rôzne ceny (A→B = 2, ale B→A = 7). Zo štartu A pozeraj len šípky von (riadok A v matici váh).",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim" },
        edgeStates: { e1: "active", e1r: "warn", e2: "dim", e3: "dim", e4: "dim", e5: "active" },
        token: "A",
        badge: "Z A: A→B (2) < A→C (6) · B→A ignoruj",
      },
      {
        phaseKind: "loop",
        title: "Vyber najlacnejšiu šípku do nenavštíveného",
        explain:
          "Z A vyber A → B (2). Z vrcholu B pozeraj znova len vychádzajúce šípky do nenavštívených ⇒ B → C (3).",
        nodeStates: { A: "done", B: "active", C: "default", D: "dim" },
        edgeStates: { e1: "done", e1r: "dim", e2: "active", e3: "dim", e4: "dim", e5: "dim" },
        token: "B",
        badge: "A → B (2) → C (3)",
      },
      {
        phaseKind: "continue",
        title: "Pokračuj po šípkach k poslednému vrcholu",
        explain:
          "Z C ideš jedinou zostávajúcou šípkou do nenavštíveného D: C → D (2). Všetky vrcholy sú navštívené.",
        nodeStates: { A: "done", B: "done", C: "done", D: "active" },
        edgeStates: { e1: "done", e1r: "dim", e2: "done", e3: "active", e4: "default", e5: "dim" },
        token: "D",
        badge: "Trasa: A → B → C → D (zatiaľ 7)",
      },
      {
        phaseKind: "end",
        title: "Uzavri návratovou šípkou D → A",
        explain:
          "Posledný krok musí rešpektovať smer späť do štartu: D → A (4). Celková cena orientovaného cyklu je 2 + 3 + 2 + 4 = 11.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e1r: "dim", e2: "done", e3: "done", e4: "done", e5: "dim" },
        token: "A",
        badge: "Hotovo: A→B→C→D→A = 11",
      },
    ],
  },

  dijkstra10: {
    directed: true,
    nodes: [
      { id: "A", x: 54, y: 82 },
      { id: "B", x: 164, y: 36 },
      { id: "C", x: 164, y: 128 },
      { id: "D", x: 282, y: 82 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "A", b: "C", weight: "5" },
      { id: "e3", a: "B", b: "C", weight: "1" },
      { id: "e4", a: "B", b: "D", weight: "6" },
      { id: "e5", a: "C", b: "D", weight: "2" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Štart = 0, ostatné = ∞",
        explain:
          "Nastav d(A) = 0 a ostatným ∞. Zatiaľ nie je uzavretý žiadny vrchol. V každom kole vyberieš neuzavretý vrchol s najmenším d.",
        nodeStates: { A: "active", B: "default", C: "default", D: "default" },
        nodeSub: { A: "d=0", B: "∞", C: "∞", D: "∞" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default" },
        token: "A",
        badge: "Uzavreté: ∅ · Min otvorený: A(0)",
      },
      {
        phaseKind: "loop",
        title: "Uzavri minimum A(0) a relaxuj susedov",
        explain:
          "Uzavri A (zelený). Susedom skús d(A) + váha: d(B) = 0+2 = 2 (< ∞), d(C) = 0+5 = 5 (< ∞). Obe hodnoty zapíš.",
        nodeStates: { A: "done", B: "active", C: "active", D: "default" },
        nodeSub: { A: "0 ✓", B: "d=2", C: "d=5", D: "∞" },
        edgeStates: { e1: "active", e2: "active", e3: "default", e4: "default", e5: "default" },
        token: "A",
        badge: "Relaxácia z A: B→2, C→5",
      },
      {
        phaseKind: "continue",
        title: "Uzavri B(2) — lepšia okľuka prepíše d(C)!",
        explain:
          "Najmenší otvorený je B(2) ⇒ uzavri B. Relaxuj B→C: 2 + 1 = 3 < 5 ⇒ zlepši d(C) na 3! Cez B→D dostane D dočasne 2 + 6 = 8.",
        nodeStates: { A: "done", B: "done", C: "warn", D: "active" },
        nodeSub: { A: "0 ✓", B: "2 ✓", C: "5→3!", D: "d=8" },
        edgeStates: { e1: "done", e2: "dim", e3: "warn", e4: "active", e5: "default" },
        token: "B",
        badge: "Relax B→C: 2+1=3 < 5 (prepíš C!)",
      },
      {
        phaseKind: "end",
        title: "Uzavri C(3) → D(5) · Koniec po uzavretí všetkých",
        explain:
          "Uzavri C(3) a zlepši D cez C→D: 3 + 2 = 5 < 8. Nakoniec uzavri D(5). Až uzavretý vrchol má definitívnu najkratšiu vzdialenosť!",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        nodeSub: { A: "0 ✓", B: "2 ✓", C: "3 ✓", D: "5 ✓" },
        edgeStates: { e1: "done", e2: "dim", e3: "done", e4: "dim", e5: "done" },
        token: "D",
        badge: "Najkratšia cesta A→B→C→D = 5 ✓",
      },
    ],
  },

  cpm10: {
    directed: true,
    nodes: [
      { id: "S", x: 46, y: 82, label: "S" },
      { id: "A", x: 170, y: 36, label: "A(3)" },
      { id: "B", x: 130, y: 126, label: "B(2)" },
      { id: "C", x: 216, y: 126, label: "C(4)" },
      { id: "E", x: 294, y: 82, label: "E" },
    ],
    edges: [
      { id: "e1", a: "S", b: "A" },
      { id: "e2", a: "A", b: "E" },
      { id: "e3", a: "S", b: "B" },
      { id: "e4", a: "B", b: "C" },
      { id: "e5", a: "C", b: "E" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Spätný prechod: začni od konca E",
        explain:
          "V CPM rátame ct(v) od konca PROTI šípkam. Koncový vrchol E má nulové trvanie ⇒ ct(E) = 0.",
        nodeStates: { S: "default", A: "default", B: "default", C: "default", E: "active" },
        nodeSub: { E: "ct=0" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default" },
        token: "E",
        badge: "Štart od konca: ct(E) = 0",
      },
      {
        phaseKind: "loop",
        title: "Rátaj ct(v) = pt(v) + max ct(následníkov)",
        explain:
          "Postupuj proti šípkam: ct(A) = 3 + 0 = 3, ct(C) = 4 + 0 = 4 a z C do B: ct(B) = 2 + 4 = 6.",
        nodeStates: { S: "default", A: "done", B: "active", C: "done", E: "done" },
        nodeSub: { A: "ct=3", B: "ct=6", C: "ct=4", E: "ct=0" },
        edgeStates: { e1: "default", e2: "done", e3: "default", e4: "active", e5: "done" },
        token: "B",
        badge: "ct(A)=3 · ct(C)=4 · ct(B)=2+4=6",
      },
      {
        phaseKind: "continue",
        title: "Pri vetvení vyber vždy MAXIMUM",
        explain:
          "Z vrcholu S vedú šípky do A (ct=3) a B (ct=6). Pri vetvení vyber najväčšie ct: max(3, 6) = 6 ⇒ ct(S) = 0 + 6 = 6.",
        nodeStates: { S: "active", A: "dim", B: "warn", C: "done", E: "done" },
        nodeSub: { S: "ct=6", A: "3", B: "6 (MAX)", C: "4", E: "0" },
        edgeStates: { e1: "dim", e2: "dim", e3: "warn", e4: "done", e5: "done" },
        token: "S",
        badge: "ct(S) = max(3, 6) = 6",
      },
      {
        phaseKind: "end",
        title: "Kritická cesta = sleduj najväčšie ct(v)",
        explain:
          "Choď zo S vždy do následníka s najväčším ct: S → B → C → E (dĺžka 6). Pre 2 CPU platí dolná hranica OPT ≥ max(6, ⌈9/2⌉) = 6.",
        nodeStates: { S: "done", A: "dim", B: "done", C: "done", E: "done" },
        nodeSub: { S: "6", B: "6", C: "4", E: "0" },
        edgeStates: { e1: "dim", e2: "dim", e3: "done", e4: "done", e5: "done" },
        badge: "Kritická cesta: S→B→C→E (6)",
      },
    ],
  },

  /* ========================================================================
     CVIČENIE 11 — Stromy, MST, DFS a BFS
     ======================================================================== */
  trees11: {
    nodes: [
      { id: "A", x: 76, y: 42 },
      { id: "B", x: 170, y: 82 },
      { id: "C", x: 266, y: 42 },
      { id: "D", x: 170, y: 136 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "B", b: "C" },
      { id: "e3", a: "B", b: "D" },
      { id: "e4", a: "A", b: "C", dashed: true },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Najprv skontroluj cykly (Les)",
        explain:
          "Má graf nejaký cyklus? Nie ⇒ je acyklický. Každý acyklický graf je Les (aj keď má len 1 komponent!).",
        nodeStates: { A: "active", B: "active", C: "active", D: "active" },
        edgeStates: { e1: "active", e2: "active", e3: "active", e4: "hidden" },
        badge: "Bez cyklov ⇒ Les ✓",
      },
      {
        phaseKind: "loop",
        title: "Skontroluj súvislosť (Sieť + Les = Strom)",
        explain:
          "Všetky vrcholy sú v 1 komponente (Sieť) a bez cyklov ⇒ je to Strom! Pre strom s n = 4 vrcholmi platí presne |E| = n − 1 = 3.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "hidden" },
        badge: "Spojitý + acyklický = Strom (|E|=n−1)",
      },
      {
        phaseKind: "continue",
        title: "Listy = vrcholy stupňa 1",
        explain:
          "Spočítaj vrcholy, z ktorých vychádza práve jedna hrana: A, C a D majú stupeň 1 (3 listy), vrchol B má stupeň 3.",
        nodeStates: { A: "active", B: "default", C: "active", D: "active" },
        nodeSub: { A: "list", B: "deg 3", C: "list", D: "list" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "hidden" },
        badge: "Listy (deg = 1): A, C, D",
      },
      {
        phaseKind: "end",
        title: "Chyták: hrana navyše = cyklus!",
        explain:
          "Pridaním jedinej hrany A–C vznikne cyklus A–B–C–A ⇒ už to nie je strom ani les. Odobratím hrany sa strom naopak rozpadne.",
        nodeStates: { A: "warn", B: "warn", C: "warn", D: "dim" },
        edgeStates: { e1: "warn", e2: "warn", e3: "dim", e4: "warn" },
        edgeLabels: { e4: "cyklus!" },
        badge: "+1 hrana ⇒ cyklus (nie je strom ✗)",
      },
    ],
  },

  kruskal11: {
    nodes: [
      { id: "A", x: 76, y: 42 },
      { id: "B", x: 180, y: 36 },
      { id: "C", x: 162, y: 128 },
      { id: "D", x: 274, y: 92 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "1" },
      { id: "e2", a: "B", b: "C", weight: "2" },
      { id: "e3", a: "A", b: "C", weight: "3" },
      { id: "e4", a: "C", b: "D", weight: "4" },
      { id: "e5", a: "B", b: "D", weight: "5" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Zoraď všetky hrany od najlacnejšej",
        explain:
          "Zoradenie: A–B(1), B–C(2), A–C(3), C–D(4), B–D(5). Začni pridaním najlacnejšej hrany celého grafu: A–B (1).",
        nodeStates: { A: "active", B: "active", C: "default", D: "default" },
        edgeStates: { e1: "active", e2: "default", e3: "default", e4: "default", e5: "default" },
        badge: "Hrany v kostre: 1 / 3 (A–B)",
      },
      {
        phaseKind: "loop",
        title: "Pridaj ďalšiu najlacnejšiu bez cyklu",
        explain:
          "Ďalšia najlacnejšia je B–C (2). Nevytvára cyklus ⇒ pridaj ju! (Na rozdiel od TSP tu vrcholy smú mať aj stupeň 3+.)",
        nodeStates: { A: "done", B: "done", C: "active", D: "default" },
        edgeStates: { e1: "done", e2: "active", e3: "default", e4: "default", e5: "default" },
        badge: "Hrany v kostre: 2 / 3 (+ B–C)",
      },
      {
        phaseKind: "continue",
        title: "Tvorila by cyklus? Preskoč ju!",
        explain:
          "Hrana A–C (3) by s A–B a B–C uzavrela cyklus ⇒ PRESKOČ! Vezmi ďalšiu najlacnejšiu bez cyklu: C–D (4).",
        nodeStates: { A: "done", B: "done", C: "done", D: "active" },
        edgeStates: { e1: "done", e2: "done", e3: "warn", e4: "active", e5: "dim" },
        edgeLabels: { e3: "3 ✗" },
        badge: "A–C (3) cyklus ✗ → pridaj C–D (4)",
      },
      {
        phaseKind: "end",
        title: "Koniec pri presne n − 1 hranách",
        explain:
          "Máme 4 − 1 = 3 hrany a všetky vrcholy sú spojené. Zvyšné hrany (B–D) už netestuj — minimálna kostra má váhu 1 + 2 + 4 = 7.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "done", e3: "dim", e4: "done", e5: "dim" },
        badge: "Hotovo: 3 hrany (n−1) · MST = 7",
      },
    ],
  },

  prim11: {
    nodes: [
      { id: "A", x: 64, y: 82 },
      { id: "B", x: 168, y: 36 },
      { id: "C", x: 168, y: 128 },
      { id: "D", x: 276, y: 82 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B", weight: "2" },
      { id: "e2", a: "A", b: "C", weight: "5" },
      { id: "e3", a: "B", b: "C", weight: "1" },
      { id: "e4", a: "B", b: "D", weight: "4" },
      { id: "e5", a: "C", b: "D", weight: "3" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Začni so stromom T = {štart}",
        explain:
          "Vlož do stromu len štart A. Kandidátmi sú všetky hrany zo stromu VON (tu A–B za 2 a A–C za 5).",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim" },
        nodeSub: { A: "v T" },
        edgeStates: { e1: "active", e2: "active", e3: "dim", e4: "dim", e5: "dim" },
        token: "A",
        badge: "T = {A} · Najlacnejšia von: A–B (2)",
      },
      {
        phaseKind: "loop",
        title: "Pridaj najlacnejšiu hranu zo stromu von",
        explain:
          "Pridáme A–B (2) ⇒ T = {A, B}. Teraz sú kandidátmi hrany z A aj z B do {C, D}: B–C (1), B–D (4), A–C (5).",
        nodeStates: { A: "done", B: "done", C: "default", D: "default" },
        nodeSub: { A: "v T", B: "v T" },
        edgeStates: { e1: "done", e2: "default", e3: "active", e4: "default", e5: "dim" },
        token: "B",
        badge: "T = {A, B} · Najlacnejšia von: B–C (1)",
      },
      {
        phaseKind: "continue",
        title: "Rozširuj z ĽUBOVOĽNÉHO vrcholu v T",
        explain:
          "Pridáme B–C (1) ⇒ T = {A, B, C}. Hranu A–C (5) už ignoruj (oba konce sú v T!). Von do D vedie C–D (3) < B–D (4).",
        nodeStates: { A: "done", B: "done", C: "done", D: "active" },
        nodeSub: { A: "v T", B: "v T", C: "v T" },
        edgeStates: { e1: "done", e2: "warn", e3: "done", e4: "default", e5: "active" },
        edgeLabels: { e2: "v T ✗" },
        token: "C",
        badge: "T = {A,B,C} · Vyber C–D (3)",
      },
      {
        phaseKind: "end",
        title: "Koniec, keď T obsahuje všetkých n vrcholov",
        explain:
          "Pridaním C–D (3) sú v strome všetky 4 vrcholy (3 hrany). Minimálna kostra má váhu 2 + 1 + 3 = 6.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done" },
        edgeStates: { e1: "done", e2: "dim", e3: "done", e4: "dim", e5: "done" },
        token: "D",
        badge: "Hotovo: T = {A,B,C,D} · MST = 6",
      },
    ],
  },

  dfs11: {
    nodes: [
      { id: "A", x: 170, y: 30 },
      { id: "B", x: 102, y: 82 },
      { id: "C", x: 238, y: 82 },
      { id: "D", x: 66, y: 134 },
      { id: "E", x: 274, y: 134 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "A", b: "C" },
      { id: "e3", a: "B", b: "D" },
      { id: "e4", a: "C", b: "E" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Štart A na vrchol zásobníka (LIFO)",
        explain:
          "Označ A ako navštívený a vlož ho na zásobník. Z A máš susedov B a C — podľa abecedy vyberáš najprv B.",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim", E: "dim" },
        nodeSub: { A: "#1" },
        edgeStates: { e1: "active", e2: "default", e3: "dim", e4: "dim" },
        token: "A",
        badge: "Zásobník: [A] · Poradie: A",
      },
      {
        phaseKind: "loop",
        title: "Choď okamžite do hĺbky po prvej vetve",
        explain:
          "Vstúpiš do B a hneď pokračuješ z B (nie do C!) až na dno vetvy do D. Zásobník rastie: [A, B, D].",
        nodeStates: { A: "done", B: "done", C: "default", D: "active", E: "dim" },
        nodeSub: { A: "#1", B: "#2", D: "#3" },
        edgeStates: { e1: "done", e2: "dim", e3: "active", e4: "dim" },
        token: "D",
        badge: "Zásobník: [A, B, D] · Do hĺbky!",
      },
      {
        phaseKind: "continue",
        title: "Slepá ulička ⇒ Backtracking po zásobníku",
        explain:
          "Vrchol D ani B nemajú voľného suseda ⇒ vyhadzuj ich zo zásobníka a vráť sa späť k najbližšiemu predkovi s voľným susedom (A).",
        nodeStates: { A: "active", B: "dim", C: "default", D: "dim", E: "dim" },
        nodeSub: { A: "späť!" },
        edgeStates: { e1: "used", e2: "active", e3: "used", e4: "default" },
        token: "A",
        badge: "Pop D, Pop B → späť v A → C",
      },
      {
        phaseKind: "end",
        title: "Preskúmaj zvyšnú vetvu do konca",
        explain:
          "Z A prejdi do hĺbky vetvu C → E. Všetky vrcholy sú navštívené v DFS poradí: A, B, D, C, E.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done", E: "done" },
        nodeSub: { A: "#1", B: "#2", D: "#3", C: "#4", E: "#5" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done" },
        token: "E",
        badge: "DFS hotovo: A → B → D → C → E",
      },
    ],
  },

  bfs11: {
    nodes: [
      { id: "A", x: 170, y: 30 },
      { id: "B", x: 102, y: 82 },
      { id: "C", x: 238, y: 82 },
      { id: "D", x: 66, y: 134 },
      { id: "E", x: 274, y: 134 },
    ],
    edges: [
      { id: "e1", a: "A", b: "B" },
      { id: "e2", a: "A", b: "C" },
      { id: "e3", a: "B", b: "D" },
      { id: "e4", a: "C", b: "E" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Štart A do radu (FIFO), úroveň 0",
        explain:
          "Označ A (úroveň 0) a zaraď ho do radu. BFS spracováva vrcholy vždy spredu radu — po celých úrovniach.",
        nodeStates: { A: "active", B: "default", C: "default", D: "dim", E: "dim" },
        nodeSub: { A: "L0" },
        edgeStates: { e1: "default", e2: "default", e3: "dim", e4: "dim" },
        token: "A",
        badge: "Rad: [A] · Úroveň 0",
      },
      {
        phaseKind: "loop",
        title: "Navštív VŠETKÝCH susedov vrcholu spredu",
        explain:
          "Z A postupne (abecedne) navštív B aj C a zaraď ich na koniec radu (úroveň 1). Nechoď hneď do D! Vyhoď A z radu.",
        nodeStates: { A: "done", B: "active", C: "active", D: "dim", E: "dim" },
        nodeSub: { A: "L0", B: "L1", C: "L1" },
        edgeStates: { e1: "active", e2: "active", e3: "dim", e4: "dim" },
        token: "C",
        badge: "Rad: [B, C] · Úroveň 1 hotová",
      },
      {
        phaseKind: "continue",
        title: "Zober ďalší vrchol spredu radu (B)",
        explain:
          "Vpredu radu čaká B — navštív jeho suseda D (úroveň 2), zaraď D na koniec radu a vyhoď B. Teraz čaká C.",
        nodeStates: { A: "done", B: "done", C: "active", D: "active", E: "default" },
        nodeSub: { A: "L0", B: "L1", C: "L1", D: "L2" },
        edgeStates: { e1: "done", e2: "done", e3: "active", e4: "default" },
        token: "D",
        badge: "Rad: [C, D] · Ďalší spredu je C",
      },
      {
        phaseKind: "end",
        title: "Dokonči úroveň 2 (C → E)",
        explain:
          "Spracuj C → navštív E (úroveň 2). Všetky vrcholy sú navštívené v BFS poradí po vrstvách: A, B, C, D, E.",
        nodeStates: { A: "done", B: "done", C: "done", D: "done", E: "done" },
        nodeSub: { A: "#1", B: "#2", C: "#3", D: "#4", E: "#5" },
        edgeStates: { e1: "done", e2: "done", e3: "done", e4: "done" },
        token: "E",
        badge: "BFS hotovo: A → B → C → D → E",
      },
    ],
  },

  /* ========================================================================
     DÚ 10 & 11 — Toky v sieťach a párovanie
     ======================================================================== */
  flow12: {
    directed: true,
    nodes: [
      { id: "S", x: 52, y: 82 },
      { id: "A", x: 170, y: 34 },
      { id: "B", x: 170, y: 130 },
      { id: "T", x: 288, y: 82 },
    ],
    edges: [
      { id: "e1", a: "S", b: "A", weight: "0/3" },
      { id: "e2", a: "S", b: "B", weight: "0/2" },
      { id: "e3", a: "A", b: "B", weight: "0/1" },
      { id: "e4", a: "A", b: "T", weight: "0/2" },
      { id: "e5", a: "B", b: "T", weight: "0/3" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Začni s nulovým tokom (0 / kapacita)",
        explain:
          "Každá šípka zobrazuje tok / kapacitu. Cieľom je opakovane hľadať zlepšujúcu cestu zo zdroja S do stoku T s voľnou kapacitou.",
        nodeStates: { S: "active", A: "default", B: "default", T: "default" },
        edgeStates: { e1: "default", e2: "default", e3: "default", e4: "default", e5: "default" },
        token: "S",
        badge: "Aktuálny tok = 0",
      },
      {
        phaseKind: "loop",
        title: "Nájdi cestu S → T a jej úzke hrdlo Δ",
        explain:
          "Cesta S → A → T má voľné kapacity 3 a 2 ⇒ úzke hrdlo Δ = min(3, 2) = 2. Pripočítaj +2 všetkým jej dopredným hranám.",
        nodeStates: { S: "active", A: "active", B: "dim", T: "active" },
        edgeStates: { e1: "active", e2: "dim", e3: "dim", e4: "done", e5: "dim" },
        edgeLabels: { e1: "2/3", e4: "2/2" },
        token: "T",
        badge: "S→A→T: Δ = min(3,2) = +2 · Tok = 2",
      },
      {
        phaseKind: "continue",
        title: "Hľadaj ďalšie cesty (aj odbočkou či spätne)",
        explain:
          "Pošli +2 cez S→B→T a ešte +1 cez voľnú kapacitu S→A→B→T (keby treba, smieš znížiť tok aj po spätnej hrane). Tok stúpne na 5.",
        nodeStates: { S: "active", A: "active", B: "active", T: "active" },
        edgeStates: { e1: "done", e2: "done", e3: "active", e4: "done", e5: "done" },
        edgeLabels: { e1: "3/3", e2: "2/2", e3: "1/1", e4: "2/2", e5: "3/3" },
        token: "B",
        badge: "+2 (S→B→T) a +1 (S→A→B→T) ⇒ Tok = 5",
      },
      {
        phaseKind: "end",
        title: "Žiadna voľná cesta ⇒ Max-Flow = Min-Cut",
        explain:
          "Zo S už nevedie žiadna nenasytená cesta k T. Hrany opúšťajúce dosiahnuteľnú časť {S} tvoria minimálny rez: 3 + 2 = 5 = Max Flow!",
        nodeStates: { S: "warn", A: "done", B: "done", T: "done" },
        edgeStates: { e1: "warn", e2: "warn", e3: "done", e4: "done", e5: "done" },
        edgeLabels: { e1: "3/3", e2: "2/2", e3: "1/1", e4: "2/2", e5: "3/3" },
        cutLine: { x1: 108, y1: 14, x2: 108, y2: 150 },
        badge: "Min-Cut ({S} | zvyšok) = 3 + 2 = 5 ✓",
      },
    ],
  },

  matching12: {
    nodes: [
      { id: "A", x: 96, y: 44 },
      { id: "B", x: 96, y: 122 },
      { id: "1", x: 244, y: 44 },
      { id: "2", x: 244, y: 122 },
    ],
    edges: [
      { id: "e1", a: "A", b: "1" },
      { id: "e2", a: "A", b: "2" },
      { id: "e3", a: "B", b: "1" },
    ],
    steps: [
      {
        phaseKind: "start",
        title: "Párovanie M: max 1 hrana na vrchol",
        explain:
          "Máme počiatočné párovanie M = {A–1} (zelená). Vrcholy B a 2 ostali voľné (nespárované) — skúsime párovanie zväčšiť.",
        nodeStates: { A: "done", 1: "done", B: "warn", 2: "warn" },
        nodeSub: { B: "voľný", 2: "voľný" },
        edgeStates: { e1: "done", e2: "default", e3: "default" },
        badge: "M = {A–1} · |M| = 1",
      },
      {
        phaseKind: "loop",
        title: "Nájdi augmentujúcu (striedavú) cestu",
        explain:
          "Vyraz z voľného B po striedavých hranách (mimo M → v M → mimo M) až do voľného 2: cesta B – 1 == A – 2.",
        nodeStates: { B: "active", 1: "active", A: "active", 2: "active" },
        edgeStates: { e1: "warn", e2: "active", e3: "active" },
        edgeLabels: { e3: "mimo", e1: "v M", e2: "mimo" },
        token: "2",
        badge: "Augmentujúca cesta: B – 1 == A – 2",
      },
      {
        phaseKind: "continue",
        title: "Prehoď hrany pozdĺž cesty (|M| + 1)",
        explain:
          "Hranu v M (A–1) vyhoď a hrany mimo M (B–1, A–2) pridaj do párovania! Počet spárovaných hrán stúpne z 1 na 2.",
        nodeStates: { A: "done", B: "done", 1: "done", 2: "done" },
        edgeStates: { e1: "dim", e2: "done", e3: "done" },
        badge: "Nové M = {B–1, A–2} · |M| = 2",
      },
      {
        phaseKind: "end",
        title: "Žiadna augmentujúca cesta = maximum",
        explain:
          "Žiadny voľný vrchol neostal ⇒ neexistuje augmentujúca cesta (Bergeho veta). Párovanie je maximálne a navyše dokonalé (2·|M| = |V|).",
        nodeStates: { A: "done", B: "done", 1: "done", 2: "done" },
        edgeStates: { e1: "dim", e2: "done", e3: "done" },
        badge: "Maximálne aj dokonalé ✓ (|M| = 2)",
      },
    ],
  },
};
