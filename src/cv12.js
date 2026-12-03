export const cv12Modules = [
  {
    id: "flow12",
    icon: "⇶",
    title: "Maximálny tok a Min-Cut",
    description: "Augmenting Flow krok po kroku a overenie minimálneho rezu",
    prompt: "Nájdi maximálny tok zo zdroja S do stoku T pomocou zlepšujúcich ciest.",
  },
  {
    id: "matching12",
    icon: "⇌",
    title: "Párovanie v bipartitnom grafe",
    description: "Maximálne a dokonalé párovanie, augmentujúce cesty a König",
    prompt: "Zväčši počiatočné párovanie M na maximálne párovanie (klikaj dvojice vrcholov hrany).",
  },
];

export const cv12Theory = {
  flow12: `### Ako postupovať
1. Každá orientovaná hrana má **tok / kapacitu** (na začiatku **0 / c**). Tok na hrane musí spĺňať **0 ≤ f(e) ≤ c(e)** a v každom vnútornom vrchole platí **prítok = odtok**.
2. Hľadaj **zlepšujúcu (augmentujúcu) cestu** zo zdroja **S** do stoku **T**:
   - po **doprednej hrane** (**u → v**), ak má voľnú kapacitu **c − f > 0**,
   - alebo po **spätnej hrane** (**v → u**), ak po nej už tečie kladný tok **f > 0** (tok môžeme presmerovať).
3. Úzke hrdlo cesty **Δ** je minimum zo zvyškových kapacít jej hrán. Pridaj **Δ** k dopredným hranám a odčítaj **Δ** od spätných hrán.
4. Opakuj, kým existuje zlepšujúca cesta zo **S** do **T**.
5. **Min-Cut (minimálny rez):** Keď už zo **S** do **T** nevedie žiadna cesta po nenasytených hranách, množina vrcholov dosiahnuteľných zo **S** tvorí rez s kapacitou presne rovnou maximálnemu toku.

### Prečo to funguje
**Max-Flow Min-Cut veta** (Ford-Fulkerson) zaručuje, že hodnota maximálneho toku sa rovná kapacite minimálneho **S–T** rezu. Keď už neexistuje žiadna zlepšujúca cesta, všetky hrany vychádzajúce z dosiahnuteľnej časti rezu sú nasýtené.

### Na čo si dať pozor
- Nezabudni na **spätné hrany**: niekedy treba znížiť tok po skôr použitej hrane, aby si pustil väčší celkový tok.
- Do kapacity rezu **(A, B)** rátaj iba hrany smerujúce **z A do B**, nie naopak.`,

  matching12: `### Ako postupovať
1. **Párovanie M** je množina hrán taká, že žiadne dve hrany v **M** nemajú spoločný vrchol (každý vrchol je spárovaný najviac raz).
2. **Alternujúca cesta** strieda hrany **mimo M** a hrany **v M**.
3. **Augmentujúca (rozšíriteľná) cesta** je alternujúca cesta, ktorá začína aj končí v **nespárovanom (voľnom) vrchole**. Prehodením jej hrán (vyhodíš hrany v M a pridáš hrany mimo M) zväčšíš veľkosť párovania **|M| o 1**.
4. **Maximálne párovanie** (maximum matching) má najväčší možný počet hrán — neexistuje k nemu žiadna augmentujúca cesta.
5. **Dokonalé párovanie** (perfect matching) pokrýva úplne **všetky vrcholy** grafu (**2·|M| = |V|**).

### Prečo to funguje
Podľa **Bergeho vety** je párovanie **M** maximálne vtedy a len vtedy, keď neexistuje žiadna **M-augmentujúca cesta**. V bipartitných grafoch navyše platí **Königova veta**: veľkosť maximálneho párovania sa rovná veľkosti **minimálneho pokrytia vrcholov**.

### Na čo si dať pozor
- Kliknutím na už vybranú hranu ju z párovania **odoberieš** — tak vieš ručne prehodiť hrany pozdĺž augmentujúcej cesty.
- Nie každý bipartitný graf má dokonalé párovanie (napr. ak sa veľkosti partícií líšia alebo porušujú Hallovu podmienku).`,
};

