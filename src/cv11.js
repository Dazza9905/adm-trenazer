import { components, degree } from "./graph.js";

export const cv11Modules = [
  {
    id: "trees11",
    icon: "⌥",
    title: "Stromy, lesy a kostry",
    description: "Acyklický graf, sieť (spojitý), strom, les a listy",
    prompt: "Označ všetky vlastnosti zobrazeného grafu (podľa definícií stromov).",
  },
  {
    id: "kruskal11",
    icon: "⋈",
    title: "Kruskalov algoritmus",
    description: "Minimálna kostra krok po kroku od najlacnejšej hrany",
    prompt: "Zostroj minimálnu kostru Kruskalovým algoritmom (zadávaj dvojice vrcholov hrany).",
  },
  {
    id: "prim11",
    icon: "❖",
    title: "Primov algoritmus",
    description: "Minimálna kostra zo štartu (aj orientovaný Prim na hard/FIIT)",
    prompt: "Zostroj minimálnu kostru Primovým algoritmom zo zadaného štartu.",
  },
  {
    id: "dfs11",
    icon: "↓",
    title: "Prehľadávanie do hĺbky (DFS)",
    description: "Krok za krokom s abecednou preferenciou a zásobníkom",
    prompt: "Prejdi všetky vrcholy algoritmom DFS zo štartu A (pri výbere preferuj abecedne najnižší).",
  },
  {
    id: "bfs11",
    icon: "≡",
    title: "Prehľadávanie do šírky (BFS)",
    description: "Krok za krokom po úrovniach s radom (queue)",
    prompt: "Prejdi všetky vrcholy algoritmom BFS zo štartu A (susedov pridávaj abecedne).",
  },
];

export const treeLabels = {
  acyclic: "Acyklický",
  connected: "Sieť (spojitý)",
  tree: "Strom",
  forest: "Les",
  hasCycle: "Obsahuje cyklus",
  hasLeaf: "Má list (deg = 1)",
};

