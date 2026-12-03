// Stručná a k pointe teória ADM — všetky kľúčové pojmy navzájom prepojené (linky medzi sebou)

export const GLOSSARY_CATEGORIES = [
  { id: "basics", label: "Základy a typy grafov", shortLabel: "Základy" },
  { id: "walks", label: "Prechádzky, Euler a Hamilton", shortLabel: "Prechádzky" },
  { id: "trees", label: "Stromy a minimálne kostry", shortLabel: "Stromy" },
  { id: "search", label: "Prehľadávanie a najkratšie cesty", shortLabel: "Hľadanie" },
  { id: "networks", label: "CPM, toky a párovanie", shortLabel: "CPM & toky" },
];

export const glossaryTerms = [
  // =========================================================================
  // ZÁKLADY A TYPY GRAFOV
  // =========================================================================
  {
    id: "jednoduchy-graf",
    category: "basics",
    title: "Jednoduchý graf",
    shortTitle: "Jednoduchý graf",
    summary:
      "Neorientovaný graf bez slučiek a bez viacnásobných (paralelných) hrán medzi tou istou dvojicou vrcholov.",
    points: [
      "Medzi dvoma rôznymi vrcholmi vedie najviac jedna hrana.",
      "Maximálny stupeň vrcholu v jednoduchom grafe s n vrcholmi je n − 1.",
      "Maximálny počet hrán v jednoduchom grafe je n(n − 1) / 2 (dosahuje ho úplný graf Kₙ).",
      "Ak z multigrafu odstránime všetky slučky a duplicitné hrany, dostaneme jednoduchý graf.",
    ],
    example:
      "Trojuholník A–B–C–A je jednoduchý graf. Ak pridáme druhú hranu A–B alebo slučku A–A, už je to multigraf.",
    related: ["multigraf", "uplny-graf", "stupen-vrcholu", "digraf"],
    patterns: [
      "jednoduchý graf",
      "jednoduchého grafu",
      "jednoduchom grafe",
      "jednoduché grafy",
      "simple graph",
    ],
  },
  {
    id: "multigraf",
    category: "basics",
    title: "Multigraf",
    shortTitle: "Multigraf",
    summary:
      "Graf, ktorý smie obsahovať viacnásobné (paralelné) hrany medzi rovnakou dvojicou vrcholov a prípadne aj slučky.",
    points: [
      "Počet hrán v multigrafe nie je zhora ohraničený číslom n(n − 1) / 2 — medzi dvoma vrcholmi môže byť ľubovoľne veľa hrán.",
      "Stupeň vrcholu je úplne jednoznačne definovaný: každá paralelná hrana pridá +1, každá slučka +2.",
      "Vzniká prirodzene napríklad pri eulerizácii grafu duplikovaním existujúcich hrán.",
    ],
    example:
      "Dve mestá spojené dvoma rôznymi cestami tvoria multigraf na 2 vrcholoch s 2 hranami (oba vrcholy majú stupeň 2).",
    related: ["jednoduchy-graf", "stupen-vrcholu", "eulerizacia"],
    patterns: [
      "multigrafe",
      "multigrafu",
      "multigrafy",
      "multigraf",
      "viacnásobné hrany",
      "viacnásobných hrán",
      "slučky",
      "slučiek",
    ],
  },
  {
    id: "digraf",
    category: "basics",
    title: "Orientovaný graf (digraf)",
    shortTitle: "Digraf",
    summary:
      "Graf, v ktorom má každá hrana pevne určený smer (šípku u → v), nazývaný aj orientovaná hrana / oblúk.",
    points: [
      "Hrana u → v je odlišná od hrany v → u — matica váh nemusí byť symetrická.",
      "Každý vrchol má vstupný stupeň deg⁻(v) a výstupný stupeň deg⁺(v).",
      "Pre každý digraf platí ∑deg⁺(v) = ∑deg⁻(v) = |E|.",
      "Každý konečný jednoduchý neorientovaný graf možno zmeniť na digraf priradením smeru každej hrane.",
    ],
    example:
      "Jednosmerná sieť ulíc alebo graf závislostí úloh v projekte (DAG).",
    related: ["stupen-vrcholu", "suvislost", "eulerovsky", "cpm", "max-flow"],
    patterns: [
      "orientovaný graf",
      "orientovaného grafu",
      "orientovanom grafe",
      "orientovaných grafoch",
      "digrafu",
      "digrafy",
      "digraf",
    ],
  },
  {
    id: "stupen-vrcholu",
    category: "basics",
    title: "Stupeň vrcholu (deg, deg⁻, deg⁺)",
    shortTitle: "Stupeň vrcholu",
    summary:
      "Počet koncov hrán pripojených k vrcholu; v digrafe sa delí na vstupný deg⁻(v) a výstupný deg⁺(v).",
    points: [
      "Veta o podávaní rúk (neorientovaný graf): ∑deg(v) = 2|E|, preto je počet vrcholov nepárneho stupňa vždy párny.",
      "Slučka pridáva k stupňu vrcholu +2 (má v ňom oba konce).",
      "V digrafe platí presne ∑deg⁻(v) = ∑deg⁺(v) = |E|.",
      "Izolovaný vrchol má stupeň 0; list stromu má stupeň 1.",
    ],
    example:
      "V grafe C₄ má každý vrchol stupeň 2, súčet stupňov je 8 = 2 × 4 hrany.",
    related: ["digraf", "multigraf", "eulerovsky", "strom-les"],
    patterns: [
      "výstupných stupňov",
      "vstupných stupňov",
      "výstupnému stupňu",
      "vstupný stupeň",
      "nepárneho stupňa",
      "nepárnym stupňom",
      "nepárny stupeň",
      "maximálny stupeň",
      "stupeň vrcholu",
      "deg⁻",
      "deg⁺",
    ],
  },
  {
    id: "uplny-graf",
    category: "basics",
    title: "Úplný (kompletný) graf Kₙ",
    shortTitle: "Úplný graf Kₙ",
    summary:
      "Jednoduchý graf s n vrcholmi, v ktorom je každá dvojica rôznych vrcholov spojená hranou.",
    points: [
      "Počet hrán je presne n(n − 1) / 2.",
      "Každý vrchol má stupeň n − 1.",
      "Maximálny počet hrán v nesúvislom jednoduchom grafe na n vrcholoch je (n − 1)(n − 2) / 2 (graf Kₙ₋₁ + 1 izolovaný vrchol).",
      "Počet rôznych Hamiltonovských cyklov v Kₙ (bez smeru a štartu) je (n − 1)! / 2.",
    ],
    example: "K₄ má 4·3 / 2 = 6 hrán; K₅ má 5·4 / 2 = 10 hrán.",
    related: ["jednoduchy-graf", "suvislost", "hamiltonovsky", "tsp"],
    patterns: ["úplný graf", "kompletný graf", "Kₙ", "K_n"],
  },
  {
    id: "bipartitny-graf",
    category: "basics",
    title: "Bipartitný graf",
    shortTitle: "Bipartitný graf",
    summary:
      "Graf, ktorého vrcholy možno rozdeliť do dvoch disjunktných skupín (partícií) U a W tak, že každá hrana vedie iba medzi U a W.",
    points: [
      "Graf je bipartitný práve vtedy, keď neobsahuje žiadny cyklus nepárnej dĺžky (platí aj pre digrafy bez ohľadu na orientáciu hrán).",
      "Ekvivalentne: vrcholy sa dajú zafarbiť 2 farbami tak, že susedné vrcholy majú vždy rôznu farbu.",
      "Každý strom a každý les je bipartitný.",
      "Kompletný bipartitný graf Kₘ,ₙ má presne m · n hrán.",
    ],
    example:
      "Štvoruholník C₄ je bipartitný, trojuholník C₃ nie (obsahuje cyklus dĺžky 3).",
    related: ["cyklus-okruh", "parovanie", "strom-les"],
    patterns: [
      "bipartitný",
      "bipartitnom",
      "bipartitného",
      "bipartitných",
      "bipartitnosť",
    ],
  },
  {
    id: "suvislost",
    category: "basics",
    title: "Súvislosť a komponenty súvislosti",
    shortTitle: "Súvislosť",
    summary:
      "Graf je súvislý, ak medzi každými dvoma vrcholmi existuje cesta; komponent súvislosti je maximálny súvislý podgraf.",
    points: [
      "Všetky komponenty súvislosti nájde efektívne DFS aj BFS v čase O(V + E).",
      "Silne súvislý digraf má orientovanú cestu z každého vrcholu do každého iného vrcholu v smere šípok.",
      "Nesúvislý graf zložený z viacerých kópií s hranami nemôže mať jediný Eulerov okruh ani kostru (má len kostrový les).",
      "Maximálny počet hrán v nesúvislom jednoduchom grafe je (n − 1)(n − 2) / 2.",
    ],
    example:
      "Dva oddelené trojuholníky tvoria 2 komponenty súvislosti — graf nie je súvislý.",
    related: ["most", "dfs", "bfs", "strom-les", "kostra-mst", "eulerovsky"],
    patterns: [
      "silne súvislý",
      "komponenty súvislosti",
      "komponentov súvislosti",
      "connected components",
      "nesúvislom grafe",
      "nesúvislý graf",
      "súvislom grafe",
      "súvislý graf",
      "súvislý",
      "súvislom",
    ],
  },
  {
    id: "most",
    category: "basics",
    title: "Most (cut edge) a artikulácia",
    shortTitle: "Most",
    summary:
      "Most je hrana, ktorej odstránenie zvýši počet komponentov súvislosti (rozpojí súvislý graf).",
    points: [
      "Odstránenie mosta zo súvislého grafu vždy rozdelí graf na 2 komponenty.",
      "Hrana je mostom práve vtedy, keď neleží na žiadnom cykle.",
      "V strome je každá jedna hrana mostom.",
      "Artikulácia (cut vertex) je vrchol, ktorého odstránenie rozpojí graf — graf s artikuláciou nemôže byť Hamiltonovský.",
    ],
    example:
      "Vo Fleuryho algoritme smieš prejsť po moste zvyšného grafu iba vtedy, keď už nemáš inú hranu.",
    related: ["suvislost", "strom-les", "cyklus-okruh", "eulerovsky", "hamiltonovsky"],
    patterns: ["odstránenie mosta", "cut edge", "bridge", "mosta", "mosty", "most", "artikulácia"],
  },

  // =========================================================================
  // PRECHÁDZKY, EULER A HAMILTON
  // =========================================================================
  {
    id: "sled",
    category: "walks",
    title: "Sled / Prechádzka (walk)",
    shortTitle: "Sled (walk)",
    summary:
      "Najvoľnejšia postupnosť vrcholov a hrán v grafe — smú sa opakovať vrcholy aj hrany.",
    points: [
      "Jediná podmienka: každé dva susedné vrcholy v postupnosti musia byť spojené hranou grafu.",
      "Cena sledu je súčet váh všetkých prejdených hrán (opakovaná hrana sa počíta znova).",
      "Hierarchia (od najprísnejšieho): Cesta ⊂ Ťah ⊂ Sled.",
    ],
    example: "A → B → A → B je platný sled, ale nie je to ťah ani cesta.",
    related: ["tah", "cesta", "cyklus-okruh"],
    patterns: ["prechádzka (walk)", "prechádzka", "sled", "walk"],
  },
  {
    id: "tah",
    category: "walks",
    title: "Ťah (trail)",
    shortTitle: "Ťah (trail)",
    summary:
      "Sled, v ktorom sa nesmie opakovať žiadna hrana, ale vrcholy sa opakovať môžu.",
    points: [
      "Každá cesta je ťahom, ale NIE každý ťah je cestou (v ťahu sa smie vrchol zopakovať).",
      "Uzavretý ťah (začína a končí v tom istom vrchole bez opakovania hrán) sa nazýva okruh (circuit).",
      "Eulerovský ťah prejde každú hranu grafu práve raz — presne preto sa vrcholy môžu opakovať.",
    ],
    example:
      "Osmička A–B–C–A–D–E–A je uzavretý ťah (okruh): vrchol A sa opakuje, ale žiadna hrana nie.",
    related: ["sled", "cesta", "cyklus-okruh", "eulerovsky"],
    patterns: ["ťah (trail)", "ťahu", "ťah", "trail"],
  },
  {
    id: "cesta",
    category: "walks",
    title: "Cesta (path)",
    shortTitle: "Cesta (path)",
    summary:
      "Postupnosť vrcholov a hrán, v ktorej sa neopakuje žiaden vrchol ani žiadna hrana.",
    points: [
      "Cesta s k vrcholmi má presne k − 1 hrán.",
      "Každá cesta je zároveň ťahom aj sledom (opačne to neplatí).",
      "Pozor na terminológiu v anglických testoch: „Eulerian path“ často označuje otvorený Eulerovský ťah (kde sa vrcholy opakovať smú!).",
    ],
    example: "A–B–C–D má 4 vrcholy a presne 3 hrany.",
    related: ["tah", "sled", "cyklus-okruh", "strom-les"],
    patterns: ["cesta (path)", "najkratšiu cestu", "najkratšia cesta", "cesta s k", "cesta", "cestu", "path"],
  },
  {
    id: "cyklus-okruh",
    category: "walks",
    title: "Cyklus a okruh (cycle & circuit)",
    shortTitle: "Cyklus / Okruh",
    summary:
      "Okruh je uzavretý ťah (hrany sa neopakujú); jednoduchý cyklus navyše neopakuje vnútorné vrcholy.",
    points: [
      "Acyklický graf neobsahuje žiaden cyklus (je to les; ak je aj súvislý, je to strom).",
      "Bipartitný graf neobsahuje cyklus nepárnej dĺžky.",
      "DFS prirodzene deteguje cykly pomocou spätných hrán (back-edges).",
    ],
    example:
      "Trojuholník A–B–C–A je cyklus dĺžky 3 (aj okruh). Osmička je okruh, ale skladá sa z dvoch cyklov.",
    related: ["tah", "cesta", "strom-les", "bipartitny-graf", "dfs"],
    patterns: ["uzatvára cyklus", "žiadny cyklus", "cyklus", "okruhom", "okruh"],
  },
  {
    id: "eulerovsky",
    category: "walks",
    title: "Eulerovský graf, okruh a cesta",
    shortTitle: "Eulerovský graf",
    summary:
      "Eulerov okruh prejde všetky hrany grafu práve raz a vráti sa do štartu; Eulerovská cesta (ťah) nekončí v štarte.",
    points: [
      "Neorientovaný súvislý graf má Eulerov okruh ⇔ všetky vrcholy majú párny stupeň (0 nepárnych).",
      "Neorientovaný súvislý graf má otvorenú Eulerovskú cestu (nie okruh) ⇔ má presne 2 vrcholy nepárneho stupňa (v nich začína a končí).",
      "Každý graf s Eulerovým okruhom má aj Eulerovskú cestu (okruh je jej špeciálny prípad — preto pri 0 nepárnych začína v párnom vrchole).",
      "Digraf má Eulerov okruh ⇔ je silne súvislý a pre každý vrchol platí deg⁻(v) = deg⁺(v).",
      "Eulerovský graf NEMUSÍ byť Hamiltonovský (kontrapríklad: dva trojuholníky spojené v jednom vrchole).",
    ],
    example:
      "Ak má súvislý graf 4 vrcholy nepárneho stupňa, nemá ani Eulerov okruh, ani Eulerovskú cestu.",
    related: ["stupen-vrcholu", "eulerizacia", "tah", "hamiltonovsky", "suvislost"],
    patterns: [
      "Eulerov okruh",
      "Eulerovskú cestu",
      "Eulerovská cesta",
      "Eulerovský",
      "eulerovský",
      "Eulerov",
    ],
  },
  {
    id: "eulerizacia",
    category: "walks",
    title: "Eulerizácia grafu",
    shortTitle: "Eulerizácia",
    summary:
      "Duplikovanie existujúcich hrán súvislého grafu tak, aby všetky vrcholy dostali párny stupeň a vznikol Eulerov okruh.",
    points: [
      "Pri 2k vrcholoch nepárneho stupňa treba duplikovať ASPOŇ k hrán (každá hrana zmení paritu najviac 2 vrcholom).",
      "Pozor na chyták: pri 4 nepárnych vrcholoch nemusia stačiť 2 hrany — ak nie sú susedné, treba duplikovať celé cesty medzi nimi!",
      "Cieľom je minimalizovať celkovú cenu (alebo počet) duplikovaných hrán párovaním nepárnych vrcholov najkratšími cestami.",
    ],
    example:
      "Hviezda K₁,₄ má 4 nepárne vrcholy (listy), ale na eulerizáciu treba duplikovať až 4 hrany (dve cesty dĺžky 2), nie 2.",
    related: ["eulerovsky", "stupen-vrcholu", "multigraf"],
    patterns: ["eulerizáciu", "eulerizácia", "duplikácií", "duplikovať"],
  },
  {
    id: "hamiltonovsky",
    category: "walks",
    title: "Hamiltonovská cesta/cyklus a Dirac",
    shortTitle: "Hamiltonovský",
    summary:
      "Cesta alebo cyklus, ktorý navštívi každý VRCHOL grafu práve raz (na rozdiel od Eulera, ktorý rieši hrany).",
    points: [
      "Neexistuje jednoduchá nutná aj postačujúca podmienka cez stupne (problém je NP-úplný).",
      "Diracova podmienka: ak n ≥ 3 a každý vrchol má deg(v) ≥ n / 2, graf JE Hamiltonovský (postačujúca, NIE nutná — napr. C₅ má deg = 2 < 2.5 a je Hamiltonovský).",
      "Ak má graf artikuláciu alebo vrchol stupňa 1, nemôže mať Hamiltonovský cyklus.",
      "Eulerovskosť a Hamiltonovskosť sú nezávislé vlastnosti — jedna nezaručuje druhú.",
    ],
    example:
      "Cyklus C₅ je Hamiltonovský aj Eulerovský; K₄ je Hamiltonovský, ale nie je Eulerovský (všetky stupne sú 3).",
    related: ["eulerovsky", "most", "tsp", "uplny-graf"],
    patterns: [
      "Hamiltonovský",
      "hamiltonovský",
      "Hamiltonovská",
      "Hamiltonovskú",
      "Diracova",
      "Dirac",
    ],
  },
  {
    id: "tsp",
    category: "walks",
    title: "Obchodný cestujúci (TSP) a heuristiky",
    shortTitle: "TSP heuristiky",
    summary:
      "Hľadanie najlacnejšieho Hamiltonovského cyklu vo váženom úplnom grafe.",
    points: [
      "Brute force skúša všetky (n − 1)! / 2 neorientovaných cyklov — vždy nájde optimum, ale rastie faktoriálne.",
      "Heuristiky (Nearest Neighbor, Cheapest Link, Nearest Insertion) sú rýchle, ale NEZARUČUJÚ globálne optimum.",
      "Cheapest Link na rozdiel od Kruskala kontroluje aj stupeň ≤ 2 (a predčasné uzavretie kratšieho cyklu).",
      "Orientovaný TSP možno od-orientovať zdvojením vrcholov X → X′ s nulovou hranou.",
    ],
    example:
      "Repetitive Nearest Neighbor skúsi NN z každého štartu a vyberie najlepší nájdený cyklus.",
    related: ["hamiltonovsky", "uplny-graf", "kruskal", "digraf"],
    patterns: [
      "Nearest Neighbor",
      "Cheapest Link",
      "Nearest Insertion",
      "Brute Force",
      "obchodného cestujúceho",
      "TSP",
    ],
  },

  // =========================================================================
  // STROMY A MINIMÁLNE KOSTRY
  // =========================================================================
  {
    id: "strom-les",
    category: "trees",
    title: "Strom, les a list",
    shortTitle: "Strom / Les",
    summary:
      "Strom je súvislý acyklický graf; les je ľubovoľný acyklický graf (teda každý strom je zároveň lesom).",
    points: [
      "Pre graf s n vrcholmi sú nasledujúce tvrdenia ekvivalentné: (1) je strom, (2) je súvislý a má n − 1 hrán, (3) je acyklický a má n − 1 hrán.",
      "Pridaním ľubovoľnej hrany do stromu vznikne práve jeden cyklus; odstránením ľubovoľnej hrany sa strom rozpojí (každá hrana je most).",
      "List je vrchol stupňa 1; každý strom s n ≥ 2 má aspoň dva listy.",
    ],
    example:
      "Súvislý graf na 6 vrcholoch s 5 hranami je zaručene strom — nemôže obsahovať cyklus.",
    related: ["kostra-mst", "suvislost", "cyklus-okruh", "most", "bipartitny-graf"],
    patterns: ["stromom", "stromy", "strom", "lesom", "les", "listy", "list"],
  },
  {
    id: "kostra-mst",
    category: "trees",
    title: "Kostra a minimálna kostra (MST)",
    shortTitle: "Kostra (MST)",
    summary:
      "Kostra je podgraf na všetkých n vrcholoch, ktorý je stromom (má presne n − 1 hrán); MST má najmenší súčet váh hrán.",
    points: [
      "MST existuje v súvislom, neorientovanom a váženom grafe (v nesúvislom len minimálny kostrový les).",
      "Záporné váhy hrán MST NEPREKÁŽAJÚ — Kruskal aj Prim fungujú bez zmeny aj pri záporných váhach.",
      "Pripočítanie konštanty C ku všetkým hranám MST NEZMENÍ (každá kostra má n − 1 hrán, takže všetky sa posunú o (n − 1)C).",
      "Ak sú všetky váhy hrán navzájom rôzne, existuje práve jedna unikátna MST.",
    ],
    example:
      "Ak má graf 7 vrcholov, každá jeho kostra má presne 6 hrán.",
    related: ["strom-les", "kruskal", "prim", "suvislost"],
    patterns: [
      "minimálna kostra",
      "minimálnu kostru",
      "spanning tree",
      "kostra",
      "kostru",
      "MST",
    ],
  },
  {
    id: "kruskal",
    category: "trees",
    title: "Kruskalov algoritmus",
    shortTitle: "Kruskal",
    summary:
      "Hladný „edge-based“ algoritmus pre MST: zoradí hrany podľa váhy a pridáva najlacnejšie hrany, ktoré NEUZATVÁRAJÚ cyklus.",
    points: [
      "Pracuje globálne nad všetkými hranami grafu od najlacnejšej po najdrahšiu.",
      "Hranu, ktorá by vytvorila cyklus s už vybranými hranami, vždy zahodí (preskočí).",
      "Končí presne pri n − 1 hranách; stupne vrcholov môžu byť ľubovoľné (strom sa smie vetviť).",
      "Funguje správne aj pre záporné váhy hrán.",
    ],
    example:
      "Medzičasom môže tvoriť viacero oddelených stromov (les), ktoré sa postupne spoja do jednej kostry.",
    related: ["kostra-mst", "prim", "strom-les", "cyklus-okruh"],
    patterns: ["Kruskalov", "Kruskal", "edge-based"],
  },
  {
    id: "prim",
    category: "trees",
    title: "Primov algoritmus",
    shortTitle: "Prim",
    summary:
      "Hladný „vertex-based“ algoritmus pre MST: rastie ako jeden súvislý strom od štartovacieho vrcholu pripájaním najlacnejšej hrany vedúcej von zo stromu.",
    points: [
      "Nie je „edge-based“ v celom grafe — vyberá iba najlacnejšiu hranu na hranici (reze) medzi aktuálnym stromom a nenavštívenými vrcholmi.",
      "Na rozdiel od Nearest Neighbor môže ďalšia hrana vychádzať z ľubovoľného vrcholu už v strome, nielen z posledného.",
      "Pri orientovanom variante (cvičenie 11) berie iba šípky smerujúce zo stromu von.",
    ],
    example:
      "V každom kroku pribudne presne 1 nový vrchol a 1 hrana, takže priebežný výsledok je vždy jeden strom.",
    related: ["kostra-mst", "kruskal", "dijkstra", "strom-les"],
    patterns: ["Primov", "Prim"],
  },

  // =========================================================================
  // PREHĽADÁVANIE A NAJKRATŠIE CESTY
  // =========================================================================
  {
    id: "dfs",
    category: "search",
    title: "Prehľadávanie do hĺbky (DFS) a zásobník",
    shortTitle: "DFS (zásobník)",
    summary:
      "Prehľadávanie grafu, ktoré ide vždy čo najhlbšie po jednej vetve a vracia sa (backtracking) pomocou zásobníka (stack / rekurzia).",
    points: [
      "Používa zásobník (stack, LIFO) alebo rekurziu — NIE frontu.",
      "NEZARUČUJE najkratšiu cestu v neváženom grafe (často nájde dlhšiu vetvu skôr).",
      "Bez sledovania navštívených vrcholov (visited) sa v grafe s cyklom zacyklí do nekonečnej slučky.",
      "Výborné na detekciu cyklov (spätné hrany), topologické triedenie a hľadanie komponentov súvislosti.",
      "Šetrí pamäť oproti BFS v grafov s veľkou šírkou a malou hĺbkou (pamäť O(hĺbka)).",
    ],
    example:
      "V bludisku ideš chodbou až na koniec, a až na slepej uličke sa vrátiš k poslednej križovatke.",
    related: ["bfs", "cyklus-okruh", "suvislost"],
    patterns: [
      "prehľadávanie do hĺbky",
      "zásobníka (stack)",
      "zásobníka",
      "zásobník",
      "stack",
      "DFS",
    ],
  },
  {
    id: "bfs",
    category: "search",
    title: "Prehľadávanie do šírky (BFS) a fronta",
    shortTitle: "BFS (fronta)",
    summary:
      "Prehľadávanie grafu po vrstvách (úrovniach vzdialenosti od štartu) pomocou fronty / radu (queue, FIFO).",
    points: [
      "Používa frontu / rad (queue, FIFO) — NIE zásobník.",
      "Navštevuje vrcholy v neklesajúcom poradí vzdialenosti (počtu hrán) od štartu.",
      "V neváženom grafe je prvá cesta nájdená pomocou BFS zaručene najkratšia.",
      "Rovnako ako DFS nájde všetky komponenty súvislosti v čase O(V + E).",
    ],
    example:
      "Zo štartu A navštívi najprv všetkých susedov vo vzdialenosti 1, až potom vrcholy vo vzdialenosti 2.",
    related: ["dfs", "dijkstra", "suvislost"],
    patterns: [
      "prehľadávanie do šírky",
      "frontu (queue)",
      "fronta",
      "frontu",
      "queue",
      "vrstvy",
      "BFS",
    ],
  },
  {
    id: "dijkstra",
    category: "search",
    title: "Dijkstrov algoritmus",
    shortTitle: "Dijkstra",
    summary:
      "Hladný (greedy) algoritmus na hľadanie najkratších ciest z JEDNÉHO zdroja do všetkých vrcholov v grafe s nezápornými váhami hrán.",
    points: [
      "Základná podmienka: všetky váhy hrán musia byť nezáporné (w ≥ 0). Záporná hrana ho pokazí, aj keď v grafe nie je záporný cyklus!",
      "Je to single-source (z jedného vrcholu), NIE all-pairs algoritmus (pre všetky páry je napr. Floyd-Warshall).",
      "V každom kroku hladne uzavrie (settle) neuzavretý vrchol u s najmenším d(u); po uzavretí sa d(u) už nezmení.",
      "Pripočítanie kladnej konštanty C ku všetkým hranám MÔŽE zmeniť najkratšiu cestu (cesta s viac hranami priberie viac-krát C).",
    ],
    example:
      "Cesta s→a→t (1 + 1 = 2) vs s→t (3): po pridaní C = 5 je s→a→t = 12, ale s→t = 8!",
    related: ["relaxacia", "binarna-halda", "bfs", "prim"],
    patterns: [
      "Dijkstrov algoritmus",
      "Dijkstrovom algoritme",
      "Dijkstrovho algoritmu",
      "hladný (greedy)",
      "uzatvorená",
      "settled",
      "Dijkstra",
    ],
  },
  {
    id: "relaxacia",
    category: "search",
    title: "Relaxácia hrany",
    shortTitle: "Relaxácia",
    summary:
      "Test a skrátenie odhadu vzdialenosti: ak d(u) + w(u, v) < d(v), nastavíme d(v) = d(u) + w(u, v) a pred(v) = u.",
    points: [
      "Kontroluje, či cesta do vrcholu v vedúca cez aktuálne uzavretý vrchol u nie je kratšia ako doteraz najlepšia známa cesta.",
      "V orientovanom grafe sa relaxujú iba hrany vychádzajúce v smere šípky u → v.",
      "Už uzavretý (settled) vrchol sa v Dijkstrovom algoritme pri nezáporných váhach nikdy nezlepší.",
    ],
    example:
      "Ak d(A) = 2, w(A, B) = 3 a doterajšie d(B) = 8, relaxácia zlepší d(B) na 5 s predchodcom A.",
    related: ["dijkstra", "binarna-halda"],
    patterns: ["krok relaxácie", "relaxácie", "zrelaxovať", "relaxácia"],
  },
  {
    id: "binarna-halda",
    category: "search",
    title: "Binárna halda (priority queue) a zložitosť",
    shortTitle: "Binárna halda",
    summary:
      "Prioritný rad používaný v Dijkstrovom a Primovom algoritme na rýchly výber vrcholu s najmenšou hodnotou.",
    points: [
      "Dijkstra s binárnou haldou má časovú zložitosť O((V + E) log V) — NIE O(V²).",
      "Pre husté grafy (E ≈ V²) je binárna halda O(V² log V) dokonca pomalšia ako jednoduché pole s O(V²).",
      "Teoreticky ešte rýchlejšia je Fibonacciho halda so zložitosťou O(E + V log V).",
    ],
    example:
      "Pre riedke grafy (E ≈ V) zlepší binárna halda čas z O(V²) na O(V log V).",
    related: ["dijkstra", "relaxacia", "prim"],
    patterns: ["binárnou haldou", "binárna halda", "priority queue", "O(V²)", "O(V^2)"],
  },

  // =========================================================================
  // CPM, TOKY A PÁROVANIE
  // =========================================================================
  {
    id: "cpm",
    category: "networks",
    title: "Kritická cesta (CPM) a DAG",
    shortTitle: "Kritická cesta (CPM)",
    summary:
      "Metóda plánovania úloh v orientovanom acyklickom grafe (DAG): nájde najdlhšiu cestu od štartu S po koniec E.",
    points: [
      "Spätný prechod (proti šípkam): ct(E) = 0 a ct(v) = pt(v) + max ct(následníkov) — pri vetvení vždy MAXIMUM.",
      "Dĺžka kritickej cesty L = max ct(v) určuje minimálny čas dokončenia projektu pri neobmedzenom počte procesorov.",
      "Pre 2 procesory platí dolná hranica OPT ≥ max(L, ⌈∑pt / 2⌉).",
      "Graf úloh musí byť acyklický (DAG), inak by úlohy čakali cyklicky jedna na druhú.",
    ],
    example:
      "Ak má úloha A následníkov B (ct = 5) a C (ct = 9) a trvanie pt(A) = 4, tak ct(A) = 4 + max(5, 9) = 13.",
    related: ["digraf", "cyklus-okruh"],
    patterns: ["kritická cesta", "kritickú cestu", "CPM", "ct(v)", "DAG"],
  },
  {
    id: "max-flow",
    category: "networks",
    title: "Maximálny tok a Min-Cut",
    shortTitle: "Max-Flow / Min-Cut",
    summary:
      "Hľadanie najväčšieho možného toku zo zdroja S do stoku T bez prekročenia kapacít hrán; jeho hodnota sa rovná kapacite minimálneho rezu.",
    points: [
      "Podmienky toku: 0 ≤ f(e) ≤ c(e) na každej hrane a prítok = odtok v každom vnútornom vrchole.",
      "Zlepšujúca (augmentujúca) cesta smie využiť aj spätnú reziduálnu hranu v → u, po ktorej už tečie kladný tok f > 0.",
      "Max-Flow Min-Cut veta: maximálny tok = kapacita minimálneho S–T rezu.",
      "Do kapacity rezu (A, B) sa rátajú iba hrany smerujúce z A do B (nie späť z B do A).",
    ],
    example:
      "Keď už v reziduálnej sieti neexistuje cesta zo S do T, dosiahnuteľné vrcholy zo S tvoria stranu A minimálneho rezu.",
    related: ["digraf", "bfs", "parovanie"],
    patterns: [
      "maximálny tok",
      "minimálneho rezu",
      "minimálny rez",
      "Min-Cut",
      "Ford-Fulkerson",
      "reziduáln",
    ],
  },
  {
    id: "parovanie",
    category: "networks",
    title: "Bipartitné párovanie a Königova veta",
    shortTitle: "Párovanie",
    summary:
      "Množina hrán M bez spoločných vrcholov; maximálne párovanie má najväčší počet hrán a dokonalé pokrýva všetky vrcholy.",
    points: [
      "Bergeho veta: párovanie M je maximálne ⇔ neexistuje žiadna M-augmentujúca cesta (začínajúca aj končiaca vo voľnom vrchole).",
      "Prehodením hrán pozdĺž augmentujúcej cesty (M ⊕ P) sa veľkosť |M| zväčší presne o 1.",
      "Dokonalé (perfect) párovanie pokrýva všetky vrcholy grafu (2·|M| = |V|).",
      "Königova veta (pre bipartitné grafy): veľkosť maximálneho párovania = veľkosť minimálneho pokrytia vrcholov.",
    ],
    example:
      "Bipartitný graf s partíciami veľkosti 3 a 4 nemôže mať dokonalé párovanie, pretože jeden vrchol vždy ostane voľný.",
    related: ["bipartitny-graf", "max-flow"],
    patterns: [
      "dokonalé párovanie",
      "maximálne párovanie",
      "augmentujúca cesta",
      "augmentujúcu cestu",
      "Königova",
      "Bergeho",
      "párovanie",
    ],
  },
];