export const CV12_IDS = new Set(cv12Modules.map((m) => m.id));
export const isCv12 = (id) => CV12_IDS.has(id);

function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

// ============================================================================
// FLOW12: Ford-Fulkerson / Edmonds-Karp + Min-Cut
// ============================================================================

export function residualStep(g, flows, u, v) {
  const fwd = g.edges.find(
    (e) => e.a === u && e.b === v && e.weight - (flows[e.id] || 0) > 0,
  );
  if (fwd) {
    return {
      edge: fwd,
      dir: 1,
      residual: fwd.weight - (flows[fwd.id] || 0),
    };
  }
  const bwd = g.edges.find(
    (e) => e.a === v && e.b === u && (flows[e.id] || 0) > 0,
  );
  if (bwd) {
    return {
      edge: bwd,
      dir: -1,
      residual: flows[bwd.id] || 0,
    };
  }
  return null;
}

export function findAugmentingPath(g, flows) {
  const visited = new Set(["S"]);
  const parent = {};
  const queue = ["S"];
  while (queue.length) {
    const u = queue.shift();
    if (u === "T") {
      const path = ["T"];
      let cur = "T";
      while (cur !== "S") {
        cur = parent[cur];
        path.push(cur);
      }
      return path.reverse();
    }
    for (const v of g.vertices) {
      if (visited.has(v)) continue;
      if (residualStep(g, flows, u, v)) {
        visited.add(v);
        parent[v] = u;
        queue.push(v);
      }
    }
  }
  return null;
}

export function computeMinCut(g, flows) {
  const reachable = new Set(["S"]);
  const queue = ["S"];
  while (queue.length) {
    const u = queue.shift();
    for (const v of g.vertices) {
      if (reachable.has(v)) continue;
      if (residualStep(g, flows, u, v)) {
        reachable.add(v);
        queue.push(v);
      }
    }
  }
  const sSide = g.vertices.filter((v) => reachable.has(v));
  const tSide = g.vertices.filter((v) => !reachable.has(v));
  const cutEdges = g.edges.filter(
    (e) => reachable.has(e.a) && !reachable.has(e.b),
  );
  const capacity = cutEdges.reduce((acc, e) => acc + e.weight, 0);
  return { sSide, tSide, cutEdges, capacity };
}

export function solveMaxFlow(g) {
  const flows = Object.fromEntries(g.edges.map((e) => [e.id, 0]));
  let total = 0;
  let guard = 0;
  while (guard < 50) {
    guard++;
    const path = findAugmentingPath(g, flows);
    if (!path) break;
    const steps = [];
    for (let i = 0; i < path.length - 1; i++) {
      steps.push(residualStep(g, flows, path[i], path[i + 1]));
    }
    const delta = Math.min(...steps.map((st) => st.residual));
    for (const st of steps) {
      flows[st.edge.id] += st.dir * delta;
    }
    total += delta;
  }
  const minCut = computeMinCut(g, flows);
  return { maxFlow: total, minCut, flows };
}

