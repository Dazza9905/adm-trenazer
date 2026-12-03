// Prednáškové malé písomky (ÁNO / NIE) — Originál Malý test 04 (52 unikátnych otázok) + AI variácie (24 otázok)

export const SCORE_RIGHT = 1;
export const SCORE_WRONG = -1;
export const SCORE_SKIP = 0;

export const QUIZ_MODES = [
  {
    id: "test04",
    icon: "☑",
    title: "Malý test 04 (16 otázok)",
    shortTitle: "Malý test 04",
    description: "Simulácia prednáškovej písomky (+1 / 0 / −1, prepočet 0,5 b.)",
  },
  {
    id: "infinite",
    icon: "∞",
    title: "Nekonečný režim (ÁNO/NIE)",
    shortTitle: "Nekonečný režim",
    description: "Neobmedzený prúd otázok so skóre +1/−1, sériou a filtrami",
  },
  {
    id: "survival",
    icon: "⚡",
    title: "Výzva: 3 životy",
    shortTitle: "Výzva: 3 životy",
    description: "Chyba berie bod aj život — koľko vydržíš v rade?",
  },
  {
    id: "bank",
    icon: "▤",
    title: "Banka otázok a chyby",
    shortTitle: "Banka otázok",
    description: "Prehľad všetkých 52 otázok z písomky + AI, dril vlastných chýb",
  },
];

export const QUIZ_TOPICS = [
  { id: "all", label: "Všetky témy" },
  { id: "basics", label: "Základy grafov" },
  { id: "walks", label: "Prechádzky, Euler, Hamilton" },
  { id: "trees", label: "Stromy a MST" },
  { id: "search", label: "DFS, BFS a Dijkstra" },
  { id: "networks", label: "CPM, toky a párovanie" },
];

export const SOURCE_FILTERS = [
  { id: "all", label: "Všetky" },
  { id: "exam", label: "Len originál 04" },
  { id: "ai", label: "Len AI variácie" },
];

