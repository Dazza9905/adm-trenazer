import { degree } from "./graph.js";

export const cv10Modules = [
  {
    id: "digraph10",
    icon: "⇄",
    title: "Digrafy: deg⁻ a deg⁺",
    description: "Vstupné a výstupné stupne vrcholov v orientovanom grafe",
    prompt: "Urči požadovaný stupeň v orientovanom grafe.",
  },
  {
    id: "dtsp10",
    icon: "↻",
    title: "Hamilton v digrafe (NN)",
    description: "Orientovaný cyklus cez od-orientovanie / Nearest Neighbor",
    prompt: "Nájdi orientovaný Hamiltonovský cyklus metódou Nearest Neighbor.",
  },
  {
    id: "dijkstra10",
    icon: "⇢",
    title: "Dijkstrov algoritmus",
    description: "Najkratšie cesty krok po kroku (výber vrcholu a relaxácia)",
    prompt: "Vykonaj Dijkstrov algoritmus krok po kroku zo štartovacieho vrcholu.",
  },
  {
    id: "cpm10",
    icon: "⏱",
    title: "Kritická cesta (CPM)",
    description: "Hodnoty ct(v) od konca, kritická cesta a OPT pre 2 procesory",
    prompt: "Vypočítaj hodnoty ct(v) od konca a vyznač kritickú cestu projektu.",
  },
];

export const cv10Theory = {
  digraph10: `### Ako postupovať
1. V orientovanom grafe (**digrafe**) má každá hrana smer (šípku) **u → v**.
2. **Vstupný stupeň deg⁻(v)** (in-degree) spočíta všetky šípky, ktoré do vrcholu **v vchádzajú**.
3. **Výstupný stupeň deg⁺(v)** (out-degree) spočíta všetky šípky, ktoré z vrcholu **v vychádzajú**.
4. Celkový stupeň vrcholu je **deg(v) = deg⁻(v) + deg⁺(v)**.
5. Pre celý digraf vždy platí: **∑deg⁻(x) = ∑deg⁺(x) = |A|** (počet orientovaných hrán).

### Prečo to funguje
Každá orientovaná hrana **u → v** prispieva presne **+1** k výstupnému stupňu **deg⁺(u)** a presne **+1** k vstupnému stupňu **deg⁻(v)**. Preto sa súčty oboch stupňov cez všetky vrcholy rovnajú počtu hrán.

### Na čo si dať pozor
- Smer šípky je rozhodujúci: hrana **A → B** zvyšuje **deg⁺(A)** a **deg⁻(B)**, nie naopak.
- Dvojica opačných šípok **A → B** a **B → A** sú dve samostatné orientované hrany.`,

  dtsp10: `### Ako postupovať
1. V kompletnom orientovanom grafe má každá dvojica vrcholov dve smerové ceny: **w(X → Y)** a **w(Y → X)**, ktoré bývajú rôzne.
2. **Od-orientovanie grafu** (podľa cvičenia): každý vrchol zdvojíme na **X** a **X′** s hranou **XX′** váhy **0**; každá šípka **X → Y** sa zmení na neorientovanú hranu **X′Y** rovnakej váhy.
3. Pri **Nearest Neighbor** v digrafe začíname v zadanom štarte a v každom kroku vyberieme **najlacnejšiu vychádzajúcu šípku** do ešte nenavštíveného vrcholu (v matici váh čítame **riadok aktuálneho vrcholu**).
4. Po návšteve posledného vrcholu sa cyklus uzavrie návratovou šípkou späť do štartu.

### Prečo to funguje
Od-orientovanie premieňa orientovaný cyklus na neorientovaný cyklus, v ktorom sa vždy strieda prechod **X → X′** (cena 0) a hrana **X′ → Y** zodpovedajúca šípke **X → Y**. Preto stačí sledovať najlacnejšie vychádzajúce hrany v smere šípok.

### Na čo si dať pozor
- V matici váh pre digraf platí: riadok = **odkiaľ**, stĺpec = **kam** (matica nie je symetrická).
- Nepoužívaj opačnú šípku **Y → X** namiesto **X → Y**.`,

  dijkstra10: `### Ako postupovať
1. Nastav vzdialenosť štartovacieho vrcholu **d(štart) = 0** a pre všetky ostatné vrcholy **d(v) = ∞**. Množina uzavretých vrcholov je na začiatku prázdna.
2. V každom kroku vyber **neuzavretý vrchol u s najmenšou aktuálnou vzdialenosťou d(u)** a uzavri ho. Pri zhode minimálnych vzdialeností môžeš zvoliť ktorýkoľvek z nich.
3. Pre každého neuzavretého suseda **v** vrcholu **u** (v smere hrany pri orientovanom grafe) spočítaj **d(u) + w(u, v)**.
4. Ak je táto hodnota ostro menšia ako doterajšie **d(v)**, vykonaj **relaxáciu**: zapíš nové **d(v) = d(u) + w(u, v)** a predchodcu **pred(v) = u**.
5. Opakuj, kým neuzavrieš všetky dosiahnuteľné vrcholy. Najkratšiu cestu do cieľa zrekonštruuješ spätne cez predchodcov.

### Prečo to funguje
Keďže všetky váhy hrán sú **nezáporné**, žiadna budúca okľuka cez iné neuzavreté vrcholy už nedokáže skrátiť cestu k vrcholu **u** s aktuálne najmenším **d(u)**. Preto je jeho vzdialenosť v okamihu uzavretia definitívne optimálna.

### Na čo si dať pozor
- Dijkstrov algoritmus **nefunguje so zápornými váhami hrán**.
- Nekonči hneď, keď cieľ dostane prvú konečnú hodnotu — skončíš až po jeho uzavretí.
- Pri orientovanom grafe sleduj smer šípok: hrana **u → v** zlepšuje iba vrchol **v**.`,

  cpm10: `### Ako postupovať
1. Graf úloh je orientovaný acyklický graf (**DAG**) od štartu **S(0)** po koniec **E(0)**, kde každá úloha má trvanie **pt(v)**.
2. **Spätný prechod (proti šípkam):** Pre koniec platí **ct(E) = 0**. Pre každú ďalšiu úlohu **v** spočítaj **ct(v) = pt(v) + max ct(následníkov)** — pri vetvení vždy vyberáš **najväčšiu** hodnotu.
3. **Kritická cesta:** Začni v **S** a vždy pokračuj do následníka s **najväčším ct(v)** až do **E**. Dĺžka kritickej cesty je najkratší možný čas dokončenia projektu.
4. **Dolná hranica OPT pre 2 procesory:** Platí **OPT ≥ max(dĺžka kritickej cesty, ⌈∑pt / 2⌉)**. Úlohy sa v rozvrhu prioritizujú zostupne podľa **ct(v)**.

### Prečo to funguje
Hodnota **ct(v)** udáva najdlhší čas, ktorý ešte projekt potrebuje od začiatku úlohy **v** až do konca **E**. Ak sa úloha na kritickej ceste omešká o 1 jednotku, omešká sa celý projekt.

### Na čo si dať pozor
- Pri vetvení smerom od konca vyberáš **maximum**, nie minimum ani súčet následníkov.
- Na kritickej ceste neplatí, že úloha s najväčším **pt(v)** musí byť kritická — rozhoduje celkové **ct(v)**.`,
};