function makeFlow12(level, rng) {
  const templates = {
    easy: {
      layers: [["A", "B"]],
      positions: {
        S: { x: 52, y: 212 },
        A: { x: 240, y: 112 },
        B: { x: 240, y: 312 },
        T: { x: 428, y: 212 },
      },
      arcs: [
        ["S", "A"],
        ["S", "B"],
        ["A", "B"],
        ["A", "T"],
        ["B", "T"],
      ],
      maxC: 8,
    },
    medium: {
      layers: [["A", "B"], ["C"]],
      positions: {
        S: { x: 46, y: 212 },
        A: { x: 185, y: 105 },
        B: { x: 185, y: 318 },
        C: { x: 310, y: 212 },
        T: { x: 434, y: 212 },
      },
      arcs: [
        ["S", "A"],
        ["S", "B"],
        ["A", "C"],
        ["B", "C"],
        ["A", "T"],
        ["B", "T"],
        ["C", "T"],
      ],
      maxC: 10,
    },
    hard: {
      layers: [
        ["A", "B"],
        ["C", "D"],
      ],
      positions: {
        S: { x: 44, y: 212 },
        A: { x: 175, y: 102 },
        B: { x: 175, y: 322 },
        C: { x: 305, y: 102 },
        D: { x: 305, y: 322 },
        T: { x: 436, y: 212 },
      },
      arcs: [
        ["S", "A"],
        ["S", "B"],
        ["A", "C"],
        ["A", "D"],
        ["B", "C"],
        ["B", "D"],
        ["C", "T"],
        ["D", "T"],
      ],
      maxC: 12,
    },
    fiit: {
      layers: [
        ["A", "B"],
        ["C", "D"],
      ],
      positions: {
        S: { x: 44, y: 212 },
        A: { x: 175, y: 98 },
        B: { x: 175, y: 326 },
        C: { x: 305, y: 98 },
        D: { x: 305, y: 326 },
        T: { x: 436, y: 212 },
      },
      arcs: [
        ["S", "A"],
        ["S", "B"],
        ["A", "B"],
        ["A", "C"],
        ["A", "D"],
        ["B", "D"],
        ["C", "D"],
        ["C", "T"],
        ["D", "T"],
      ],
      maxC: 14,
    },
  };
  const tpl = templates[level] || templates.medium;
  const vertices = ["S", ...tpl.layers.flat(), "T"];
  const edges = tpl.arcs.map(([a, b], idx) => ({
    id: idx + 1,
    a,
    b,
    weight: randInt(rng, 2, tpl.maxC),
  }));
  const g = {
    vertices,
    edges,
    directed: true,
    weighted: true,
    positions: tpl.positions,
  };
  const { maxFlow, minCut } = solveMaxFlow(g);
  return {
    id: "flow12",
    g,
    start: "S",
    target: "T",
    maxFlow,
    minCut,
  };
}

export function withFlowLabels(q, s) {
  return {
    ...q.g,
    edges: q.g.edges.map((e) => {
      const f = s.flows?.[e.id] || 0;
      return {
        ...e,
        flow: f,
        label: `${f}/${e.weight}`,
      };
    }),
  };
}

export function action12Flow(q, s, v) {
  if (s.done) return { error: "Maximálny tok je už dosiahnutý." };
  const cur = s.path[s.path.length - 1];
  if (v === cur) {
    return { error: `Práve stojíš vo vrchole ${cur}. Vyber nasledujúci vrchol cesty.` };
  }
  if (s.path.includes(v)) {
    return { error: `Vrchol ${v} je už v aktuálnej zlepšujúcej ceste (${s.path.join(" → ")}).` };
  }
  const step = residualStep(q.g, s.flows, cur, v);
  if (!step) {
    return {
      error: `Z ${cur} do ${v} neexistuje voľná dopredná kapacita (c − f > 0) ani spätný tok (f > 0).`,
    };
  }
  const nextPath = [...s.path, v];
  const nextPathEdges = [...s.pathEdges, step.edge.id];

  if (v !== "T") {
    return {
      state: {
        ...s,
        path: nextPath,
        pathEdges: nextPathEdges,
        used: nextPathEdges,
      },
      note:
        step.dir === 1
          ? `Dopredný krok ${cur}→${v} (voľná kapacita ${step.residual}). Pokračuj k T.`
          : `Spätný krok ${cur}←${v} (možno presmerovať ${step.residual}). Pokračuj k T.`,
    };
  }

  // Reached T: push bottleneck delta along nextPath
  const steps = [];
  for (let i = 0; i < nextPath.length - 1; i++) {
    steps.push(residualStep(q.g, s.flows, nextPath[i], nextPath[i + 1]));
  }
  const delta = Math.min(...steps.map((st) => st.residual));
  const flows = { ...s.flows };
  for (const st of steps) {
    flows[st.edge.id] = (flows[st.edge.id] || 0) + st.dir * delta;
  }
  const totalFlow = s.totalFlow + delta;
  const pushedLog = [...s.pushedLog, `${nextPath.join("→")} (+${delta})`];
  const more = findAugmentingPath(q.g, flows);
  const done = !more;
  const finalCut = done ? computeMinCut(q.g, flows) : null;
  const saturatedIds = q.g.edges
    .filter((e) => flows[e.id] === e.weight)
    .map((e) => e.id);

  return {
    state: {
      flows,
      path: ["S"],
      pathEdges: [],
      used: done ? saturatedIds : [],
      totalFlow,
      pushedLog,
      finalCut,
      done,
    },
    note: done
      ? `Maximálny tok = ${totalFlow}! Min-Cut: {${finalCut.sSide.join(", ")}} | {${finalCut.tSide.join(", ")}} (kapacita ${finalCut.capacity}).`
      : `Cesta ${nextPath.join(" → ")} zvýšila tok o +${delta} (spolu ${totalFlow}). Hľadaj ďalšiu zlepšujúcu cestu zo S.`,
  };
}