export const quizQuestions = [
  // =========================================================================
  // ORIGINÁL: PREDNÁŠKOVÝ MALÝ TEST 04 (52 unikátnych otázok z Variánt 001–010)
  // =========================================================================
  {
    id: "t04-01",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "003"],
    topic: "search",
    statement:
      "Dijkstrov algoritmus vždy nájde správnu najkratšiu cestu aj v grafe, ktorý obsahuje hrany so zápornými váhami, pokiaľ neobsahuje záporné cykly.",
    answer: false,
    explanation:
      "NIE. Dijkstrov algoritmus je hladný a pri uzavretí vrcholu u predpokladá, že d(u) sa už nedá skrátiť. Jediná záporná hrana to pokazí aj bez záporného cyklu — napr. A→B (3), A→C (5), C→B (−4): Dijkstra najprv uzavrie B s cenou 3, hoci cez C vedie cesta dĺžky 5 − 4 = 1.",
    terms: ["dijkstra", "relaxacia"],
  },
  {
    id: "t04-02",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "005"],
    topic: "basics",
    statement:
      "V každom orientovanom grafe sa súčet výstupných stupňov rovná súčtu vstupných stupňov, ale nemusí sa rovnať celkovému počtu hrán.",
    answer: false,
    explanation:
      "NIE. Každá orientovaná hrana u → v prispieva presne +1 k výstupnému stupňu deg⁺(u) a presne +1 k vstupnému stupňu deg⁻(v). Preto sa oba súčty VŽDY rovnajú celkovému počtu hrán: ∑deg⁺(v) = ∑deg⁻(v) = |E|.",
    terms: ["digraf", "stupen-vrcholu"],
  },
  {
    id: "t04-03",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "003", "009", "010"],
    topic: "basics",
    statement: "Úplný graf Kₙ s n vrcholmi má presne n(n−1)/2 hrán.",
    answer: true,
    explanation:
      "ÁNO. V úplnom grafe Kₙ je každý z n vrcholov spojený so všetkými zvyšnými n − 1 vrcholmi. Keďže každú neorientovanú hranu takto spočítame dvakrát, počet hrán je n(n − 1) / 2.",
    terms: ["uplny-graf", "jednoduchy-graf"],
  },
  {
    id: "t04-04",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "002", "003", "010"],
    topic: "trees",
    statement: "V grafe so zápornými váhami hrán nemôže existovať minimálna kostra (MST).",
    answer: false,
    explanation:
      "NIE. Minimálna kostra (MST) bez problémov existuje aj pri záporných váhach hrán a Kruskalov aj Primov algoritmus ju nájdu úplne správne. Každá kostra má presne n − 1 hrán, takže záporné váhy nepokazia hladný výber.",
    terms: ["kostra-mst", "kruskal", "prim"],
  },
  {
    id: "t04-05",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001"],
    topic: "walks",
    statement:
      "V orientovanom grafe (digrafu) je možné nájsť sled (trail), kde sa opakuje vrchol, ale nesmie sa opakovať hrana.",
    answer: true,
    explanation:
      "ÁNO. Ťah (trail) zakazuje opakovanie hrán, ale opakovanie vrcholov povoľuje — v digrafe takýto sled existuje (napríklad dva orientované cykly dotýkajúce sa v jednom spoločnom vrchole: A→B→A→C→A).",
    terms: ["digraf", "tah", "sled"],
  },
  {
    id: "t04-06",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "006", "009", "010"],
    topic: "walks",
    statement: "Cesta s k vrcholmi má presne k − 1 hrán.",
    answer: true,
    explanation:
      "ÁNO. Cesta v₁ − v₂ − … − vₖ navštívi k navzájom rôznych vrcholov a spája iba po sebe idúce dvojice, takže obsahuje presne k − 1 hrán.",
    terms: ["cesta", "strom-les"],
  },
  {
    id: "t04-07",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "002", "003", "005", "006", "008", "009"],
    topic: "search",
    statement:
      "Prehľadávanie do hĺbky (DFS) vždy nájde najkratšiu cestu k cieľovému uzlu v neváženom grafe.",
    answer: false,
    explanation:
      "NIE. DFS ide najprv do hĺbky po prvej vetve, ktorú zvolí, a môže prísť do cieľa dlhou okľukou skôr ako po priamej hrane. Najkratšiu cestu v neváženom grafe zaručuje BFS.",
    terms: ["dfs", "bfs", "cesta"],
  },
  {
    id: "t04-08",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "008"],
    topic: "search",
    statement:
      "Prehľadávanie do šírky (BFS) je implementované pomocou zásobníka (stack), zatiaľ čo prehľadávanie do hĺbky (DFS) využíva frontu (queue).",
    answer: false,
    explanation:
      "NIE. Je to presne naopak: BFS používa frontu / rad (queue, FIFO), aby rozširovalo vrcholy po vrstvách, zatiaľ čo DFS používa zásobník (stack, LIFO / rekurziu).",
    terms: ["bfs", "dfs"],
  },
  {
    id: "t04-09",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "003", "004", "009"],
    topic: "trees",
    statement:
      "Ak je graf G súvislý a má n vrcholov a n − 1 hrán, potom G neobsahuje žiadny cyklus.",
    answer: true,
    explanation:
      "ÁNO. Súvislý graf na n vrcholoch potrebuje minimálne n − 1 hrán; ak má presne n − 1 hrán, ide o strom, ktorý je z definície acyklický (neobsahuje žiadny cyklus).",
    terms: ["strom-les", "suvislost", "cyklus-okruh"],
  },
  {
    id: "t04-10",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "006"],
    topic: "search",
    statement:
      "Krok relaxácie (d(v) > d(u) + w(u, v)) v Dijkstrovom algoritme predstavuje proces skracovania vzdialenosti k vrcholu v pomocou novonájdeného kratšieho spojenia cez vrchol u.",
    answer: true,
    explanation:
      "ÁNO. Presne to je definícia relaxácie: ak cesta cez u dáva menšiu vzdialenosť ako doterajšie d(v), prepíšeme d(v) = d(u) + w(u, v) a predchodcu pred(v) = u.",
    terms: ["relaxacia", "dijkstra"],
  },
  {
    id: "t04-11",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "003", "005", "006", "008"],
    topic: "trees",
    statement:
      "Ak má neorientovaný súvislý graf G všetky váhy hrán rôzne, potom existuje presne jedna unikátna minimálna kostra.",
    answer: true,
    explanation:
      "ÁNO. Podľa vlastnosti rezu (cut property) má pri navzájom rôznych váhach každý rez jediné jednoznačné minimum, takže všetky algoritmy (Kruskal aj Prim) vytvoria tú istú unikátnu MST.",
    terms: ["kostra-mst", "kruskal", "prim", "suvislost"],
  },
  {
    id: "t04-12",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "003"],
    topic: "walks",
    statement: "Ak je graf Eulerovský, potom musí byť aj Hamiltonovský.",
    answer: false,
    explanation:
      "NIE. Kontrapríklad: dva trojuholníky spojené v jednom spoločnom vrchole (motýlik / osmička). Všetky stupne sú párne (2 alebo 4), takže je Eulerovský, ale spoločný vrchol je artikulácia a musel by sa navštíviť dvakrát — preto NIE je Hamiltonovský.",
    terms: ["eulerovsky", "hamiltonovsky", "most"],
  },
  {
    id: "t04-13",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "003", "004", "005", "007", "010"],
    topic: "basics",
    statement:
      "V multigrafe nie je možné definovať stupeň vrcholu, pretože by viacnásobné hrany viedli k nejednoznačnosti.",
    answer: false,
    explanation:
      "NIE. Stupeň vrcholu je v multigrafe definovaný úplne jednoznačne ako počet koncov incidentných hrán: každá paralelná hrana pridá +1 a prípadná slučka pridá +2.",
    terms: ["multigraf", "stupen-vrcholu"],
  },
  {
    id: "t04-14",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "003", "004", "006", "007"],
    topic: "trees",
    statement: "Ak má graf n vrcholov, každá jeho kostra (spanning tree) má presne n − 1 hrán.",
    answer: true,
    explanation:
      "ÁNO. Kostra obsahuje všetkých n vrcholov grafu a je stromom. Každý strom s n vrcholmi má presne n − 1 hrán.",
    terms: ["kostra-mst", "strom-les"],
  },
  {
    id: "t04-15",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001"],
    topic: "walks",
    statement:
      "Ak má súvislý graf G počet 2k vrcholov nepárneho stupňa, na eulerizáciu grafu je potrebných aspoň k duplikácií hrán.",
    answer: true,
    explanation:
      "ÁNO. Každá duplikovaná hrana zmení paritu stupňa najviac 2 vrcholom. Aby sa opravilo všetkých 2k nepárnych vrcholov, je potrebných minimálne 2k / 2 = k duplikácií (a viac, ak nepárne vrcholy spolu nesusedia).",
    terms: ["eulerizacia", "stupen-vrcholu", "eulerovsky"],
  },
  {
    id: "t04-16",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["001", "006"],
    topic: "walks",
    statement:
      "Orientovaný graf (digraf) má Eulerov okruh práve vtedy, keď je silne súvislý a pre každý vrchol v platí, že jeho vstupný stupeň sa rovná jeho výstupnému stupňu (deg⁻(v) = deg⁺(v)).",
    answer: true,
    explanation:
      "ÁNO. Aby sa dali prejsť všetky šípky v jednom uzavretom okruhu, každý vrchol musí mať rovnaký počet príchodov a odchodov (deg⁻ = deg⁺) a všetky vrcholy s hranami musia byť navzájom dosiahnuteľné (silná súvislosť).",
    terms: ["digraf", "eulerovsky", "suvislost", "stupen-vrcholu"],
  },
  {
    id: "t04-17",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "003", "004"],
    topic: "walks",
    statement:
      "Ak má súvislý graf G štyri vrcholy nepárneho stupňa, minimálny počet hrán, ktoré je potrebné pridať (duplikovať) pre jeho eulerizáciu, sú dve hrany.",
    answer: false,
    explanation:
      "NIE. Dve hrany sú iba teoretická dolná hranica („aspoň 2“), ktorá stačí len vtedy, ak sú štyri nepárne vrcholy spárovateľné priamymi hranami. Napríklad v hviezde K₁,₄ majú všetky 4 listy nepárny stupeň 1, no na eulerizáciu duplikovaním existujúcich hrán treba až 4 hrany (dve cesty dĺžky 2 cez stred).",
    terms: ["eulerizacia", "stupen-vrcholu", "eulerovsky"],
  },
  {
    id: "t04-18",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "004", "005", "009", "010"],
    topic: "basics",
    statement:
      "Odstránenie mosta (cut edge/bridge) zo súvislého grafu G vždy zvýši počet jeho komponentov súvislosti.",
    answer: true,
    explanation:
      "ÁNO. Presne toto je definícia mosta: je to hrana, ktorej odobratím sa súvislý graf rozpadne na dva komponenty súvislosti (počet komponentov stúpne z 1 na 2).",
    terms: ["most", "suvislost"],
  },
  {
    id: "t04-19",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "003", "006", "007", "010"],
    topic: "walks",
    statement: "Každý graf, ktorý má Eulerov okruh, má aj Eulerovskú cestu.",
    answer: true,
    explanation:
      "ÁNO. Eulerov okruh je uzavretý Eulerovský ťah (prejde každú hranu práve raz a vráti sa do štartu), takže je špeciálnym prípadom Eulerovskej cesty (ťahu).",
    terms: ["eulerovsky", "tah", "cyklus-okruh"],
  },
  {
    id: "t04-20",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002"],
    topic: "search",
    statement:
      "Dijkstrov algoritmus rieši problém najkratšej cesty pre všetky páry vrcholov v grafe.",
    answer: false,
    explanation:
      "NIE. Dijkstra rieši problém najkratšej cesty z JEDNÉHO zdroja (Single-Source Shortest Path — SSSP) do všetkých ostatných vrcholov. Problém pre všetky páry (All-Pairs) rieši napr. Floyd-Warshall (alebo opakované spustenie Dijkstru z každého vrcholu).",
    terms: ["dijkstra", "cesta"],
  },
  {
    id: "t04-21",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "005", "006"],
    topic: "walks",
    statement:
      "Súvislý graf G má Eulerov okruh práve vtedy, keď má najviac dva vrcholy nepárneho stupňa.",
    answer: false,
    explanation:
      "NIE. Pre Eulerov OKRUH musia mať VŠETKY vrcholy párny stupeň (t. j. 0 nepárnych). Ak má graf presne 2 nepárne vrcholy, má iba otvorenú Eulerovskú cestu (ťah), nie okruh.",
    terms: ["eulerovsky", "stupen-vrcholu", "cyklus-okruh"],
  },
  {
    id: "t04-22",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "004", "005", "009"],
    topic: "search",
    statement:
      "Pri hľadaní cesty medzi dvoma uzlami A a B v grafe s neváženými hranami, prvá cesta nájdená pomocou BFS je zaručene najkratšia cesta.",
    answer: true,
    explanation:
      "ÁNO. BFS postupuje po vrstvách (vzdialenosť 1, 2, 3, …), takže v momente prvého objavenia cieľa B nemôže existovať kratšia cesta s menším počtom hrán.",
    terms: ["bfs", "cesta"],
  },
  {
    id: "t04-23",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "004", "008"],
    topic: "walks",
    statement: "Každý ťah (trail) je aj cesta (path).",
    answer: false,
    explanation:
      "NIE. V ťahu sa nesmú opakovať hrany, ale vrcholy sa opakovať MÔŽU. V ceste sa nesmie opakovať ani vrchol, ani hrana. (Opačné tvrdenie „každá cesta je aj ťah“ je pravdivé.)",
    terms: ["tah", "cesta", "sled"],
  },
  {
    id: "t04-24",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "003", "004", "006", "007", "008", "009"],
    topic: "trees",
    statement:
      "Kruskalov algoritmus hľadá MST, ktorá je vždy stromom, pretože v každom kroku pridáva hranu, ktorá uzatvára cyklus.",
    answer: false,
    explanation:
      "NIE. Práve naopak! Kruskalov algoritmus hrany uzatvárajúce cyklus VŽDY ZAMIETA (preskakuje) a pridáva iba najlacnejšie hrany, ktoré cyklus NEVYTVÁRAJÚ.",
    terms: ["kruskal", "kostra-mst", "strom-les", "cyklus-okruh"],
  },
  {
    id: "t04-25",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "008", "010"],
    topic: "basics",
    statement:
      "Maximálny počet hrán v jednoduchom nesúvislom grafe s n vrcholmi je (n−1)(n−2)/2.",
    answer: true,
    explanation:
      "ÁNO. Najviac hrán pri zachovaní nesúvislosti dosiahneme tak, že oddelíme 1 izolovaný vrchol a zvyšných n − 1 vrcholov prepojíme úplným grafom Kₙ₋₁, ktorý má presne (n − 1)(n − 2) / 2 hrán.",
    terms: ["suvislost", "jednoduchy-graf", "uplny-graf"],
  },
  {
    id: "t04-26",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "005", "008", "009", "010"],
    topic: "search",
    statement:
      "Prehľadávanie do šírky (BFS) vždy navštívi uzly v poradí, ktoré korešponduje so zvyšujúcou sa vzdialenosťou od počiatočného uzla (vrstvy).",
    answer: true,
    explanation:
      "ÁNO. Fronta (FIFO) zaručuje, že sa najprv spracujú všetky vrcholy vo vzdialenosti d, až potom vrcholy vo vzdialenosti d + 1.",
    terms: ["bfs"],
  },
  {
    id: "t04-27",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "003", "010"],
    topic: "search",
    statement:
      "Použitie Dijkstrovho algoritmu s binárnou haldou (priority queue) zabezpečuje časovú zložitosť O(V²), čo je optimálna zložitosť pre všetky prípady.",
    answer: false,
    explanation:
      "NIE. Dijkstra s binárnou haldou má zložitosť O((V + E) log V), nie O(V²). Pre husté grafy (E ≈ V²) je to O(V² log V), teda horšie ako jednoduché pole O(V²); lepšie asymptotické minimum dáva Fibonacciho halda O(E + V log V).",
    terms: ["dijkstra", "binarna-halda"],
  },
  {
    id: "t04-28",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "004", "006", "007", "010"],
    topic: "walks",
    statement:
      "Súvislý graf G má Eulerovskú cestu (path), ktorá nie je okruhom, práve vtedy, keď má presne dva vrcholy nepárneho stupňa.",
    answer: true,
    explanation:
      "ÁNO. Podľa Eulerovej vety má súvislý neorientovaný graf otvorený Eulerovský ťah (ktorý nie je okruhom) práve vtedy, keď má presne 2 vrcholy nepárneho stupňa — jeden je štart a druhý cieľ.",
    terms: ["eulerovsky", "stupen-vrcholu", "suvislost"],
  },
  {
    id: "t04-29",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "003", "007", "008", "010"],
    topic: "walks",
    statement:
      "Ak súvislý graf G spĺňa podmienku pre Eulerov okruh, potom ho bude mať aj akýkoľvek nesúvislý graf, ktorý sa skladá z viacerých kópií G.",
    answer: false,
    explanation:
      "NIE. Ak má G aspoň jednu hranu, dve oddelené kópie G tvoria dva nesúvislé komponenty s hranami. Jeden súvislý Eulerov okruh nedokáže preskočiť medzi oddelenými komponentmi.",
    terms: ["eulerovsky", "suvislost"],
  },
  {
    id: "t04-30",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["002", "006"],
    topic: "trees",
    statement:
      "Primov algoritmus je algoritmus typu 'edge-based', pretože jeho primárny fokus je na výber hrany s najnižšou váhou v celom grafe.",
    answer: false,
    explanation:
      "NIE. Globálny výber najlacnejšej hrany v celom grafe ('edge-based') je KRUSKALOV algoritmus. Primov algoritmus je 'vertex-based' — rozširuje jeden súvislý strom zo štartu iba cez hrany susediace s už pridanými vrcholmi.",
    terms: ["prim", "kruskal", "kostra-mst"],
  },
  {
    id: "t04-31",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["003", "008"],
    topic: "search",
    statement:
      "Prehľadávanie do hĺbky (DFS) je vhodnejšie ako BFS na overenie existencie cyklu v grafe.",
    answer: true,
    explanation:
      "ÁNO. DFS priamo odhalí cyklus cez spätnú hranu (back-edge) vedúcu do aktuálne otvoreného predka na zásobníku — funguje jednotne pre neorientované aj orientované grafy.",
    terms: ["dfs", "bfs", "cyklus-okruh"],
  },
  {
    id: "t04-32",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["003", "005", "009"],
    topic: "trees",
    statement:
      "Minimálna kostra grafu (MST) existuje iba v súvislom, neorientovanom a váženom grafe.",
    answer: true,
    explanation:
      "ÁNO. Klasická MST vyžaduje súvislosť (inak existuje len minimálny kostrový les), váhy na porovnávanie „minimálnosti“ a neorientovaný graf (pre digrafy ide o odlišný problém minimálnej arborescencie).",
    terms: ["kostra-mst", "suvislost", "strom-les"],
  },
  {
    id: "t04-33",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["004", "007"],
    topic: "walks",
    statement:
      "Prechádzka (walk) v grafe je postupnosť vrcholov a hrán, kde sa žiadna hrana ani vrchol neopakujú.",
    answer: false,
    explanation:
      "NIE. To je definícia CESTY (path). Prechádzka / sled (walk) je najvoľnejší pojem — v slede sa smú opakovať vrcholy aj hrany.",
    terms: ["sled", "cesta", "tah"],
  },
  {
    id: "t04-34",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["004"],
    topic: "basics",
    statement:
      "Jednoduchý graf (simple graph) nemôže obsahovať ani slučky, ani viacnásobné hrany medzi rovnakou dvojicou vrcholov.",
    answer: true,
    explanation:
      "ÁNO. Presne to definuje jednoduchý graf: žiadne slučky (hrana v–v) a najviac jedna hrana medzi ľubovoľnými dvoma vrcholmi.",
    terms: ["jednoduchy-graf", "multigraf"],
  },
  {
    id: "t04-35",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["004"],
    topic: "basics",
    statement:
      "Každý konečný jednoduchý graf môže byť reprezentovaný ako orientovaný graf pridaním orientácie ku všetkým jeho hranám.",
    answer: true,
    explanation:
      "ÁNO. Každú neorientovanú hranu {u, v} môžeme zorientovať (priradiť jej smer u → v, prípadne ju nahradiť dvojicou opačných šípok u → v a v → u), čím získame orientovaný graf.",
    terms: ["jednoduchy-graf", "digraf"],
  },
  {
    id: "t04-36",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["004", "005", "008"],
    topic: "walks",
    statement:
      "Ak má súvislý graf G Eulerovskú cestu, táto cesta musí začínať a končiť vo vrcholoch, ktoré majú nepárny stupeň.",
    answer: false,
    explanation:
      "NIE. Pozor na chyták! Ak má graf 0 vrcholov nepárneho stupňa (všetky párne), má Eulerov okruh — a ten je tiež Eulerovskou cestou, pričom začína aj končí vo vrchole PÁRNEHO stupňa! Pravidlo nepárnych koncov platí len pre otvorenú Eulerovskú cestu (nie okruh).",
    terms: ["eulerovsky", "stupen-vrcholu", "cyklus-okruh"],
  },
  {
    id: "t04-37",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["004", "005", "007", "009"],
    topic: "basics",
    statement:
      "Graf, ktorý nie je orientovaný (t.j. neorientovaný), nemôže byť jednoduchý graf.",
    answer: false,
    explanation:
      "NIE. Jednoduché grafy sú práve neorientované grafy bez slučiek a viacnásobných hrán.",
    terms: ["jednoduchy-graf", "digraf"],
  },
  {
    id: "t04-38",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["004", "008"],
    topic: "basics",
    statement:
      "Orientovaný graf (digraf) nemôže obsahovať cyklus nepárnej dĺžky, ak je tiež bipartitný, bez ohľadu na orientáciu hrán.",
    answer: true,
    explanation:
      "ÁNO. V bipartitnom grafe sa vrcholy delia na dve partície U a W a každý krok po hrane (v ľubovoľnom smere) prechádza z U do W alebo z W do U. Návrat do pôvodnej partície si teda vyžaduje párny počet krokov — cyklus nepárnej dĺžky nemôže existovať.",
    terms: ["bipartitny-graf", "digraf", "cyklus-okruh"],
  },
  {
    id: "t04-39",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["004"],
    topic: "basics",
    statement:
      "Multigraf môže obsahovať viac ako jednu hranu spájajúcu rovnakú dvojicu vrcholov.",
    answer: true,
    explanation:
      "ÁNO. Práve prítomnosť viacnásobných (paralelných) hrán medzi tou istou dvojicou vrcholov odlišuje multigraf od jednoduchého grafu.",
    terms: ["multigraf", "jednoduchy-graf"],
  },
  {
    id: "t04-40",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["005", "007", "008", "009"],
    topic: "basics",
    statement:
      "V každom neorientovanom grafe, ktorý neobsahuje slučky, musí byť počet vrcholov s nepárnym stupňom párny.",
    answer: true,
    explanation:
      "ÁNO. Podľa vety o podávaní rúk je ∑deg(v) = 2|E|, teda párne číslo. Aby bol súčet stupňov párny, počet sčítancov s nepárnou hodnotou musí byť vždy párny (platí dokonca aj so slučkami, lebo slučka pridáva +2).",
    terms: ["stupen-vrcholu", "jednoduchy-graf"],
  },
  {
    id: "t04-41",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["005", "007"],
    topic: "walks",
    statement:
      "Ak má súvislý graf G štyri vrcholy nepárneho stupňa, je nemožné, aby mal aj Eulerovskú cestu.",
    answer: true,
    explanation:
      "ÁNO. Eulerovská cesta existuje iba vtedy, keď má súvislý graf presne 0 alebo 2 vrcholy nepárneho stupňa. Pri 4 nepárnych vrcholoch Eulerovská cesta neexistuje.",
    terms: ["eulerovsky", "stupen-vrcholu", "suvislost"],
  },
  {
    id: "t04-42",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["005", "009", "010"],
    topic: "basics",
    statement:
      "V každom multigrafe s n vrcholmi, ktoré sú spojené aspoň jednou hranou, je maximálny počet hrán menší ako n(n−1)/2.",
    answer: false,
    explanation:
      "NIE. Hranica n(n − 1) / 2 platí iba pre jednoduchý graf! V multigrafe možno medzi tou istou dvojicou vrcholov pridať ľubovoľne veľa paralelných hrán, takže počet hrán nie je zhora ohraničený.",
    terms: ["multigraf", "uplny-graf", "jednoduchy-graf"],
  },
  {
    id: "t04-43",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["005", "007", "008", "010"],
    topic: "search",
    statement:
      "Základnou podmienkou pre správne fungovanie Dijkstrovho algoritmu je, že všetky váhy hrán musia byť nezáporné (≥ 0).",
    answer: true,
    explanation:
      "ÁNO. Nezápornosť váh w(e) ≥ 0 zaručuje, že predĺžením cesty cez ďalšie vrcholy sa cena nikdy nezníži, preto je hladné uzavretie vrcholu s najmenším d(u) korektné.",
    terms: ["dijkstra", "relaxacia"],
  },
  {
    id: "t04-44",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["005", "007", "009"],
    topic: "search",
    statement:
      "Ak ku všetkým váham hrán v grafe pridáme kladnú konštantu C, najkratšia cesta medzi dvoma vrcholmi s a t zostane rovnaká (rovnaká postupnosť hrán).",
    answer: false,
    explanation:
      "NIE. Klasický chyták! Cesta s k hranami narastie o k·C, takže dlhšie cesty (počtom hrán) sú penalizované viac. Príklad: s→a→t má váhy 1 + 1 = 2, priama s→t má váhu 3. Po pripočítaní C = 5 bude s→a→t stáť 6 + 6 = 12, kým s→t iba 8 — najkratšia cesta sa zmení! (Na rozdiel od MST, kde má každá kostra n − 1 hrán.)",
    terms: ["dijkstra", "cesta", "kostra-mst"],
  },
  {
    id: "t04-45",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["006", "008"],
    topic: "trees",
    statement:
      "Ak má graf G cyklus, v ktorom sú všetky hrany rovnakej váhy w, potom Kruskalov aj Primov algoritmus vyberú pre MST rôzne hrany, čím dokážu, že MST nie je unikátna.",
    answer: false,
    explanation:
      "NIE. Hneď z dvoch dôvodov: (1) Ak majú hrany toho cyklu najväčšiu váhu v grafe a vrcholy už prepájajú lacnejšie hrany mimo cyklu, ani jedna z hrán váhy w do MST nevstúpi a MST je stále unikátna. (2) Aj keby vstúpili, Kruskal aj Prim môžu pri rovnakom riešení remíz vybrať rovnaké hrany.",
    terms: ["kostra-mst", "kruskal", "prim", "cyklus-okruh"],
  },
  {
    id: "t04-46",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["006", "007"],
    topic: "search",
    statement:
      "Dijkstrov algoritmus je považovaný za hladný (greedy) algoritmus, pretože v každom kroku vyberá vrchol s najmenšou aktuálne určenou vzdialenosťou od zdroja.",
    answer: true,
    explanation:
      "ÁNO. V každom kroku urobí lokálne najlepšiu (hladnú) voľbu — vyberie a definitívne uzavrie neuzavretý vrchol s minimálnym d(u), čo pri w ≥ 0 vedie ku globálnemu optimu.",
    terms: ["dijkstra", "relaxacia"],
  },
  {
    id: "t04-47",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["006", "009", "010"],
    topic: "search",
    statement:
      "Ak chceme v grafe nájsť všetky komponenty súvislosti (connected components), môžeme použiť efektívne DFS aj BFS.",
    answer: true,
    explanation:
      "ÁNO. Oba algoritmy prejdú z každého ešte nenavštíveného vrcholu presne celý jeho komponent súvislosti v lineárnom čase O(V + E).",
    terms: ["suvislost", "dfs", "bfs"],
  },
  {
    id: "t04-48",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["006", "007", "009"],
    topic: "basics",
    statement:
      "Ak odstránime všetky viacnásobné hrany a všetky slučky z multigrafu, vždy dostaneme jednoduchý graf (simple graph).",
    answer: true,
    explanation:
      "ÁNO. Ponechaním najviac jednej hrany medzi každou dvojicou rôznych vrcholov a odstránením všetkých slučiek splníme presnú definíciu jednoduchého grafu.",
    terms: ["multigraf", "jednoduchy-graf"],
  },
  {
    id: "t04-49",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["006"],
    topic: "search",
    statement:
      "Keď je vrchol v vybratý a jeho vzdialenosť d(v) je 'uzatvorená' (settled) v Dijkstrovom algoritme, táto vzdialenosť sa už nikdy nemôže zmeniť (zrelaxovať).",
    answer: true,
    explanation:
      "ÁNO. Za štandardnej podmienky nezáporných váh je v okamihu uzavretia vrcholu v jeho vzdialenosť d(v) už definitívne najkratšia možná a žiadna budúca cesta ju neskráti.",
    terms: ["dijkstra", "relaxacia"],
  },
  {
    id: "t04-50",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["007", "008", "009"],
    topic: "search",
    statement:
      "V konečnom grafe môže prehľadávanie do hĺbky (DFS) viesť k nekonečnej slučke (infinite loop), ak graf obsahuje cyklus a prehľadávanie nie je riadne implementované so sledovaním navštívených uzlov.",
    answer: true,
    explanation:
      "ÁNO. Bez množiny navštívených vrcholov (visited) by sa DFS po hranách cyklu vracalo stále do tých istých vrcholov donekonečna.",
    terms: ["dfs", "cyklus-okruh"],
  },
  {
    id: "t04-51",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["007", "010"],
    topic: "search",
    statement:
      "Prehľadávanie do hĺbky (DFS) má výhodu oproti BFS v tom, že vyžaduje menej pamäte, ak má graf veľkú šírku, ale malú hĺbku.",
    answer: true,
    explanation:
      "ÁNO. Zásobník DFS ukladá len aktuálnu vetvu dĺžky O(hĺbka), kým fronta BFS musí naraz držať celú vrstvu veľkosti O(šírka). Pri širokom a plytkom grafe je DFS výrazne pamäťovo úspornejšie.",
    terms: ["dfs", "bfs"],
  },
  {
    id: "t04-52",
    source: "exam",
    examLabel: "Malý test 04",
    variants: ["008", "010"],
    topic: "basics",
    statement:
      "V jednoduchom grafe s n vrcholmi je maximálny stupeň akéhokoľvek vrcholu n.",
    answer: false,
    explanation:
      "NIE. Keďže jednoduchý graf neobsahuje slučky ani paralelné hrany, vrchol môže byť spojený najviac so zvyšnými n − 1 vrcholmi. Maximálny možný stupeň je teda n − 1, nie n.",
    terms: ["jednoduchy-graf", "stupen-vrcholu", "uplny-graf"],
  },

  // =========================================================================
  // AI VARIÁCIE (24 cielených skúškových otázok z celého ADM)
  // =========================================================================
  {
    id: "ai-01",
    source: "ai",
    examLabel: "AI variácia",
    topic: "walks",
    statement:
      "Diracova podmienka (deg(v) ≥ n/2 pre každý vrchol pri n ≥ 3) je nutnou aj postačujúcou podmienkou pre existenciu Hamiltonovského cyklu.",
    answer: false,
    explanation:
      "NIE. Diracova podmienka je iba POSTAČUJÚCA, nie nutná. Kontrapríklad: cyklus C₅ má 5 vrcholov a každý vrchol má stupeň 2 < 5/2 = 2,5, no C₅ zjavne má Hamiltonovský cyklus.",
    terms: ["hamiltonovsky", "stupen-vrcholu"],
  },
  {
    id: "ai-02",
    source: "ai",
    examLabel: "AI variácia",
    topic: "walks",
    statement:
      "Ak má súvislý graf aspoň jednu artikuláciu (vrchol, ktorého odstránenie graf rozpojí), nemôže obsahovať Hamiltonovský cyklus.",
    answer: true,
    explanation:
      "ÁNO. Aby cyklus navštívil vrcholy v oboch oddelených častiach grafu a vrátil sa na začiatok, musel by prejsť cez artikuláciu aspoň dvakrát, čo Hamiltonovský cyklus zakazuje.",
    terms: ["hamiltonovsky", "most", "suvislost"],
  },
  {
    id: "ai-03",
    source: "ai",
    examLabel: "AI variácia",
    topic: "walks",
    statement:
      "Heuristika Nearest Neighbor v probléme obchodného cestujúceho (TSP) vždy zaručene nájde globálne optimálny (najlacnejší) Hamiltonovský cyklus.",
    answer: false,
    explanation:
      "NIE. Nearest Neighbor je hladná heuristika — lacné lokálne kroky na začiatku môžu vynútiť extrémne drahú návratovú hranu na konci. Globálne optimum zaručuje až úplné prehľadanie (Brute Force).",
    terms: ["tsp", "hamiltonovsky"],
  },
  {
    id: "ai-04",
    source: "ai",
    examLabel: "AI variácia",
    topic: "walks",
    statement:
      "Počet rôznych neorientovaných Hamiltonovských cyklov (bez ohľadu na štart a smer) v úplnom grafe Kₙ (n ≥ 3) je presne (n−1)!/2.",
    answer: true,
    explanation:
      "ÁNO. Zafixovaním štartu ostáva (n − 1)! permutácií zvyšných vrcholov; keďže každý cyklus možno prejsť v dvoch opačných smeroch, delíme 2: (n − 1)! / 2.",
    terms: ["uplny-graf", "hamiltonovsky", "tsp"],
  },
  {
    id: "ai-05",
    source: "ai",
    examLabel: "AI variácia",
    topic: "walks",
    statement:
      "Algoritmus Cheapest Link pre TSP na rozdiel od Kruskalovho algoritmu navyše zakazuje, aby vrchol dosiahol stupeň 3.",
    answer: true,
    explanation:
      "ÁNO. V kostre (Kruskal) sa vrcholy môžu ľubovoľne vetviť (stupeň ≥ 3 je povolený), kým v Hamiltonovskom cykle (Cheapest Link) musí mať každý vrchol výsledný stupeň presne 2.",
    terms: ["tsp", "kruskal", "hamiltonovsky"],
  },
  {
    id: "ai-06",
    source: "ai",
    examLabel: "AI variácia",
    topic: "trees",
    statement:
      "Každý strom je zároveň lesom, ale nie každý les je stromom.",
    answer: true,
    explanation:
      "ÁNO. Les je definovaný ako ľubovoľný acyklický graf (môže mať 1 alebo viac komponentov). Strom je acyklický graf s práve 1 komponentom — je teda špeciálnym prípadom lesa.",
    terms: ["strom-les", "suvislost"],
  },
  {
    id: "ai-07",
    source: "ai",
    examLabel: "AI variácia",
    topic: "trees",
    statement:
      "Ak ku všetkým váham hrán v súvislom grafe pripočítame tú istú kladnú konštantu C, minimálna kostra (MST) ostane rovnakou množinou hrán.",
    answer: true,
    explanation:
      "ÁNO. Na rozdiel od najkratšej cesty má KAŽDÁ kostra rovnaký počet hrán (n − 1), takže celková váha každej kostry narastie o rovnakú hodnotu (n − 1)·C a poradie kostier sa nezmení.",
    terms: ["kostra-mst", "strom-les", "dijkstra"],
  },
  {
    id: "ai-08",
    source: "ai",
    examLabel: "AI variácia",
    topic: "trees",
    statement:
      "V strome existuje aspoň jedna hrana, ktorej odstránenie graf nerozpojí.",
    answer: false,
    explanation:
      "NIE. V strome je KAŽDÁ hrana mostom — medzi každými dvoma vrcholmi existuje práve jedna cesta, takže odstránenie ľubovoľnej hrany strom okamžite rozpojí na 2 komponenty.",
    terms: ["strom-les", "most", "suvislost"],
  },
  {
    id: "ai-09",
    source: "ai",
    examLabel: "AI variácia",
    topic: "trees",
    statement:
      "Každý strom (s ľubovoľným počtom vrcholov n ≥ 1) je bipartitný graf.",
    answer: true,
    explanation:
      "ÁNO. Strom neobsahuje žiadny cyklus — teda určite neobsahuje ani cyklus nepárnej dĺžky, čo je ekvivalentné s bipartitnosťou (stačí striedať 2 farby po úrovniach od koreňa).",
    terms: ["strom-les", "bipartitny-graf", "cyklus-okruh"],
  },
  {
    id: "ai-10",
    source: "ai",
    examLabel: "AI variácia",
    topic: "trees",
    statement:
      "Ak do stromu s n vrcholmi pridáme jednu novú hranu medzi dvoma nesusednými vrcholmi, vznikne v ňom presne jeden cyklus.",
    answer: true,
    explanation:
      "ÁNO. V strome vedie medzi dvoma vrcholmi u a v práve jedna cesta; pridaním priamej hrany u–v sa táto jediná cesta uzavrie na presne jeden cyklus.",
    terms: ["strom-les", "cyklus-okruh"],
  },
  {
    id: "ai-11",
    source: "ai",
    examLabel: "AI variácia",
    topic: "trees",
    statement:
      "V Primovom algoritme musí každá nová pridaná hrana vychádzať výlučne z naposledy pridaného vrcholu.",
    answer: false,
    explanation:
      "NIE. To je pravidlo Nearest Neighbor, nie Prima! Primov algoritmus vyberá najlacnejšiu hranu vychádzajúcu z KTORÉHOKOĽVEK vrcholu už prítomného v budovanom strome do vrcholu mimo stromu.",
    terms: ["prim", "kostra-mst", "tsp"],
  },
  {
    id: "ai-12",
    source: "ai",
    examLabel: "AI variácia",
    topic: "search",
    statement:
      "V Dijkstrovom algoritme môžeme zastaviť výpočet najkratšej cesty do cieľa t ihneď v okamihu, keď t prvýkrát dostane konečnú hodnotu d(t) < ∞.",
    answer: false,
    explanation:
      "NIE. Prvá objavená cesta do t nemusí byť najkratšia (napr. priama drahá hrana s→t (10), kým cez iný vrchol vedie cesta dĺžky 3). Zastaviť možno až v okamihu, keď je cieľ t UZAVRETÝ (settled).",
    terms: ["dijkstra", "relaxacia"],
  },
  {
    id: "ai-13",
    source: "ai",
    examLabel: "AI variácia",
    topic: "search",
    statement:
      "V neváženom grafe dáva Dijkstrov algoritmus rovnaké najkratšie vzdialenosti ako prehľadávanie do šírky (BFS).",
    answer: true,
    explanation:
      "ÁNO. Ak majú všetky hrany jednotkovú váhu w = 1, Dijkstrov algoritmus uzatvára vrcholy presne po vrstvách rastúcej vzdialenosti rovnako ako BFS.",
    terms: ["dijkstra", "bfs"],
  },
  {
    id: "ai-14",
    source: "ai",
    examLabel: "AI variácia",
    topic: "walks",
    statement:
      "Každá cesta (path) v grafe je zároveň aj ťahom (trail) aj sledom (walk).",
    answer: true,
    explanation:
      "ÁNO. Platí prísna hierarchia Cesta ⊂ Ťah ⊂ Sled: ak sa neopakujú vrcholy, nemôžu sa opakovať ani hrany, takže každá cesta automaticky spĺňa podmienky ťahu aj sledu.",
    terms: ["cesta", "tah", "sled"],
  },
  {
    id: "ai-15",
    source: "ai",
    examLabel: "AI variácia",
    topic: "basics",
    statement:
      "Vo Fleuryho algoritme pri hľadaní Eulerovského ťahu smieme prejsť po moste zvyšného grafu iba vtedy, ak z aktuálneho vrcholu už nevedie žiadna iná nepoužitá hrana.",
    answer: true,
    explanation:
      "ÁNO. Ak by sme predčasne prešli most, odrezali by sme si návrat k ešte neprejdeným hranám na pôvodnej strane grafu.",
    terms: ["most", "eulerovsky", "tah"],
  },
  {
    id: "ai-16",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Pri spätnom výpočte kritických časov ct(v) v metóde CPM sa pri vetvení do viacerých následníkov vyberá najmenšia (minimum) z hodnôt ct následníkov.",
    answer: false,
    explanation:
      "NIE. V CPM hľadáme NAJDLHŠIU cestu projektom (kritickú cestu), preto sa pri vetvení berie MAXIMUM: ct(v) = pt(v) + max ct(následníkov). Projekt sa nemôže skončiť skôr, než dobehnú všetky závislé vetvy.",
    terms: ["cpm", "digraf"],
  },
  {
    id: "ai-17",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Dolná hranica optimálneho času dokončenia projektu na 2 procesoroch spĺňa OPT ≥ max(L, ⌈∑pt / 2⌉), kde L je dĺžka kritickej cesty.",
    answer: true,
    explanation:
      "ÁNO. Projekt nemôže skončiť skôr ako najdlhšia závislá reťaz úloh (L) a ani skôr, než stihnú dva procesory spracovať celkový objem práce ∑pt (minimálne ⌈∑pt / 2⌉).",
    terms: ["cpm"],
  },
  {
    id: "ai-18",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Podľa vety Max-Flow Min-Cut sa hodnota maximálneho toku zo zdroja S do stoku T rovná kapacite minimálneho S–T rezu.",
    answer: true,
    explanation:
      "ÁNO. Keď už v reziduálnej sieti neexistuje žiadna zlepšujúca cesta zo S do T, všetky hrany vychádzajúce z vrcholov dosiahnuteľných zo S sú nasýtené a tvoria minimálny rez s kapacitou rovnou maximálnemu toku.",
    terms: ["max-flow", "digraf"],
  },
  {
    id: "ai-19",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Pri hľadaní zlepšujúcej (augmentujúcej) cesty vo Ford-Fulkersonovom algoritme sa nikdy nesmie použiť hrana proti smeru jej šípky.",
    answer: false,
    explanation:
      "NIE. Spätné reziduálne hrany (v → u, po ktorých už tečie kladný tok f > 0) sú kľúčové! Umožňujú „odvolať“ a presmerovať skôr pustený tok, bez čoho algoritmus nemusí nájsť skutočné maximum.",
    terms: ["max-flow", "digraf"],
  },
  {
    id: "ai-20",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Do kapacity S–T rezu (A, B) sa započítavajú všetky hrany spájajúce A a B bez ohľadu na to, či smerujú z A do B alebo z B do A.",
    answer: false,
    explanation:
      "NIE. Do kapacity orientovaného rezu (A, B) sa rátajú IBA hrany smerujúce z A do B (zo strany zdroja S do strany stoku T). Spätné hrany z B do A sa do kapacity rezu nepripočítavajú.",
    terms: ["max-flow", "digraf"],
  },
  {
    id: "ai-21",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Podľa Bergeho vety je párovanie M v grafe maximálne práve vtedy, keď k nemu neexistuje žiadna M-augmentujúca cesta.",
    answer: true,
    explanation:
      "ÁNO. Každá M-augmentujúca cesta (začínajúca aj končiaca v nespárovanom vrchole a striedajúca hrany mimo M a v M) umožní prehodením hrán (M ⊕ P) zväčšiť |M| o 1. Ak žiadna neexistuje, M je maximálne.",
    terms: ["parovanie", "bipartitny-graf"],
  },
  {
    id: "ai-22",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Podľa Königovej vety sa v každom bipartitnom grafe veľkosť maximálneho párovania rovná veľkosti minimálneho pokrytia vrcholov.",
    answer: true,
    explanation:
      "ÁNO. Königova veta spája maximálne párovanie a minimálne vrcholové pokrytie presne pre bipartitné grafy (vo všeobecných nebipartitných grafoch, napr. trojuholníku C₃, táto rovnosť neplatí: |M| = 1, pokrytie = 2).",
    terms: ["parovanie", "bipartitny-graf"],
  },
  {
    id: "ai-23",
    source: "ai",
    examLabel: "AI variácia",
    topic: "networks",
    statement:
      "Bipartitný graf s partíciami veľkosti 3 a 4 môže mať dokonalé (perfect) párovanie.",
    answer: false,
    explanation:
      "NIE. Dokonalé párovanie musí pokryť úplne všetky vrcholy grafu (2·|M| = |V|), čo si v bipartitnom grafe vyžaduje rovnakú veľkosť oboch partícií (|U| = |W|) a párny celkový počet vrcholov.",
    terms: ["parovanie", "bipartitny-graf"],
  },
  {
    id: "ai-24",
    source: "ai",
    examLabel: "AI variácia",
    topic: "basics",
    statement:
      "Graf úloh pre metódu kritickej cesty (CPM) smie obsahovať orientovaný cyklus, pokiaľ sú všetky trvania úloh kladné.",
    answer: false,
    explanation:
      "NIE. Projektový graf v CPM musí byť orientovaný acyklický graf (DAG). Orientovaný cyklus by znamenal vzájomné čakanie (deadlock) a hodnoty ct(v) od konca by nebolo možné definovať.",
    terms: ["cpm", "digraf", "cyklus-okruh"],
  },
];