export const CV10_IDS = new Set(cv10Modules.map((m) => m.id));
export const isCv10 = (id) => CV10_IDS.has(id);

const LETTERS = "ABCDEFGHIJ";

function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

export function degMinus(g, v) {
  return g.edges.filter((e) => e.b === v).length;
}

export function degPlus(g, v) {
  return g.edges.filter((e) => e.a === v).length;
}

export function outgoingEdges(g, u) {
  return g.edges
    .filter((e) => (g.directed ? e.a === u : e.a === u || e.b === u))
    .map((e) => ({
      edge: e,
      to: e.a === u ? e.b : e.a,
      weight: e.weight,
    }));
}

export function solveDijkstra(g, start) {
  const dist = Object.fromEntries(
    g.vertices.map((v) => [v, v === start ? 0 : Infinity]),
  );
  const pred = Object.fromEntries(g.vertices.map((v) => [v, null]));
  const closed = new Set();

  while (closed.size < g.vertices.length) {
    let best = null;
    for (const v of g.vertices) {
      if (closed.has(v)) continue;
      if (best === null || dist[v] < dist[best]) best = v;
    }
    if (best === null || !Number.isFinite(dist[best])) break;
    closed.add(best);
    for (const { to, weight } of outgoingEdges(g, best)) {
      if (closed.has(to)) continue;
      const cand = dist[best] + weight;
      if (cand < dist[to]) {
        dist[to] = cand;
        pred[to] = best;
      }
    }
  }
  return { dist, pred };
}