// ============================================================================
// MATCHING12: Bipartite Maximum Matching & Augmenting Path
// ============================================================================

function solveBipartiteMatching(left, right, edges) {
  const adj = Object.fromEntries(left.map((u) => [u, []]));
  for (const e of edges) {
    if (adj[e.a]) adj[e.a].push(e.b);
    else if (adj[e.b]) adj[e.b].push(e.a);
  }
  const matchR = {};
  const dfs = (u, seen) => {
    for (const v of adj[u]) {
      if (seen.has(v)) continue;
      seen.add(v);
      if (!matchR[v] || dfs(matchR[v], seen)) {
        matchR[v] = u;
        return true;
      }
    }
    return false;
  };
  let size = 0;
  for (const u of left) {
    if (dfs(u, new Set())) size++;
  }
  const matchedEdges = [];
  for (const [r, l] of Object.entries(matchR)) {
    const e = edges.find(
      (x) => (x.a === l && x.b === r) || (x.a === r && x.b === l),
    );
    if (e) matchedEdges.push(e.id);
  }
  return { maxSize: size, matchedEdges };
}

export function findMatchingAugmentingPath(q, usedIds) {
  const { left, g } = q;
  const matchedSet = new Set(usedIds);
  const mate = {};
  for (const e of g.edges) {
    if (matchedSet.has(e.id)) {
      mate[e.a] = e.b;
      mate[e.b] = e.a;
    }
  }
  const freeLeft = left.filter((u) => !mate[u]);
  if (!freeLeft.length) return null;

  // BFS for shortest alternating path from freeLeft to freeRight
  const queue = [...freeLeft];
  const parentEdge = {}; // vertex -> { prev, edge }
  const visited = new Set(freeLeft);

  while (queue.length) {
    const u = queue.shift(); // u is on left side
    for (const e of g.edges) {
      if (matchedSet.has(e.id)) continue;
      const v = e.a === u ? e.b : e.b === u ? e.a : null;
      if (!v || visited.has(v)) continue;
      visited.add(v);
      parentEdge[v] = { prev: u, edge: e };
      if (!mate[v]) {
        // Reconstruct augmenting path of edges & vertices
        const pathVerts = [v];
        const pathEdges = [];
        let cur = v;
        while (parentEdge[cur]) {
          pathEdges.push(parentEdge[cur].edge);
          cur = parentEdge[cur].prev;
          pathVerts.push(cur);
        }
        return {
          vertices: pathVerts.reverse(),
          edges: pathEdges.reverse(),
        };
      }
      // Follow matched edge from v back to left vertex w = mate[v]
      const w = mate[v];
      if (!visited.has(w)) {
        const mEdge = g.edges.find(
          (x) =>
            matchedSet.has(x.id) &&
            ((x.a === v && x.b === w) || (x.a === w && x.b === v)),
        );
        visited.add(w);
        parentEdge[w] = { prev: v, edge: mEdge };
        queue.push(w);
      }
    }
  }
  return null;
}