export const quizById = Object.fromEntries(
  quizQuestions.map((q) => [q.id, q]),
);

export const EXAM_QUESTION_COUNT = quizQuestions.filter(
  (q) => q.source === "exam",
).length;
export const AI_QUESTION_COUNT = quizQuestions.filter(
  (q) => q.source === "ai",
).length;

export function scoreQuizAnswer(question, choice) {
  if (choice === null || choice === undefined) {
    return { ok: false, skipped: true, delta: SCORE_SKIP };
  }
  const ok = Boolean(choice) === question.answer;
  return {
    ok,
    skipped: false,
    delta: ok ? SCORE_RIGHT : SCORE_WRONG,
  };
}

export function filterQuizQuestions(
  questions = quizQuestions,
  { sourceFilter = "all", topicFilter = "all", onlyMissed = false, statsMap = {} } = {},
) {
  return questions.filter((q) => {
    if (sourceFilter !== "all" && q.source !== sourceFilter) return false;
    if (topicFilter !== "all" && q.topic !== topicFilter) return false;
    if (onlyMissed) {
      const rec = statsMap[q.id];
      if (!rec || !rec.lastWrong) return false;
    }
    return true;
  });
}

export function shuffleWithRng(list, rng = Math.random) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function buildTestDeck({
  sourceFilter = "exam",
  topicFilter = "all",
  count = 16,
  rng = Math.random,
} = {}) {
  const pool = filterQuizQuestions(quizQuestions, { sourceFilter, topicFilter });
  const fallback = pool.length ? pool : quizQuestions;
  return shuffleWithRng(fallback, rng).slice(0, Math.min(count, fallback.length));
}