export const cv11Theory = {
  trees11: `### Ako postupovať
1. **Acyklický graf** neobsahuje žiadny cyklus. Ak cyklus obsahuje, nie je ani strom, ani les.
2. **Sieť (spojitý graf)** má presne **1 komponent súvislosti** — medzi každou dvojicou vrcholov existuje cesta.
3. **Strom** je **acyklická sieť** (spojitý a bez cyklov). Pre strom s **n** vrcholmi vždy platí **|E| = n − 1**.
4. **Les** je ľubovoľný **acyklický graf** (nemusí byť spojitý — každý strom je teda zároveň lesom!).
5. **List** je vrchol stupňa **1**. Každý strom s aspoň 2 vrcholmi má aspoň dva listy.

### Prečo to funguje
Pridanie ľubovoľnej hrany do stromu vytvorí cyklus a odobratie ľubovoľnej hrany ho rozpojí. Kostra grafu **G** je podgraf na všetkých vrcholoch **V(G)**, ktorý je stromom.

### Na čo si dať pozor
- **Každý strom je zároveň lesom** (les je akýkoľvek acyklický graf, aj jednokomponentný).
- Samotný počet hrán **|E| = n − 1** nestačí na strom — graf musí byť aj **spojitý** (alebo acyklický).`,

  kruskal11: `### Ako postupovať
1. Usporiadaj všetky hrany grafu podľa váhy **od najlacnejšej po najdrahšiu**.
2. V každom kroku pridaj do kostry **najlacnejšiu ešte nepoužitú hranu**, ktorá s doteraz vybranými hranami **nevytvorí cyklus**.
3. Ak by hrana uzavrela cyklus, preskoč ju a zober ďalšiu najlacnejšiu.
4. Pri rovnakých váhach (remíze) môžeš zvoliť ktorúkoľvek platnú hranu bez cyklu.
5. Skonči, keď máš presne **n − 1 hrán** (všetky vrcholy sú prepojené).

### Prečo to funguje
Kruskalov algoritmus je **pažravý (greedy)** a na rozdiel od TSP (*cheapest link*) **nekontroluje stupeň vrcholu ≤ 2** — strom sa smie vetviť. Vlastnosť rezu zaručuje, že najlacnejšia bezpečná hrana vždy patrí do nejakej minimálnej kostry.

### Na čo si dať pozor
- V kostre smie mať vrchol stupeň 3, 4 aj viac — zakázaný je iba **cyklus**.
- Skonči presne po **n − 1** hranách; ďalšie hrany by už vytvorili cyklus.`,

  prim11: `### Ako postupovať
1. Začni so stromom obsahujúcim iba zadaný **štartovací vrchol**.
2. Kandidátmi v každom kroku sú všetky hrany, ktoré vedú **z vrcholu už v strome do vrcholu mimo stromu**.
3. Pri **orientovanom Primovom algoritme** berieš iba šípky smerujúce **zo stromu von** (**u → v**, kde **u ∈ strom**, **v ∉ strom**).
4. Pridaj **najlacnejšiu kandidátsku hranu** (pri remíze ľubovoľnú z najlacnejších) a pripoj jej nový vrchol do stromu.
5. Opakuj, kým strom neobsahuje všetkých **n** vrcholov (**n − 1** hrán).

### Prečo to funguje
Na rozdiel od *nearest neighbor* sa pri Primovi nemusíš pohnúť z posledného pridaného vrcholu — kandidátska hrana môže vychádzať z **ktoréhokoľvek** vrcholu doterajšieho stromu.

### Na čo si dať pozor
- Neber hranu medzi dvoma vrcholmi, ktoré sú **už oba v strome** (vytvorila by cyklus).
- Pri orientovanom grafe sleduj smer šípky: šípka z vonkajšieho vrcholu do stromu sa použiť nedá.`,

  dfs11: `### Ako postupovať
1. Začni v štartovacom vrchole **A**, označ ho ako navštívený a vlož ho na vrchol **zásobníka (stack)**.
2. Z aktuálneho vrcholu na vrchole zásobníka vyber **abecedne najnižší ešte nenavštívený susedný vrchol**.
3. Navštív ho a vlož na vrchol zásobníka — okamžite pokračuješ do hĺbky z tohto nového vrcholu.
4. Ak aktuálny vrchol nemá žiadneho nenavštíveného suseda, **vráť sa späť (backtracking)** po zásobníku k najbližšiemu predkovi, ktorý ešte má nenavštíveného suseda.
5. Algoritmus končí, keď sú navštívené všetky vrcholy.

### Prečo to funguje
Zásobník typu **LIFO** (posledný dnu, prvý von) automaticky preskúmava každú vetvu až na doraz skôr, než sa vráti k predchádzajúcim odbočkám.

### Na čo si dať pozor
- Ak máš na výber viac nenavštívených susedov, podľa cvičenia vždy zvoľ **abecedne prvého**.
- Pri slepej uličke sa vraciaš iba o toľko krokov, koľko treba na nájdenie najbližšieho vrcholu s voľným susedom.`,

  bfs11: `### Ako postupovať
1. Začni v štartovacom vrchole **A** (úroveň 0), označ ho ako navštívený a vlož do **radu (queue)**.
2. Zober vrchol na **začiatku radu (vľavo)** a postupne navštív všetkých jeho nenavštívených susedov v **abecednom poradí**.
3. Každého novo navštíveného suseda zaraď na **koniec radu (vpravo)** — jeho úroveň je o 1 väčšia ako úroveň aktuálneho vrcholu.
4. Keď aktuálny vrchol na začiatku radu už nemá nenavštívených susedov, vyhoď ho z radu a pokračuj ďalším vrcholom v rade.
5. Algoritmus končí po návšteve všetkých vrcholov.

### Prečo to funguje
Rad typu **FIFO** (prvý dnu, prvý von) zaručuje, že najprv sa spracujú všetky vrcholy vo vzdialenosti 1 hrany, potom 2 hrán atď. Úroveň vrcholu v BFS je presne **počet hrán najkratšej cesty** zo štartu.

### Na čo si dať pozor
- Nechoď hneď do hĺbky za novo objaveným susedom — najprv dokonči **všetkých** susedov vrcholu na začiatku radu.
- Susedov jedného vrcholu vyberaj vždy **abecedne**.`,
};

export const CV11_IDS = new Set(cv11Modules.map((m) => m.id));
export const isCv11 = (id) => CV11_IDS.has(id);

const LETTERS = "ABCDEFGHIJ";

function randInt(rng, min, max) {
  return min + Math.floor(rng() * (max - min + 1));
}

function edgeBetween(g, a, b) {
  return g.edges.find((e) =>
    g.directed
      ? e.a === a && e.b === b
      : (e.a === a && e.b === b) || (e.a === b && e.b === a),
  );
}