function makeMatching12(level, rng) {
  const cfg = {
    easy: { l: 3, r: 3, extra: 2 },
    medium: { l: 3, r: 4, extra: 3 },
    hard: { l: 4, r: 4, extra: 4 },
    fiit: { l: 4, r: 4, extra: 5 },
  }[level] || { l: 3, r: 4, extra: 3 };

  const left = "ABCDEF".slice(0, cfg.l).split("");
  const right = "123456".slice(0, cfg.r).split("");
  const vertices = [...left, ...right];

  const positions = {};
  const placeCol = (arr, x) => {
    const span = arr.length === 3 ? 220 : 280;
    const y0 = 212 - span / 2;
    const step = span / (arr.length - 1);
    arr.forEach((v, i) => {
      positions[v] = { x, y: Math.round(y0 + i * step) };
    });
  };
  placeCol(left, 120);
  placeCol(right, 360);

  for (let attempt = 0; attempt < 25; attempt++) {
    const edges = [];
    let id = 1;
    const add = (a, b) => {
      if (edges.some((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a)))
        return false;
      edges.push({ id: id++, a, b });
      return true;
    };

    // Ensure at least one path structure so non-trivial augmenting paths appear
    const minSide = Math.min(left.length, right.length);
    for (let i = 0; i < minSide; i++) {
      add(left[i], right[i]);
      if (i + 1 < right.length) add(left[i], right[i + 1]);
    }
    if (right.length > left.length) {
      add(left[left.length - 1], right[right.length - 1]);
    }
    let added = 0;
    let guard = 0;
    while (added < cfg.extra && guard < 60) {
      guard++;
      const a = left[Math.floor(rng() * left.length)];
      const b = right[Math.floor(rng() * right.length)];
      if (add(a, b)) added++;
    }

    const { maxSize, matchedEdges } = solveBipartiteMatching(left, right, edges);
    if (maxSize < 2) continue;

    // Pick an initial non-maximum matching (sub-optimal if possible so augmenting path has length >= 3)
    let initialUsed = [];
    const subOpt = edges.find((e) => e.a === left[0] && e.b === right[1]);
    if (subOpt && maxSize >= 3) {
      initialUsed = [subOpt.id];
      const second = edges.find(
        (e) =>
          e.a !== subOpt.a &&
          e.b !== subOpt.b &&
          e.a === left[1] &&
          e.b === right[2],
      );
      if (second && maxSize >= 4) initialUsed.push(second.id);
    } else {
      initialUsed = matchedEdges.slice(0, Math.max(1, maxSize - 2));
    }

    const g = {
      vertices,
      edges,
      directed: false,
      weighted: false,
      positions,
    };
    const perfectPossible = 2 * maxSize === vertices.length;
    return {
      id: "matching12",
      g,
      left,
      right,
      maxSize,
      perfectPossible,
      initialUsed,
    };
  }

  // Fallback
  const edges = [
    { id: 1, a: "A", b: "1" },
    { id: 2, a: "A", b: "2" },
    { id: 3, a: "B", b: "2" },
    { id: 4, a: "B", b: "3" },
    { id: 5, a: "C", b: "3" },
  ];
  return {
    id: "matching12",
    g: { vertices: ["A", "B", "C", "1", "2", "3"], edges, directed: false, weighted: false, positions },
    left: ["A", "B", "C"],
    right: ["1", "2", "3"],
    maxSize: 3,
    perfectPossible: true,
    initialUsed: [2],
  };
}

export function action12Matching(q, s, [a, b]) {
  if (a === b) return { error: "Vyber dva rôzne vrcholy hrany." };
  const e = q.g.edges.find(
    (x) => (x.a === a && x.b === b) || (x.a === b && x.b === a),
  );
  if (!e) {
    return { error: `Medzi vrcholmi ${a} a ${b} neexistuje hrana.` };
  }
  if (s.used.includes(e.id)) {
    const used = s.used.filter((id) => id !== e.id);
    return {
      state: { ...s, used, done: false },
      note: `Hrana ${e.a}–${e.b} odobraná z párovania M (|M| = ${used.length}).`,
    };
  }
  // Check neither endpoint is already matched
  const conflict = q.g.edges.find(
    (x) =>
      s.used.includes(x.id) &&
      (x.a === e.a || x.b === e.a || x.a === e.b || x.b === e.b),
  );
  if (conflict) {
    const shared =
      conflict.a === e.a || conflict.b === e.a ? e.a : e.b;
    return {
      error: `Vrchol ${shared} je už spárovaný hranou ${conflict.a}–${conflict.b}. Najprv ju odober kliknutím na ${conflict.a}, ${conflict.b} (alebo použi augmentujúcu cestu).`,
    };
  }
  const used = [...s.used, e.id];
  return {
    state: { ...s, used, done: false },
    note: `Hrana ${e.a}–${e.b} pridaná do párovania M (|M| = ${used.length}).`,
  };
}