export function pickNextInfiniteQuestion({
  sourceFilter = "all",
  topicFilter = "all",
  recentIds = [],
  statsMap = {},
  rng = Math.random,
} = {}) {
  const pool = filterQuizQuestions(quizQuestions, { sourceFilter, topicFilter });
  const activePool = pool.length ? pool : quizQuestions;
  const recentSet = new Set(recentIds.slice(-Math.min(12, Math.max(1, activePool.length - 1))));
  const candidates = activePool.filter((q) => !recentSet.has(q.id));
  const list = candidates.length ? candidates : activePool;

  // Weight slightly higher for unseen or previously missed questions
  const weighted = list.map((q) => {
    const rec = statsMap[q.id];
    let w = 1;
    if (!rec) w = 2.4;
    else if (rec.lastWrong) w = 3.2;
    else if (rec.wrong > rec.right) w = 2.2;
    return { q, w };
  });
  const total = weighted.reduce((s, x) => s + x.w, 0);
  let r = rng() * total;
  for (const item of weighted) {
    r -= item.w;
    if (r <= 0) return item.q;
  }
  return weighted[weighted.length - 1].q;
}

// =========================================================================
// LocalStorage persistence (separate key "adm-quiz-v1" to preserve "adm-v1")
// =========================================================================
const QUIZ_STORAGE_KEY = "adm-quiz-v1";