// Union-Find helper for Kruskal cycle checking
function dsu(vertices, usedEdges) {
  const parent = Object.fromEntries(vertices.map((v) => [v, v]));
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const union = (a, b) => {
    const ra = find(a);
    const rb = find(b);
    if (ra === rb) return false;
    parent[ra] = rb;
    return true;
  };
  for (const e of usedEdges) union(e.a, e.b);
  return { find, union };
}

export function treeProperties(g) {
  const comps = components(g);
  const connected = comps.length === 1;
  const acyclic = g.edges.length === g.vertices.length - comps.length;
  const hasCycle = !acyclic;
  const tree = connected && acyclic;
  const forest = acyclic;
  const leaves = g.vertices.filter((v) => degree(g, v) === 1);
  const hasLeaf = leaves.length > 0;
  return {
    acyclic,
    connected,
    tree,
    forest,
    hasCycle,
    hasLeaf,
    compCount: comps.length,
    leaves,
  };
}

function makeTrees11(level, rng) {
  const n = { easy: 4, medium: 5, hard: 6, fiit: 7 }[level] || 5;
  const vertices = LETTERS.slice(0, n).split("");
  const family = Math.floor(rng() * 4); // 0: tree, 1: forest, 2: connected+cycle, 3: disconnected+cycle
  const edges = [];
  let id = 1;
  const add = (a, b) => {
    if (a === b || edges.some((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a)))
      return false;
    edges.push({ id: id++, a, b });
    return true;
  };

  if (family === 0) {
    // Random tree
    for (let i = 1; i < n; i++) {
      add(vertices[Math.floor(rng() * i)], vertices[i]);
    }
  } else if (family === 1) {
    // Disconnected forest (2 components, each a tree)
    const split = Math.max(2, Math.floor(n / 2));
    for (let i = 1; i < split; i++) {
      add(vertices[Math.floor(rng() * i)], vertices[i]);
    }
    for (let i = split + 1; i < n; i++) {
      add(vertices[split + Math.floor(rng() * (i - split))], vertices[i]);
    }
  } else if (family === 2) {
    // Connected with at least 1 cycle
    for (let i = 1; i < n; i++) {
      add(vertices[Math.floor(rng() * i)], vertices[i]);
    }
    const extra = 1 + Math.floor(rng() * 2);
    let added = 0;
    let guard = 0;
    while (added < extra && guard < 60) {
      guard++;
      const a = vertices[Math.floor(rng() * n)];
      const b = vertices[Math.floor(rng() * n)];
      if (add(a, b)) added++;
    }
  } else {
    // Disconnected with a cycle in first component (size >= 3)
    const split = Math.max(3, n - 1);
    for (let i = 0; i < split; i++) {
      add(vertices[i], vertices[(i + 1) % split]);
    }
    for (let i = split + 1; i < n; i++) {
      add(vertices[split], vertices[i]);
    }
  }

  const g = { vertices, edges, directed: false, weighted: false };
  return {
    id: "trees11",
    g,
    props: treeProperties(g),
  };
}

function makeWeightedConnected(level, rng, allowDirected = false) {
  const cfg = {
    easy: { n: 4, extra: 2, maxW: 10 },
    medium: { n: 5, extra: 3, maxW: 14 },
    hard: { n: 6, extra: 4, maxW: 18 },
    fiit: { n: 7, extra: 5, maxW: 20 },
  }[level] || { n: 5, extra: 3, maxW: 14 };

  const directed = allowDirected && (level === "hard" || level === "fiit");
  const vertices = LETTERS.slice(0, cfg.n).split("");
  const edges = [];
  let id = 1;
  const has = (a, b) =>
    edges.some((e) =>
      directed
        ? e.a === a && e.b === b
        : (e.a === a && e.b === b) || (e.a === b && e.b === a),
    );
  const add = (a, b, w) => {
    if (a === b || has(a, b)) return false;
    edges.push({ id: id++, a, b, weight: w });
    return true;
  };

  // Spanning tree rooted at A so all vertices are reachable from A
  for (let i = 1; i < cfg.n; i++) {
    const p = Math.floor(rng() * i);
    add(vertices[p], vertices[i], randInt(rng, 1, cfg.maxW));
  }
  let added = 0;
  let guard = 0;
  while (added < cfg.extra && guard < 100) {
    guard++;
    const i = Math.floor(rng() * cfg.n);
    const j = Math.floor(rng() * cfg.n);
    if (i === j) continue;
    const a = directed ? vertices[Math.min(i, j)] : vertices[i];
    const b = directed ? vertices[Math.max(i, j)] : vertices[j];
    if (add(a, b, randInt(rng, 1, cfg.maxW))) added++;
  }
  return { vertices, edges, directed, weighted: true };
}

