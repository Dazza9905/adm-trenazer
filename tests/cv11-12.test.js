import { test } from "node:test";
import assert from "node:assert/strict";
import { seededRandom } from "../src/exercise-route.js";
import {
  isCv10,
  degMinus,
  degPlus,
  make10,
  initial10,
  pickVertex10,
  relaxValue10,
  hint10,
} from "../src/cv10.js";
import {
  isCv11,
  treeProperties,
  make11,
  initial11,
  action11Edge,
  action11Vertex,
  hint11,
} from "../src/cv11.js";
import {
  isCv12,
  solveMaxFlow,
  computeMinCut,
  make12,
  initial12,
  action12Flow,
  action12Matching,
  checkMatching12,
  hint12,
} from "../src/cv12.js";

const LEVELS = ["easy", "medium", "hard", "fiit"];

function applyHint10(q, s) {
  const h = hint10(q, s);
  assert.ok(h, "hint10 musí vrátiť krok");
  if (h.type === "relax") return relaxValue10(q, s, String(h.value));
  return pickVertex10(q, s, h.v);
}

function applyHint11(q, s) {
  const h = hint11(q, s);
  assert.ok(h, "hint11 musí vrátiť krok");
  if (h.type === "edge") return action11Edge(q, s, h.vs);
  return action11Vertex(q, s, h.v);
}

test("Cvičenie 10 nové moduly (digraph10, dtsp10, cpm10) fungujú na všetkých obťažnostiach", () => {
  for (const id of ["digraph10", "dtsp10", "dijkstra10", "cpm10"]) {
    assert.equal(isCv10(id), true);
  }

  for (const level of LEVELS) {
    const rng = seededRandom(`c10-${level}`);

    // digraph10: handshaking lemma for digraphs
    const dg = make10("digraph10", level, rng);
    const sumOut = dg.g.vertices.reduce((s, v) => s + degPlus(dg.g, v), 0);
    const sumIn = dg.g.vertices.reduce((s, v) => s + degMinus(dg.g, v), 0);
    assert.equal(sumOut, dg.g.edges.length);
    assert.equal(sumIn, dg.g.edges.length);
    assert.equal(typeof dg.answer, "number");

    // dtsp10: step through with hint10 + pickVertex10 until done
    const dtsp = make10("dtsp10", level, rng);
    let ds = initial10(dtsp);
    for (let i = 0; i < 30 && !ds.done; i++) {
      const res = applyHint10(dtsp, ds);
      assert.equal(res.error, undefined);
      ds = res.state;
    }
    assert.equal(ds.done, true);
    assert.equal(ds.used.length, dtsp.g.vertices.length);
    assert.equal(ds.path[0], ds.path[ds.path.length - 1]);

    // cpm10: wrong ct value rejected, hints complete both ct and critical path
    const cpm = make10("cpm10", level, rng);
    let cs = initial10(cpm);
    const firstTask = cpm.reverseOrder[0];
    const wrongCt = relaxValue10(cpm, cs, String(cpm.solutionCt[firstTask] + 99));
    assert.ok(wrongCt.error);

    for (let i = 0; i < 40 && !cs.done; i++) {
      const res = applyHint10(cpm, cs);
      assert.equal(res.error, undefined);
      cs = res.state;
    }
    assert.equal(cs.done, true);
    assert.equal(cs.phase, "done");
    assert.equal(cs.path[0], "S");
    assert.equal(cs.path[cs.path.length - 1], "E");
    assert.ok(cpm.opt2 >= cpm.criticalLength);
  }
});