export function reconstructPath(pred, start, target) {
  const path = [];
  let cur = target;
  const seen = new Set();
  while (cur != null && !seen.has(cur)) {
    seen.add(cur);
    path.push(cur);
    if (cur === start) return path.reverse();
    cur = pred[cur];
  }
  return [];
}

function makeDigraph10(level, rng) {
  const cfg = {
    easy: { n: 4, m: 6 },
    medium: { n: 5, m: 9 },
    hard: { n: 6, m: 12 },
    fiit: { n: 7, m: 15 },
  }[level] || { n: 5, m: 9 };

  const vertices = LETTERS.slice(0, cfg.n).split("");
  const edges = [];
  let id = 1;
  let guard = 0;
  while (edges.length < cfg.m && guard < 120) {
    guard++;
    const a = vertices[Math.floor(rng() * cfg.n)];
    const b = vertices[Math.floor(rng() * cfg.n)];
    if (a === b) continue;
    if (edges.some((e) => e.a === a && e.b === b)) continue;
    edges.push({ id: id++, a, b });
  }
  const g = { vertices, edges, directed: true, weighted: false };
  const focus = vertices[Math.floor(rng() * vertices.length)];
  const variant = Math.floor(rng() * 4);
  const dm = degMinus(g, focus);
  const dp = degPlus(g, focus);
  const variants = [
    {
      question: `Urči vstupný stupeň deg⁻(${focus}) — počet šípok vchádzajúcich do vrcholu ${focus}.`,
      answer: dm,
      explain: `Do vrcholu ${focus} vchádzajú hrany: ${
        edges.filter((e) => e.b === focus).map((e) => `${e.a}→${e.b}`).join(", ") || "žiadne"
      }. Preto deg⁻(${focus}) = ${dm}.`,
    },
    {
      question: `Urči výstupný stupeň deg⁺(${focus}) — počet šípok vychádzajúcich z vrcholu ${focus}.`,
      answer: dp,
      explain: `Z vrcholu ${focus} vychádzajú hrany: ${
        edges.filter((e) => e.a === focus).map((e) => `${e.a}→${e.b}`).join(", ") || "žiadne"
      }. Preto deg⁺(${focus}) = ${dp}.`,
    },
    {
      question: `Urči celkový stupeň vrcholu ${focus}: deg⁻(${focus}) + deg⁺(${focus}).`,
      answer: dm + dp,
      explain: `deg⁻(${focus}) = ${dm} a deg⁺(${focus}) = ${dp}, spolu ${dm} + ${dp} = ${dm + dp}.`,
    },
    {
      question: `Aký je súčet všetkých výstupných stupňov ∑deg⁺(x) v tomto digrafe?`,
      answer: edges.length,
      explain: `V každom digrafe platí ∑deg⁻(x) = ∑deg⁺(x) = |A| = ${edges.length}.`,
    },
  ];
  const chosen = variants[variant];
  return {
    id: "digraph10",
    g,
    start: variant === 3 ? "" : focus,
    focus: variant === 3 ? "" : focus,
    variant,
    question: chosen.question,
    answer: chosen.answer,
    explain: chosen.explain,
  };
}

function makeDtsp10(level, rng) {
  const n = { easy: 3, medium: 4, hard: 4, fiit: 5 }[level] || 4;
  const maxW = { easy: 15, medium: 20, hard: 25, fiit: 30 }[level] || 20;
  const vertices = LETTERS.slice(0, n).split("");
  const edges = [];
  let id = 1;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      if (i === j) continue;
      let w = randInt(rng, 2, maxW);
      // Encourage asymmetric weights w(a->b) != w(b->a)
      const rev = edges.find((e) => e.a === vertices[j] && e.b === vertices[i]);
      if (rev && rev.weight === w) w = (w % maxW) + 1;
      edges.push({ id: id++, a: vertices[i], b: vertices[j], weight: w });
    }
  }
  const g = { vertices, edges, directed: true, weighted: true };
  const start = vertices[Math.floor(rng() * n)];
  return {
    id: "dtsp10",
    g,
    start,
  };
}