export function defaultQuizStats() {
  return {
    version: 1,
    answered: {}, // { [qid]: { right, wrong, skipped, lastWrong } }
    bestInfiniteScore: 0,
    bestStreak: 0,
    bestSurvival: 0,
    testsCompleted: 0,
  };
}

export function loadQuizStats() {
  try {
    const raw = localStorage.getItem(QUIZ_STORAGE_KEY);
    if (!raw) return defaultQuizStats();
    const parsed = JSON.parse(raw);
    return {
      ...defaultQuizStats(),
      ...parsed,
      answered:
        parsed && typeof parsed.answered === "object" && parsed.answered
          ? parsed.answered
          : {},
    };
  } catch {
    return defaultQuizStats();
  }
}

export function saveQuizStats(stats) {
  try {
    localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(stats));
  } catch {
    // ignore quota/private-mode errors
  }
}

export function recordQuizResult(stats, questionId, result) {
  const prev = stats.answered[questionId] || {
    right: 0,
    wrong: 0,
    skipped: 0,
    lastWrong: false,
  };
  const nextEntry = {
    right: prev.right + (result.ok ? 1 : 0),
    wrong: prev.wrong + (!result.ok && !result.skipped ? 1 : 0),
    skipped: prev.skipped + (result.skipped ? 1 : 0),
    lastWrong: result.skipped ? prev.lastWrong : !result.ok,
  };
  return {
    ...stats,
    answered: {
      ...stats.answered,
      [questionId]: nextEntry,
    },
  };
}