export function checkMatching12(q, s) {
  const size = s.used.length;
  const aug = findMatchingAugmentingPath(q, s.used);
  if (size === q.maxSize && !aug) {
    const isPerfect = 2 * size === q.g.vertices.length;
    return {
      ok: true,
      title: `Správne! Maximálne párovanie má veľkosť |M| = ${size}.`,
      details: [
        isPerfect
          ? `Párovanie pokrýva všetkých ${q.g.vertices.length} vrcholov — je aj dokonalé (perfect matching).`
          : `Párovanie nie je dokonalé (2·${size} < ${q.g.vertices.length}), ale väčšie neexistuje.`,
        `Königova veta: minimálne pokrytie vrcholov má rovnakú veľkosť ${size}.`,
      ],
    };
  }
  return {
    ok: false,
    title: "Párovanie ešte nie je maximálne.",
    details: [
      `Aktuálne máš |M| = ${size}, ale maximum je ${q.maxSize}.`,
      aug
        ? `Existuje augmentujúca cesta: ${aug.vertices.join(" – ")} (prehoď jej hrany alebo klikni Nápoveda).`
        : "Skús pridať ďalšiu nezávislú hranu.",
    ],
  };
}

// ============================================================================
// PUBLIC CV12 API
// ============================================================================

export function make12(moduleId, level, rng = Math.random) {
  if (moduleId === "matching12") return makeMatching12(level, rng);
  return makeFlow12(level, rng);
}

export function initial12(q) {
  if (q.id === "matching12") {
    return { used: [...q.initialUsed], done: false };
  }
  return {
    flows: Object.fromEntries(q.g.edges.map((e) => [e.id, 0])),
    path: ["S"],
    pathEdges: [],
    used: [],
    totalFlow: 0,
    pushedLog: [],
    finalCut: null,
    done: false,
  };
}

export function hint12(q, s) {
  if (q.id === "flow12") {
    if (s.done) return null;
    // If user is mid-path, try continuing from current tip; otherwise start from S
    const cur = s.path[s.path.length - 1];
    const tryFrom = (startNode, blocked) => {
      const visited = new Set(blocked);
      const parent = {};
      const queue = [startNode];
      while (queue.length) {
        const u = queue.shift();
        if (u === "T") {
          const p = ["T"];
          let c = "T";
          while (c !== startNode) {
            c = parent[c];
            p.push(c);
          }
          return p.reverse();
        }
        for (const v of q.g.vertices) {
          if (visited.has(v)) continue;
          if (residualStep(q.g, s.flows, u, v)) {
            visited.add(v);
            parent[v] = u;
            queue.push(v);
          }
        }
      }
      return null;
    };
    const cont = tryFrom(cur, s.path);
    if (cont && cont.length >= 2) {
      return { type: "vertex", v: cont[1] };
    }
    const fresh = findAugmentingPath(q.g, s.flows);
    if (fresh && fresh.length >= 2) {
      return { type: "reset-and-vertex", v: fresh[1] };
    }
    return null;
  }

  // matching12: apply 1 augmenting path (M XOR P)
  const aug = findMatchingAugmentingPath(q, s.used);
  if (!aug) return null;
  const set = new Set(s.used);
  for (const e of aug.edges) {
    if (set.has(e.id)) set.delete(e.id);
    else set.add(e.id);
  }
  return {
    type: "augment",
    vertices: aug.vertices,
    nextUsed: [...set],
  };
}

export function getPrompt12(q) {
  if (q.id === "matching12") {
    return `Nájdi maximálne párovanie v bipartitnom grafe (partície {${q.left.join(",")}} a {${q.right.join(",")}}).`;
  }
  return `Maximálny tok zo S do T (Augmenting Flow): klikaj vrcholy zlepšujúcej cesty S → ... → T.`;
}