function makeDijkstra10(level, rng) {
  const config = {
    easy: { n: 4, extra: 2, maxW: 12, directed: false },
    medium: { n: 5, extra: 3, maxW: 16, directed: false },
    hard: { n: 6, extra: 5, maxW: 20, directed: rng() < 0.5 },
    fiit: { n: 7, extra: 6, maxW: 25, directed: rng() < 0.6 },
  }[level] || { n: 5, extra: 3, maxW: 16, directed: false };

  const vertices = LETTERS.slice(0, config.n).split("");
  const start = vertices[0];

  for (let attempt = 0; attempt < 30; attempt++) {
    const edges = [];
    let eid = 1;
    const hasEdge = (a, b) =>
      edges.some((e) =>
        config.directed
          ? e.a === a && e.b === b
          : (e.a === a && e.b === b) || (e.a === b && e.b === a),
      );
    const addEdge = (a, b, w) => {
      if (a === b || hasEdge(a, b)) return false;
      edges.push({ id: eid++, a, b, weight: w });
      return true;
    };

    for (let i = 1; i < vertices.length; i++) {
      const parentIdx = Math.floor(rng() * i);
      addEdge(
        vertices[parentIdx],
        vertices[i],
        randInt(rng, 2, Math.max(5, Math.floor(config.maxW * 0.7))),
      );
    }

    let added = 0;
    let guard = 0;
    while (added < config.extra && guard < 80) {
      guard++;
      const i = Math.floor(rng() * vertices.length);
      const j = Math.floor(rng() * vertices.length);
      if (i === j) continue;
      const a = config.directed ? vertices[Math.min(i, j)] : vertices[i];
      const b = config.directed ? vertices[Math.max(i, j)] : vertices[j];
      if (addEdge(a, b, randInt(rng, 1, config.maxW))) added++;
    }

    const g = {
      vertices,
      edges,
      directed: config.directed,
      weighted: true,
    };

    const { dist, pred } = solveDijkstra(g, start);
    if (!vertices.every((v) => Number.isFinite(dist[v]))) continue;

    const sortedTargets = vertices
      .slice(1)
      .map((v) => ({
        v,
        hops: reconstructPath(pred, start, v).length - 1,
        d: dist[v],
      }))
      .sort((x, y) => y.hops - x.hops || y.d - x.d);
    const target = sortedTargets[0].v;

    if (sortedTargets[0].hops >= 2 || attempt === 29) {
      return {
        id: "dijkstra10",
        g,
        start,
        target,
        optimum: dist[target],
        optimalPath: reconstructPath(pred, start, target),
        solutionDist: dist,
        solutionPred: pred,
      };
    }
  }

  const g = {
    vertices: ["A", "B", "C", "D"],
    edges: [
      { id: 1, a: "A", b: "B", weight: 2 },
      { id: 2, a: "A", b: "C", weight: 7 },
      { id: 3, a: "B", b: "C", weight: 3 },
      { id: 4, a: "B", b: "D", weight: 9 },
      { id: 5, a: "C", b: "D", weight: 2 },
    ],
    directed: false,
    weighted: true,
  };
  const { dist, pred } = solveDijkstra(g, "A");
  return {
    id: "dijkstra10",
    g,
    start: "A",
    target: "D",
    optimum: dist.D,
    optimalPath: reconstructPath(pred, "A", "D"),
    solutionDist: dist,
    solutionPred: pred,
  };
}