function makeTraversalGraph(level, rng) {
  const cfg = {
    easy: { n: 5, extra: 2 },
    medium: { n: 6, extra: 3 },
    hard: { n: 7, extra: 4 },
    fiit: { n: 8, extra: 5 },
  }[level] || { n: 6, extra: 3 };

  const vertices = LETTERS.slice(0, cfg.n).split("");
  const edges = [];
  let id = 1;
  const add = (a, b) => {
    if (
      a === b ||
      edges.some((e) => (e.a === a && e.b === b) || (e.a === b && e.b === a))
    )
      return false;
    edges.push({ id: id++, a, b });
    return true;
  };

  for (let i = 1; i < cfg.n; i++) {
    add(vertices[Math.floor(rng() * i)], vertices[i]);
  }
  let added = 0;
  let guard = 0;
  while (added < cfg.extra && guard < 100) {
    guard++;
    const a = vertices[Math.floor(rng() * cfg.n)];
    const b = vertices[Math.floor(rng() * cfg.n)];
    if (add(a, b)) added++;
  }
  return { vertices, edges, directed: false, weighted: false };
}

export function make11(moduleId, level, rng = Math.random) {
  if (moduleId === "trees11") return makeTrees11(level, rng);
  if (moduleId === "kruskal11") {
    const g = makeWeightedConnected(level, rng, false);
    return { id: "kruskal11", g, start: "" };
  }
  if (moduleId === "prim11") {
    const g = makeWeightedConnected(level, rng, true);
    return { id: "prim11", g, start: g.vertices[0] };
  }
  const g = makeTraversalGraph(level, rng);
  return { id: moduleId, g, start: g.vertices[0] };
}

export function initial11(q) {
  if (q.id === "trees11") return { used: [], done: false };
  if (q.id === "kruskal11") {
    return { used: [], cost: 0, edgePairs: [], done: false };
  }
  if (q.id === "prim11") {
    return {
      tree: [q.start],
      used: [],
      cost: 0,
      edgePairs: [],
      done: false,
    };
  }
  if (q.id === "dfs11") {
    return {
      visited: [q.start],
      stack: [q.start],
      used: [],
      done: false,
    };
  }
  // bfs11
  return {
    visited: [q.start],
    queue: [q.start],
    levels: { [q.start]: 0 },
    used: [],
    done: false,
  };
}

function unvisitedNeighbors(g, u, visited) {
  const res = [];
  for (const e of g.edges) {
    const nb = e.a === u ? e.b : e.b === u ? e.a : null;
    if (nb && !visited.includes(nb)) res.push({ v: nb, edge: e });
  }
  return res.sort((a, b) => a.v.localeCompare(b.v));
}

export function validKruskalEdges(g, usedIds) {
  const usedEdges = g.edges.filter((e) => usedIds.includes(e.id));
  const { find } = dsu(g.vertices, usedEdges);
  const safe = g.edges.filter(
    (e) => !usedIds.includes(e.id) && find(e.a) !== find(e.b),
  );
  if (!safe.length) return [];
  const minW = Math.min(...safe.map((e) => e.weight));
  return safe.filter((e) => e.weight === minW);
}

export function validPrimEdges(g, tree) {
  const candidates = g.edges.filter((e) => {
    if (g.directed) {
      return tree.includes(e.a) && !tree.includes(e.b);
    }
    return (
      (tree.includes(e.a) && !tree.includes(e.b)) ||
      (tree.includes(e.b) && !tree.includes(e.a))
    );
  });
  if (!candidates.length) return [];
  const minW = Math.min(...candidates.map((e) => e.weight));
  return candidates.filter((e) => e.weight === minW);
}