test("Cvičenie 11 (trees11, kruskal11, prim11, dfs11, bfs11) fungujú na všetkých obťažnostiach", () => {
  for (const id of ["trees11", "kruskal11", "prim11", "dfs11", "bfs11"]) {
    assert.equal(isCv11(id), true);
  }

  for (const level of LEVELS) {
    const rng = seededRandom(`c11-${level}`);

    // trees11 invariants
    const tr = make11("trees11", level, rng);
    const props = treeProperties(tr.g);
    assert.equal(props.tree, props.acyclic && props.connected);
    assert.equal(props.forest, props.acyclic);
    assert.equal(props.hasCycle, !props.acyclic);

    // kruskal11 solves to n-1 edges without cycles
    const kr = make11("kruskal11", level, rng);
    let ks = initial11(kr);
    for (let i = 0; i < 30 && !ks.done; i++) {
      const res = applyHint11(kr, ks);
      assert.equal(res.error, undefined);
      ks = res.state;
    }
    assert.equal(ks.done, true);
    assert.equal(ks.used.length, kr.g.vertices.length - 1);

    // prim11 solves to n-1 edges (including oriented Prim on hard/fiit)
    const pr = make11("prim11", level, rng);
    if (level === "hard" || level === "fiit") {
      assert.equal(pr.g.directed, true);
    }
    let ps = initial11(pr);
    for (let i = 0; i < 30 && !ps.done; i++) {
      const res = applyHint11(pr, ps);
      assert.equal(res.error, undefined);
      ps = res.state;
    }
    assert.equal(ps.done, true);
    assert.equal(ps.used.length, pr.g.vertices.length - 1);
    assert.equal(ps.tree.length, pr.g.vertices.length);

    // dfs11 visits every vertex
    const df = make11("dfs11", level, rng);
    let dfsState = initial11(df);
    assert.ok(action11Vertex(df, dfsState, df.start).error);
    for (let i = 0; i < 30 && !dfsState.done; i++) {
      const res = applyHint11(df, dfsState);
      assert.equal(res.error, undefined);
      dfsState = res.state;
    }
    assert.equal(dfsState.done, true);
    assert.equal(dfsState.visited.length, df.g.vertices.length);

    // bfs11 visits every vertex
    const bf = make11("bfs11", level, rng);
    let bfsState = initial11(bf);
    for (let i = 0; i < 30 && !bfsState.done; i++) {
      const res = applyHint11(bf, bfsState);
      assert.equal(res.error, undefined);
      bfsState = res.state;
    }
    assert.equal(bfsState.done, true);
    assert.equal(bfsState.visited.length, bf.g.vertices.length);
  }
});

test("DÚ 10 & 11 (flow12, matching12) riešia maximálny tok + Min-Cut a maximálne párovanie", () => {
  assert.equal(isCv12("flow12"), true);
  assert.equal(isCv12("matching12"), true);

  for (const level of LEVELS) {
    const rng = seededRandom(`c12-${level}`);

    // flow12: augmenting paths via hint12 + action12Flow reach exact maxFlow and Min-Cut capacity matches
    const fl = make12("flow12", level, rng);
    const solved = solveMaxFlow(fl.g);
    assert.equal(solved.maxFlow, fl.maxFlow);
    assert.ok(fl.maxFlow > 0);

    let fs = initial12(fl);
    assert.ok(action12Flow(fl, fs, "S").error);
    for (let i = 0; i < 80 && !fs.done; i++) {
      const h = hint12(fl, fs);
      assert.ok(h);
      const res = action12Flow(fl, fs, h.v);
      assert.equal(res.error, undefined);
      fs = res.state;
    }
    assert.equal(fs.done, true);
    assert.equal(fs.totalFlow, fl.maxFlow);
    const cut = computeMinCut(fl.g, fs.flows);
    assert.equal(cut.capacity, fl.maxFlow);
    assert.ok(cut.sSide.includes("S"));
    assert.ok(cut.tSide.includes("T"));

    // matching12: initial matching is suboptimal, hints reach maximum matching
    const ma = make12("matching12", level, rng);
    let ms = initial12(ma);
    assert.ok(ms.used.length < ma.maxSize);
    assert.equal(checkMatching12(ma, ms).ok, false);

    // Toggling an existing edge off and back on works
    if (ms.used.length > 0) {
      const existing = ma.g.edges.find((e) => e.id === ms.used[0]);
      const removed = action12Matching(ma, ms, [existing.a, existing.b]);
      assert.equal(removed.error, undefined);
      assert.equal(removed.state.used.length, ms.used.length - 1);
      const restored = action12Matching(ma, removed.state, [
        existing.a,
        existing.b,
      ]);
      assert.equal(restored.error, undefined);
      assert.equal(restored.state.used.length, ms.used.length);
    }

    for (let i = 0; i < 30 && ms.used.length < ma.maxSize; i++) {
      const h = hint12(ma, ms);
      assert.ok(h && h.type === "augment");
      ms = { ...ms, used: h.nextUsed };
    }
    assert.equal(ms.used.length, ma.maxSize);
    assert.equal(checkMatching12(ma, ms).ok, true);
  }
});

test("chybné kroky sú zachytené pri dtsp10 a kruskal11", () => {
  const dtsp = make10("dtsp10", "easy", seededRandom("dtsp-err"));
  const ds = initial10(dtsp);
  assert.ok(pickVertex10(dtsp, ds, dtsp.start).error);

  const kr = make11("kruskal11", "easy", seededRandom("kr-err"));
  const ks = initial11(kr);
  assert.ok(action11Edge(kr, ks, ["A", "A"]).error);
});