function makeCpm10(level, rng) {
  // Build a clean layered DAG: S(0) -> Layer 1 -> Layer 2 (-> Layer 3) -> E(0)
  const layerTemplates = {
    easy: [
      ["A", "B"],
      ["C", "D"],
    ],
    medium: [
      ["A", "B"],
      ["C", "D"],
      ["F"],
    ],
    hard: [
      ["A", "B"],
      ["C", "D"],
      ["F", "G"],
    ],
    fiit: [
      ["A", "B", "C"],
      ["D", "F"],
      ["G", "H"],
    ],
  };
  const layers = layerTemplates[level] || layerTemplates.medium;
  const tasks = layers.flat();
  const vertices = ["S", ...tasks, "E"];
  const pt = { S: 0, E: 0 };
  for (const t of tasks) pt[t] = randInt(rng, 1, level === "easy" ? 6 : 8);

  const edges = [];
  let eid = 1;
  const addEdge = (a, b) => {
    if (edges.some((e) => e.a === a && e.b === b)) return;
    edges.push({ id: eid++, a, b });
  };

  // Connect S to all layer 0
  for (const v of layers[0]) addEdge("S", v);
  // Connect each layer l to layer l+1 ensuring every node has >=1 out and >=1 in
  for (let l = 0; l < layers.length - 1; l++) {
    const cur = layers[l];
    const nxt = layers[l + 1];
    for (let i = 0; i < cur.length; i++) {
      addEdge(cur[i], nxt[i % nxt.length]);
    }
    for (let j = 0; j < nxt.length; j++) {
      if (!edges.some((e) => e.b === nxt[j])) {
        addEdge(cur[j % cur.length], nxt[j]);
      }
    }
    // Add 1-2 cross edges for genuine branching decisions
    const extraTarget = cur.length > 1 && nxt.length > 1 ? 1 + (rng() < 0.5 ? 1 : 0) : 0;
    for (let k = 0; k < extraTarget; k++) {
      const a = cur[Math.floor(rng() * cur.length)];
      const b = nxt[Math.floor(rng() * nxt.length)];
      addEdge(a, b);
    }
  }
  // Connect last layer to E
  for (const v of layers[layers.length - 1]) addEdge(v, "E");
  // Optional skip edge on hard/fiit from layer 0 to layer 2
  if ((level === "hard" || level === "fiit") && layers.length >= 3 && rng() < 0.55) {
    const a = layers[0][Math.floor(rng() * layers[0].length)];
    const b = layers[2][Math.floor(rng() * layers[2].length)];
    addEdge(a, b);
  }

  // Compute exact backward critical times ct(v)
  const succ = Object.fromEntries(vertices.map((v) => [v, []]));
  for (const e of edges) succ[e.a].push(e.b);

  const reverseOrder = [...tasks].reverse();
  const ct = { E: 0 };
  for (const v of reverseOrder) {
    const bestSucc = Math.max(...succ[v].map((w) => ct[w]));
    ct[v] = pt[v] + bestSucc;
  }
  ct.S = Math.max(...succ.S.map((w) => ct[w]));

  // Find one canonical critical path S -> ... -> E
  const criticalPath = ["S"];
  let curV = "S";
  while (curV !== "E") {
    const nexts = succ[curV];
    const maxNext = Math.max(...nexts.map((w) => ct[w]));
    const chosen = nexts.find((w) => ct[w] === maxNext);
    criticalPath.push(chosen);
    curV = chosen;
  }

  // Compute clean left-to-right coordinates for GraphCanvas (BASE_W=480, BASE_H=485)
  const allCols = [["S"], ...layers, ["E"]];
  const positions = {};
  const xStart = 44;
  const xEnd = 436;
  const xStep = (xEnd - xStart) / (allCols.length - 1);
  allCols.forEach((col, ci) => {
    const x = Math.round(xStart + ci * xStep);
    const span = col.length === 1 ? 0 : col.length === 2 ? 150 : 230;
    const yTop = 212 - span / 2;
    const yStep = col.length > 1 ? span / (col.length - 1) : 0;
    col.forEach((v, ri) => {
      positions[v] = { x, y: Math.round(yTop + ri * yStep) };
    });
  });

  const sumPt = tasks.reduce((acc, t) => acc + pt[t], 0);
  const opt2 = Math.max(ct.S, Math.ceil(sumPt / 2));
  const priorityList = [...tasks].sort((a, b) => ct[b] - ct[a] || a.localeCompare(b));

  const g = {
    vertices,
    edges,
    directed: true,
    weighted: false,
    positions,
    vertexBadges: Object.fromEntries(vertices.map((v) => [v, `(${pt[v]})`])),
  };

  return {
    id: "cpm10",
    g,
    start: "S",
    target: "E",
    tasks,
    reverseOrder,
    pt,
    solutionCt: ct,
    succ,
    criticalLength: ct.S,
    criticalPath,
    sumPt,
    opt2,
    priorityList,
  };
}

export function make10(moduleId, level, rng = Math.random) {
  if (moduleId === "digraph10") return makeDigraph10(level, rng);
  if (moduleId === "dtsp10") return makeDtsp10(level, rng);
  if (moduleId === "cpm10") return makeCpm10(level, rng);
  return makeDijkstra10(level, rng);
}

export function initial10(q) {
  if (q.id === "digraph10") {
    return { phase: "answer", used: [], done: false };
  }
  if (q.id === "dtsp10") {
    return {
      phase: "pick",
      path: [q.start],
      cost: 0,
      used: [],
      done: false,
    };
  }
  if (q.id === "cpm10") {
    return {
      phase: "ct", // "ct" | "path" | "done"
      ct: { E: 0 },
      pendingCt: [...q.reverseOrder],
      path: ["S"],
      used: [],
      done: false,
    };
  }
  return {
    phase: "pick", // "pick" | "relax" | "done"
    dist: Object.fromEntries(
      q.g.vertices.map((v) => [v, v === q.start ? 0 : Infinity]),
    ),
    pred: Object.fromEntries(q.g.vertices.map((v) => [v, null])),
    closed: [],
    current: null,
    pendingRelax: [],
    used: [],
    done: false,
  };
}