export function action11Edge(q, s, [a, b]) {
  if (s.done) return { error: "Minimálna kostra je už dokončená." };
  if (a === b) return { error: "Vyber dva rôzne vrcholy hrany." };

  if (q.id === "kruskal11") {
    const e = edgeBetween(q.g, a, b);
    if (!e) return { error: `Medzi vrcholmi ${a} a ${b} neexistuje hrana.` };
    if (s.used.includes(e.id)) {
      return { error: `Hrana ${a}–${b} je už súčasťou kostry.` };
    }
    const usedEdges = q.g.edges.filter((x) => s.used.includes(x.id));
    const { find } = dsu(q.g.vertices, usedEdges);
    if (find(e.a) === find(e.b)) {
      return {
        error: `Hrana ${a}–${b} by uzavrela cyklus — Kruskal ju preskočí.`,
      };
    }
    const best = validKruskalEdges(q.g, s.used);
    if (!best.some((x) => x.id === e.id)) {
      const minW = best[0].weight;
      return {
        error: `Hrana ${a}–${b} má váhu ${e.weight}, ale existuje lacnejšia hrana bez cyklu s váhou ${minW} (${best.map((x) => `${x.a}–${x.b}`).join(" alebo ")}).`,
      };
    }
    const used = [...s.used, e.id];
    const cost = s.cost + e.weight;
    const edgePairs = [...s.edgePairs, `${e.a}–${e.b}(${e.weight})`];
    const done = used.length === q.g.vertices.length - 1;
    return {
      state: { used, cost, edgePairs, done },
      note: done
        ? `Minimálna kostra dokončená (${used.length} hrán, celková cena ${cost}).`
        : `Pridaná hrana ${e.a}–${e.b} (váha ${e.weight}). Zostáva ${q.g.vertices.length - 1 - used.length} hrán.`,
    };
  }

  if (q.id === "prim11") {
    const e = edgeBetween(q.g, a, b);
    if (!e) {
      return {
        error: q.g.directed
          ? `Šípka ${a}→${b} v grafe neexistuje.`
          : `Medzi vrcholmi ${a} a ${b} neexistuje hrana.`,
      };
    }
    const inTreeA = s.tree.includes(e.a);
    const inTreeB = s.tree.includes(e.b);
    if (q.g.directed) {
      if (!inTreeA || inTreeB) {
        return {
          error: `Orientovaný Prim vyžaduje šípku zo stromu ({${s.tree.join(", ")}}) do vrcholu mimo stromu.`,
        };
      }
    } else if (inTreeA === inTreeB) {
      return {
        error: inTreeA
          ? `Oba vrcholy ${a} aj ${b} sú už v strome — hrana by vytvorila cyklus.`
          : `Ani jeden z vrcholov ${a}, ${b} ešte nie je v strome ({${s.tree.join(", ")}}).`,
      };
    }
    const best = validPrimEdges(q.g, s.tree);
    if (!best.some((x) => x.id === e.id)) {
      const minW = best[0].weight;
      const arrow = q.g.directed ? "→" : "–";
      return {
        error: `Hrana ${e.a}${arrow}${e.b} má váhu ${e.weight}, ale najlacnejšia hrana zo stromu von má váhu ${minW} (${best.map((x) => `${x.a}${arrow}${x.b}`).join(" alebo ")}).`,
      };
    }
    const newVertex = s.tree.includes(e.a) ? e.b : e.a;
    const tree = [...s.tree, newVertex];
    const used = [...s.used, e.id];
    const cost = s.cost + e.weight;
    const arrow = q.g.directed ? "→" : "–";
    const edgePairs = [...s.edgePairs, `${e.a}${arrow}${e.b}(${e.weight})`];
    const done = tree.length === q.g.vertices.length;
    return {
      state: { tree, used, cost, edgePairs, done },
      note: done
        ? `Primova kostra dokončená (${used.length} hrán, celková cena ${cost}).`
        : `Pridaný vrchol ${newVertex} hranou ${e.a}${arrow}${e.b} (váha ${e.weight}).`,
    };
  }

  return { error: "Neplatná akcia." };
}