export const glossaryById = Object.fromEntries(
  glossaryTerms.map((t) => [t.id, t]),
);

// Build sorted pattern index (longest first to avoid partial matches)
const PATTERN_ENTRIES = glossaryTerms
  .flatMap((term) =>
    term.patterns.map((p) => ({
      pattern: p,
      lower: p.toLowerCase(),
      termId: term.id,
    })),
  )
  .sort((a, b) => b.pattern.length - a.pattern.length);

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

const COMBINED_REGEX = new RegExp(
  `(?<![\\p{L}\\p{N}])(${PATTERN_ENTRIES.map((e) => escapeRegex(e.pattern)).join("|")})(?![\\p{L}\\p{N}])`,
  "giu",
);

const PATTERN_TO_ID = new Map(
  PATTERN_ENTRIES.map((e) => [e.lower, e.termId]),
);

/**
 * Tokenizes Slovak text into plain text segments and clickable glossary term tokens.
 * Optionally excludes `excludeTermId` (e.g. when rendering inside that term's own card).
 */
export function tokenizeGlossaryText(text, excludeTermId = null) {
  if (!text) return [];
  const tokens = [];
  let lastIndex = 0;
  COMBINED_REGEX.lastIndex = 0;

  for (const match of text.matchAll(COMBINED_REGEX)) {
    const start = match.index;
    const raw = match[0];
    const termId = PATTERN_TO_ID.get(raw.toLowerCase());
    if (!termId || termId === excludeTermId) continue;
    if (start < lastIndex) continue;

    if (start > lastIndex) {
      tokens.push({ type: "text", text: text.slice(lastIndex, start) });
    }
    tokens.push({ type: "term", text: raw, termId });
    lastIndex = start + raw.length;
  }

  if (lastIndex < text.length) {
    tokens.push({ type: "text", text: text.slice(lastIndex) });
  }
  return tokens;
}