function minOpenCandidates(g, s) {
  const open = g.vertices.filter(
    (v) => !s.closed.includes(v) && Number.isFinite(s.dist[v]),
  );
  if (!open.length) return [];
  const minD = Math.min(...open.map((v) => s.dist[v]));
  return open.filter((v) => s.dist[v] === minD);
}

function buildPendingRelaxations(g, u, dist, closed) {
  const byTarget = new Map();
  for (const { edge, to, weight } of outgoingEdges(g, u)) {
    if (closed.includes(to)) continue;
    const cand = dist[u] + weight;
    if (cand < dist[to]) {
      const prev = byTarget.get(to);
      if (!prev || cand < prev.expected) {
        byTarget.set(to, {
          to,
          edgeId: edge.id,
          weight,
          expected: cand,
        });
      }
    }
  }
  return [...byTarget.values()].sort((a, b) => a.to.localeCompare(b.to));
}

function computeTreeEdges(g, pred) {
  const ids = [];
  for (const [v, p] of Object.entries(pred)) {
    if (!p) continue;
    const candidates = g.edges.filter((e) =>
      g.directed
        ? e.a === p && e.b === v
        : (e.a === p && e.b === v) || (e.a === v && e.b === p),
    );
    if (candidates.length) {
      candidates.sort((a, b) => a.weight - b.weight);
      ids.push(candidates[0].id);
    }
  }
  return ids;
}

function dtspPick(q, s, v) {
  if (s.done) return { error: "Orientovaný cyklus je už dokončený." };
  const cur = s.path[s.path.length - 1];
  const unvisited = q.g.vertices.filter((x) => !s.path.includes(x));
  if (!unvisited.includes(v)) {
    return {
      error: `Vrchol ${v} je už navštívený. Vyber nenavštívený vrchol (${unvisited.join(", ")}).`,
    };
  }
  const outgoing = unvisited.map((u) => {
    const e = q.g.edges.find((x) => x.a === cur && x.b === u);
    return { to: u, edge: e, w: e.weight };
  });
  const minW = Math.min(...outgoing.map((x) => x.w));
  const best = outgoing.filter((x) => x.w === minW);
  if (!best.some((x) => x.to === v)) {
    const chosenW = outgoing.find((x) => x.to === v).w;
    return {
      error: `Hrana ${cur}→${v} má váhu ${chosenW}, ale najlacnejšia vychádzajúca hrana z ${cur} má váhu ${minW} (${best.map((x) => `${cur}→${x.to}`).join(" alebo ")}).`,
    };
  }
  const stepEdge = best.find((x) => x.to === v).edge;
  const nextPath = [...s.path, v];
  const used = [...s.used, stepEdge.id];
  let cost = s.cost + stepEdge.weight;
  if (nextPath.length === q.g.vertices.length) {
    const backEdge = q.g.edges.find((x) => x.a === v && x.b === q.start);
    nextPath.push(q.start);
    used.push(backEdge.id);
    cost += backEdge.weight;
    return {
      state: { phase: "done", path: nextPath, cost, used, done: true },
      note: `Cyklus uzavretý návratom ${v}→${q.start} (váha ${backEdge.weight}). Celková cena: ${cost}.`,
    };
  }
  return {
    state: { phase: "pick", path: nextPath, cost, used, done: false },
    note: `Pridaná šípka ${cur}→${v} (váha ${stepEdge.weight}). Pokračuj z vrcholu ${v}.`,
  };
}

function cpmPickPath(q, s, v) {
  if (s.done) return { error: "Kritická cesta je už nájdená." };
  if (s.phase !== "path") {
    return {
      error: `Najprv vypočítaj hodnotu ct(${s.pendingCt[0]}) od konca proti šípkam.`,
    };
  }
  const cur = s.path[s.path.length - 1];
  const nexts = q.succ[cur] || [];
  if (!nexts.includes(v)) {
    return {
      error: `Z vrcholu ${cur} nevedie šípka do ${v}. Následníci sú: ${nexts.join(", ")}.`,
    };
  }
  const maxCt = Math.max(...nexts.map((w) => q.solutionCt[w]));
  const best = nexts.filter((w) => q.solutionCt[w] === maxCt);
  if (!best.includes(v)) {
    return {
      error: `Vrchol ${v} má ct(${v}) = ${q.solutionCt[v]}, ale maximálne ct medzi následníkmi z ${cur} je ${maxCt} (${best.join(" alebo ")}).`,
    };
  }
  const edge = q.g.edges.find((e) => e.a === cur && e.b === v);
  const nextPath = [...s.path, v];
  const used = [...s.used, edge.id];
  const done = v === "E";
  return {
    state: {
      ...s,
      phase: done ? "done" : "path",
      path: nextPath,
      used,
      done,
    },
    note: done
      ? `Kritická cesta: ${nextPath.join(" → ")} · dĺžka ${q.criticalLength}. OPT (2 procesory) ≥ ${q.opt2}.`
      : `Pridaný kritický vrchol ${v} (ct = ${q.solutionCt[v]}). Pokračuj k E.`,
  };
}