export function action11Vertex(q, s, v) {
  if (s.done) return { error: "Prehľadávanie je už dokončené." };
  if (s.visited.includes(v)) {
    return { error: `Vrchol ${v} je už navštívený.` };
  }

  if (q.id === "dfs11") {
    const stack = [...s.stack];
    while (stack.length && unvisitedNeighbors(q.g, stack[stack.length - 1], s.visited).length === 0) {
      stack.pop();
    }
    if (!stack.length) return { error: "Všetky dosiahnuteľné vrcholy sú navštívené." };
    const top = stack[stack.length - 1];
    const nbs = unvisitedNeighbors(q.g, top, s.visited);
    const expected = nbs[0];
    if (v !== expected.v) {
      return {
        error: `Aktuálny vrchol DFS je ${top}. Jeho abecedne najnižší nenavštívený sused je ${expected.v} (kandidáti: ${nbs.map((x) => x.v).join(", ")}).`,
      };
    }
    const visited = [...s.visited, v];
    const nextStack = [...stack, v];
    // Trim dead-ends at top so displayed stack shows active backtracking frontier? Keep v on top so student sees current node!
    const used = [...s.used, expected.edge.id];
    const done = visited.length === q.g.vertices.length;
    return {
      state: { visited, stack: nextStack, used, done },
      note: done
        ? `DFS hotové! Poradie: ${visited.join(" → ")}.`
        : `Navštívený vrchol ${v} z ${top}.`,
    };
  }

  if (q.id === "bfs11") {
    const queue = [...s.queue];
    while (queue.length && unvisitedNeighbors(q.g, queue[0], s.visited).length === 0) {
      queue.shift();
    }
    if (!queue.length) return { error: "Všetky dosiahnuteľné vrcholy sú navštívené." };
    const front = queue[0];
    const nbs = unvisitedNeighbors(q.g, front, s.visited);
    const expected = nbs[0];
    if (v !== expected.v) {
      return {
        error: `Na začiatku radu BFS je vrchol ${front}. Jeho abecedne najnižší nenavštívený sused je ${expected.v} (kandidáti: ${nbs.map((x) => x.v).join(", ")}).`,
      };
    }
    const visited = [...s.visited, v];
    const levels = { ...s.levels, [v]: s.levels[front] + 1 };
    const nextQueue = [...queue, v];
    if (unvisitedNeighbors(q.g, front, visited).length === 0) {
      nextQueue.shift();
    }
    const used = [...s.used, expected.edge.id];
    const done = visited.length === q.g.vertices.length;
    return {
      state: { visited, queue: nextQueue, levels, used, done },
      note: done
        ? `BFS hotové! Poradie: ${visited.join(" → ")}.`
        : `Objavený vrchol ${v} z ${front} (úroveň ${levels[v]}).`,
    };
  }

  return { error: "Neplatná akcia." };
}

export function hint11(q, s) {
  if (s.done) return null;
  if (q.id === "kruskal11") {
    const best = validKruskalEdges(q.g, s.used);
    return best.length ? { type: "edge", vs: [best[0].a, best[0].b] } : null;
  }
  if (q.id === "prim11") {
    const best = validPrimEdges(q.g, s.tree);
    if (!best.length) return null;
    const e = best[0];
    const vs = s.tree.includes(e.a) ? [e.a, e.b] : [e.b, e.a];
    return { type: "edge", vs };
  }
  if (q.id === "dfs11") {
    const stack = [...s.stack];
    while (stack.length && unvisitedNeighbors(q.g, stack[stack.length - 1], s.visited).length === 0) {
      stack.pop();
    }
    if (!stack.length) return null;
    const nbs = unvisitedNeighbors(q.g, stack[stack.length - 1], s.visited);
    return nbs.length ? { type: "vertex", v: nbs[0].v } : null;
  }
  if (q.id === "bfs11") {
    const queue = [...s.queue];
    while (queue.length && unvisitedNeighbors(q.g, queue[0], s.visited).length === 0) {
      queue.shift();
    }
    if (!queue.length) return null;
    const nbs = unvisitedNeighbors(q.g, queue[0], s.visited);
    return nbs.length ? { type: "vertex", v: nbs[0].v } : null;
  }
  return null;
}

export function getPrompt11(q) {
  if (q.id === "trees11") {
    return "Označ všetky vlastnosti zobrazeného grafu (acyklický, sieť, strom, les, cyklus, list).";
  }
  if (q.id === "kruskal11") {
    return `Kruskalov algoritmus: vyberaj najlacnejšie hrany bez cyklu (${q.g.vertices.length - 1} hrán).`;
  }
  if (q.id === "prim11") {
    return `${q.g.directed ? "Orientovaný " : ""}Primov algoritmus zo štartu ${q.start}: pridávaj najlacnejšiu hranu zo stromu von.`;
  }
  if (q.id === "dfs11") {
    return `DFS zo štartu ${q.start}: vyberaj abecedne najnižšieho nenavštíveného suseda do hĺbky.`;
  }
  return `BFS zo štartu ${q.start}: prehľadávaj susedov vrcholu na začiatku radu v abecednom poradí.`;
}
