import {
  properties,
  degree,
  components,
  bipartition,
  oddCycle,
  directedCycle,
  walkInfo,
  incident,
  other,
} from "../graph.js";

export const LEVELS = [
  { value: "easy", label: "Easy" },
  { value: "medium", label: "Med" },
  { value: "hard", label: "Hard" },
  { value: "fiit", label: "FIIT ☠" },
];

export const LEVEL_TITLES = {
  easy: "Easy",
  medium: "Med",
  hard: "Hard",
  fiit: "FIIT ☠",
};

export function makeSequence(g, rng) {
  let v = g.vertices[Math.floor(rng() * g.vertices.length)];
  const seq = [v];
  for (let i = 0; i < 2 + Math.floor(rng() * 6); i++) {
    const choices = incident(g, v);
    if (!choices.length) break;
    v = other(choices[Math.floor(rng() * choices.length)], v);
    seq.push(v);
  }
  return seq;
}

export function getCountTask(g, focusVertex, countVariant) {
  const neighbors = [
    ...new Set(incident(g, focusVertex).map((e) => other(e, focusVertex))),
  ];
  const p = properties(g);
  const parts = bipartition(g);
  const tasks = [
    {
      question: `Koľko rôznych susedov má vrchol ${focusVertex}?`,
      value: neighbors.length,
      explanation: `Susedia ${focusVertex}: ${neighbors.join(", ") || "žiadni"}. Násobné hrany nepridávajú ďalšieho suseda; pri slučke je vrchol vlastným susedom.`,
      hint: "Počítaj rôzne susedné vrcholy, nie hrany.",
    },
    {
      question: "Aký je súčet stupňov všetkých vrcholov?",
      value: 2 * g.edges.length,
      explanation: `${g.vertices.map((v) => degree(g, v)).join(" + ")} = ${2 * g.edges.length} = 2 × ${g.edges.length} hrán.`,
      hint: "Každá hrana má dva konce. Použi súčet stupňov = 2|E|.",
    },
    {
      question: `Koľko hrán je incidentných s vrcholom ${focusVertex}?`,
      value: incident(g, focusVertex).length,
      explanation: `Incidentné hrany: ${
        incident(g, focusVertex)
          .map((e) => e.a + "–" + e.b)
          .join(", ") || "žiadne"
      }. Slučku tu počítaj ako jednu hranu.`,
      hint: "Vyber hrany, ktorých koncovým vrcholom je označený vrchol. Každú hranu počítaj raz.",
    },
    {
      question: p.complete
        ? `Koľko hrán má zobrazený kompletný graf K${g.vertices.length}?`
        : p.completeBipartite
          ? "Koľko hrán má tento kompletný bipartitný graf?"
          : "Koľko hrán má tento graf?",
      value: g.edges.length,
      explanation: p.complete
        ? `${g.vertices.length} × ${g.vertices.length - 1} / 2 = ${g.edges.length}.`
        : p.completeBipartite
          ? `${parts[0].length} × ${parts[1].length} = ${g.edges.length}.`
          : `E má ${g.edges.length} prvkov. Slučka je jedna hrana a násobné hrany počítame osobitne.`,
      hint: p.complete
        ? "Použi vzorec n(n−1)/2."
        : p.completeBipartite
          ? "Vynásob veľkosti dvoch skupín."
          : "Počítaj aj slučky a jednotlivé násobné hrany.",
    },
  ];
  return tasks[countVariant];
}