function cpmFillCt(q, s, rawValue) {
  if (s.done) return { error: "Úloha je už dokončená." };
  if (s.phase !== "ct" || !s.pendingCt.length) {
    return { error: "Všetky hodnoty ct(v) sú vyplnené. Klikni na vrcholy kritickej cesty." };
  }
  const v = s.pendingCt[0];
  const parsed = Number(String(rawValue).trim());
  if (String(rawValue).trim() === "" || !Number.isFinite(parsed)) {
    return { error: `Zadaj číselnú hodnotu ct(${v}).` };
  }
  const expected = q.solutionCt[v];
  if (parsed !== expected) {
    const succTerms = q.succ[v].map((w) => `ct(${w})=${s.ct[w]}`).join(", ");
    return {
      error: `Nesprávne ct(${v}). Spočítaj pt(${v}) + max(${succTerms}), kde pt(${v}) = ${q.pt[v]}.`,
    };
  }
  const ct = { ...s.ct, [v]: expected };
  const remaining = s.pendingCt.slice(1);
  const toPath = remaining.length === 0;
  if (toPath) ct.S = q.solutionCt.S;
  return {
    state: {
      ...s,
      phase: toPath ? "path" : "ct",
      ct,
      pendingCt: remaining,
    },
    note: toPath
      ? `Všetky hodnoty ct(v) hotové (ct(S) = ${q.criticalLength}). Teraz vyklikaj kritickú cestu zo S do E.`
      : `ct(${v}) = ${expected}. Pokračuj úlohou ${remaining[0]}.`,
  };
}

export function pickVertex10(q, s, v) {
  if (q.id === "dtsp10") return dtspPick(q, s, v);
  if (q.id === "cpm10") return cpmPickPath(q, s, v);
  if (q.id === "digraph10") return { error: "Zadaj číselnú odpoveď." };

  if (s.done) return { error: "Algoritmus je už dokončený." };
  if (s.phase !== "pick") {
    const next = s.pendingRelax[0];
    return {
      error: `Najprv dokonči relaxáciu suseda ${next.to} z vrcholu ${s.current} (zadaj novú vzdialenosť d(${next.to})).`,
    };
  }
  if (s.closed.includes(v)) {
    return {
      error: `Vrchol ${v} je už uzavretý (d(${v}) = ${s.dist[v]}). Vyber neuzavretý vrchol.`,
    };
  }
  const best = minOpenCandidates(q.g, s);
  if (!best.includes(v)) {
    const minVal = s.dist[best[0]];
    const chosenVal = Number.isFinite(s.dist[v]) ? s.dist[v] : "∞";
    return {
      error: `Vrchol ${v} má d(${v}) = ${chosenVal}, ale najmenšia vzdialenosť medzi neuzavretými vrcholmi je ${minVal} (${best.join(" alebo ")}).`,
    };
  }

  const closed = [...s.closed, v];
  const pending = buildPendingRelaxations(q.g, v, s.dist, closed);
  const allClosed = closed.length === q.g.vertices.length;
  const nextCandidates = minOpenCandidates(q.g, { ...s, closed });

  if (pending.length > 0) {
    return {
      state: {
        ...s,
        phase: "relax",
        closed,
        current: v,
        pendingRelax: pending,
        used: computeTreeEdges(q.g, s.pred),
        done: false,
      },
      note: `Vrchol ${v} uzavretý (d(${v}) = ${s.dist[v]}). Relaxuj zlepšených susedov: ${pending.map((p) => p.to).join(", ")}.`,
    };
  }

  const done = allClosed || nextCandidates.length === 0;
  return {
    state: {
      ...s,
      phase: done ? "done" : "pick",
      closed,
      current: v,
      pendingRelax: [],
      used: computeTreeEdges(q.g, s.pred),
      done,
    },
    note: done
      ? `Všetky vrcholy uzavreté. Najkratšia cesta ${q.start} → ${q.target}: ${q.optimalPath.join(" → ")} (cena ${q.optimum}).`
      : `Vrchol ${v} uzavretý (d(${v}) = ${s.dist[v]}). Žiadny neuzavretý sused sa nezlepšil.`,
  };
}