export function explainProperty(g, key) {
  const p = properties(g);
  const odd = g.vertices.filter((v) => degree(g, v) % 2);
  const parts = bipartition(g);
  const cs = components(g);
  switch (key) {
    case "connected":
      return cs.length === 1
        ? "Všetky vrcholy sú v jednej komponente."
        : `Graf má ${cs.length} komponenty: ${cs.map((c) => `{${c.join(", ")}}`).join(", ")}. Medzi nimi cesta neexistuje.`;
    case "simple": {
      const loop = g.edges.find((e) => e.a === e.b);
      const seen = new Set();
      const duplicate = g.edges.find((e) => {
        const k = [e.a, e.b].sort().join(":");
        if (seen.has(k)) return true;
        seen.add(k);
        return false;
      });
      return loop
        ? `Vo vrchole ${loop.a} je slučka.`
        : duplicate
          ? `Medzi ${duplicate.a} a ${duplicate.b} sú násobné hrany.`
          : "Graf nemá slučky ani násobné hrany.";
    }
    case "complete": {
      const missing = g.vertices.flatMap((a, i) =>
        g.vertices
          .slice(i + 1)
          .filter(
            (b) =>
              !g.edges.some(
                (e) => (e.a === a && e.b === b) || (e.a === b && e.b === a),
              ),
          )
          .map((b) => `${a}–${b}`),
      );
      return p.complete
        ? `Každý pár vrcholov spája práve jedna hrana; spolu ${g.edges.length}.`
        : `${missing.length ? `Chýba napríklad hrana ${missing[0]}. ` : ""}${!p.simple ? "Graf navyše nie je jednoduchý." : ""}`;
    }
    case "bipartite":
    case "completeBipartite":
      return parts
        ? `Rozdelenie: {${parts[0].join(", ")}} a {${parts[1].join(", ")}}. ${p.completeBipartite ? "Každý vrchol prvej skupiny susedí s každým z druhej." : `Kompletný bipartitný graf musí byť jednoduchý a mať všetkých ${parts[0].length * parts[1].length} hrán medzi skupinami; tento má ${g.edges.length}.`}`
        : `Dvojfarebné rozdelenie neexistuje. Nepárny cyklus ${oddCycle(g).join(" → ")} má ${oddCycle(g).length - 1} hrán; pri striedaní dvoch farieb sa farby dostanú do konfliktu.`;
    case "euler":
    case "semi":
      return `Graf ${p.connected ? "je" : "nie je"} súvislý. Nepárne vrcholy: ${odd.length ? odd.map((v) => `${v} (${degree(g, v)})`).join(", ") : "žiadne"}. ${key === "euler" ? "Eulerovský vyžaduje všetky stupne párne." : "Semi-eulerovský vyžaduje presne dva nepárne vrcholy."}`;
    case "directed":
      return g.directed
        ? "Hrany majú šípky: smer A → B sa líši od B → A."
        : "Hrany nemajú šípky, prechádzať ich možno oboma smermi.";
    case "dag": {
      const cycle = directedCycle(g);
      return !g.directed
        ? "Graf nemá orientované hrany, preto ho neoznačujeme ako DAG."
        : cycle
          ? `Po šípkach sa dá vrátiť do štartu: ${cycle.join(" → ")}. Preto nejde o DAG.`
          : `Všetky šípky idú od abecedne skoršieho k neskoršiemu vrcholu (${g.vertices.join(", ")}); orientovaný cyklus nevznikne.`;
    }
    case "weighted":
      return g.weighted
        ? "Čísla na hranách sú ich váhy."
        : "Hrany nemajú priradené zobrazené váhy.";
    default:
      return "";
  }
}

export function explainWalk(sequence, key, info) {
  if (!info.walk)
    return `Prechody ${info.missing.join(", ")} nie sú hranami grafu.`;
  if (key === "walk")
    return `Každý prechod v ${sequence.join(" → ")} vedie po hrane.`;
  if (key === "trail")
    return info.repeated.length
      ? `Opakuje sa hrana ${info.repeated[0]}.`
      : "Žiadna hrana sa neopakuje.";
  if (key === "path")
    return new Set(sequence).size < sequence.length
      ? `Vrchol ${sequence.find((v, i) => sequence.indexOf(v) !== i)} sa opakuje.`
      : "Žiadny vrchol sa neopakuje.";
  return `Štart je ${sequence[0]}, koniec ${sequence.at(-1)}. ${info.repeated.length ? "Navyše sa opakujú hrany." : "Hrany sa neopakujú."}`;
}

export function getPrompt9(moduleId, moduleObj, g, q9) {
  if (moduleId === "complete9")
    return [
      `Koľko hrán má K${g.vertices.length}?`,
      `Aký stupeň má každý vrchol K${g.vertices.length}?`,
      `Koľko rôznych neorientovaných Hamiltonovských cyklov má K${g.vertices.length}?`,
    ][q9.variant];
  if (moduleId === "hamilton")
    return `Zadaj Hamiltonovskú ${q9.closed ? "kružnicu (cyklus) s návratom do štartu" : "cestu bez návratu do štartu"}.`;
  return moduleObj.prompt;
}

/**
 * Hack 7: Instant Theme Switch (Zero Color Smear).
 * Disables CSS transitions for a single paint cycle while swapping theme classes.
 */
export function applyThemeInstant(newTheme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.toggle("dark", newTheme === "dark");
  root.classList.toggle("light", newTheme === "light");
  document.body.className = newTheme;
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", newTheme === "dark" ? "#0c0d0e" : "#f8f8f7");
  }
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      root.classList.remove("theme-switching");
    });
  });
}

export function parseVertexSequence(raw) {
  return raw
    .toUpperCase()
    .split(/[\s,;→\-]+/)
    .filter(Boolean);
}

export function buildWalkCostDetails(g, sequence) {
  const info = walkInfo(g, sequence);
  const weights = sequence
    .slice(1)
    .map(
      (v, i) =>
        g.edges.find(
          (e) =>
            (e.a === sequence[i] && e.b === v) ||
            (e.b === sequence[i] && e.a === v),
        )?.weight,
    );
  return {
    cost: info.cost,
    detail: `${sequence.join(" → ")}: ${weights.join(" + ")} = ${info.cost}. Každý prechod hrany sa započítava.`,
  };
}