export function relaxValue10(q, s, rawValue) {
  if (q.id === "cpm10") return cpmFillCt(q, s, rawValue);
  if (s.done) return { error: "Algoritmus je už dokončený." };
  if (s.phase !== "relax" || !s.pendingRelax.length) {
    return { error: "Teraz vyber neuzavretý vrchol s najmenšou vzdialenosťou." };
  }
  const target = s.pendingRelax[0];
  const parsed = Number(String(rawValue).trim());
  if (String(rawValue).trim() === "" || !Number.isFinite(parsed)) {
    return {
      error: `Zadaj číselnú hodnotu novej vzdialenosti d(${target.to}) cez vrchol ${s.current}.`,
    };
  }
  if (parsed !== target.expected) {
    return {
      error: `Nesprávna relaxácia pre ${target.to}: d(${s.current}) = ${s.dist[s.current]}, váha hrany ${s.current}${q.g.directed ? "→" : "–"}${target.to} je ${target.weight}. Spočítaj d(${s.current}) + w.`,
    };
  }

  const dist = { ...s.dist, [target.to]: target.expected };
  const pred = { ...s.pred, [target.to]: s.current };
  const remaining = s.pendingRelax.slice(1);
  const used = computeTreeEdges(q.g, pred);
  const done =
    remaining.length === 0 &&
    (s.closed.length === q.g.vertices.length ||
      minOpenCandidates(q.g, { ...s, dist }).length === 0);

  return {
    state: {
      ...s,
      phase: done ? "done" : remaining.length ? "relax" : "pick",
      dist,
      pred,
      pendingRelax: remaining,
      used,
      done,
    },
    note: remaining.length
      ? `d(${target.to}) = ${target.expected} cez ${s.current}. Pokračuj relaxáciou vrcholu ${remaining[0].to}.`
      : done
        ? `Hotovo! Najkratšia cesta ${q.start} → ${q.target}: ${q.optimalPath.join(" → ")} (cena ${q.optimum}).`
        : `d(${target.to}) = ${target.expected} cez ${s.current}. Vyber ďalší neuzavretý vrchol s najmenším d(v).`,
  };
}

export function hint10(q, s) {
  if (s.done) return null;
  if (q.id === "digraph10") {
    return { type: "answer", value: q.answer, note: q.explain };
  }
  if (q.id === "dtsp10") {
    const cur = s.path[s.path.length - 1];
    const unvisited = q.g.vertices.filter((x) => !s.path.includes(x));
    if (!unvisited.length) return null;
    const outgoing = unvisited
      .map((u) => ({
        to: u,
        w: q.g.edges.find((e) => e.a === cur && e.b === u).weight,
      }))
      .sort((a, b) => a.w - b.w || a.to.localeCompare(b.to));
    return { type: "pick", v: outgoing[0].to };
  }
  if (q.id === "cpm10") {
    if (s.phase === "ct" && s.pendingCt.length) {
      return { type: "relax", value: q.solutionCt[s.pendingCt[0]] };
    }
    if (s.phase === "path") {
      const cur = s.path[s.path.length - 1];
      const nexts = q.succ[cur] || [];
      const maxCt = Math.max(...nexts.map((w) => q.solutionCt[w]));
      const best = nexts.find((w) => q.solutionCt[w] === maxCt);
      return best ? { type: "pick", v: best } : null;
    }
    return null;
  }
  if (s.phase === "pick") {
    const best = minOpenCandidates(q.g, s);
    return best.length ? { type: "pick", v: best[0] } : null;
  }
  if (s.phase === "relax" && s.pendingRelax.length) {
    return { type: "relax", value: s.pendingRelax[0].expected };
  }
  return null;
}

export function getPrompt10(q) {
  if (q.id === "digraph10") return q.question;
  if (q.id === "dtsp10") {
    return `Orientovaný Nearest Neighbor zo štartu ${q.start} (čítaj váhy šípok z riadka do stĺpca).`;
  }
  if (q.id === "cpm10") {
    return `Kritická cesta (CPM): vypočítaj ct(v) od konca proti šípkam a vyznač kritickú cestu S → E.`;
  }
  return `Dijkstrov algoritmus zo štartu ${q.start} (cieľ ${q.target}, ${q.g.directed ? "orientovaný" : "neorientovaný"} graf).`;
}

export { degree };
