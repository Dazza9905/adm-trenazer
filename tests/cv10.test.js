import { test } from "node:test";
import assert from "node:assert/strict";
import { seededRandom } from "../src/exercise-route.js";
import {
  make10,
  initial10,
  pickVertex10,
  relaxValue10,
  hint10,
  solveDijkstra,
  reconstructPath,
  isCv10,
} from "../src/cv10.js";

test("isCv10 identifikuje modul Cvičenia 10", () => {
  assert.equal(isCv10("dijkstra10"), true);
  assert.equal(isCv10("eulerize"), false);
  assert.equal(isCv10("fleury"), false);
});

test("Dijkstrov generátor a krokové riešenie cez hint10 sedia s optimom na všetkých obťažnostiach", () => {
  for (const level of ["easy", "medium", "hard", "fiit"]) {
    for (const seed of ["00000001", "12345678", "deadbeef", "cafebabe"]) {
      const q = make10("dijkstra10", level, seededRandom(seed));
      assert.equal(q.g.weighted, true);
      assert.ok(q.g.edges.every((e) => e.weight > 0));
      assert.equal(q.start, "A");
      assert.ok(q.g.vertices.includes(q.target));
      assert.ok(Number.isFinite(q.optimum));

      const solved = solveDijkstra(q.g, q.start);
      assert.deepEqual(solved.dist, q.solutionDist);
      assert.equal(solved.dist[q.target], q.optimum);
      assert.equal(q.optimalPath[0], q.start);
      assert.equal(q.optimalPath.at(-1), q.target);

      let s = initial10(q);
      let guard = 0;
      while (!s.done && guard++ < 100) {
        const h = hint10(q, s);
        assert.ok(h, `hint10 must exist before completion (${level}/${seed})`);
        const res =
          h.type === "pick"
            ? pickVertex10(q, s, h.v)
            : relaxValue10(q, s, String(h.value));
        assert.equal(res.error, undefined, `unexpected error: ${res.error}`);
        s = res.state;
      }

      assert.equal(s.done, true);
      assert.equal(s.phase, "done");
      assert.deepEqual(s.dist, q.solutionDist);
      assert.equal(s.dist[q.target], q.optimum);
      const path = reconstructPath(s.pred, q.start, q.target);
      assert.equal(path[0], q.start);
      assert.equal(path.at(-1), q.target);
    }
  }
});

test("pickVertex10 a relaxValue10 zachytia nesprávne kroky a akceptujú remízy", () => {
  const g = {
    vertices: ["A", "B", "C", "D"],
    edges: [
      { id: 1, a: "A", b: "B", weight: 3 },
      { id: 2, a: "A", b: "C", weight: 3 },
      { id: 3, a: "B", b: "D", weight: 4 },
      { id: 4, a: "C", b: "D", weight: 2 },
    ],
    directed: false,
    weighted: true,
  };
  const { dist, pred } = solveDijkstra(g, "A");
  const q = {
    id: "dijkstra10",
    g,
    start: "A",
    target: "D",
    optimum: dist.D,
    optimalPath: reconstructPath(pred, "A", "D"),
    solutionDist: dist,
    solutionPred: pred,
  };

  let s = initial10(q);
  // Picking B before A (d(A)=0, d(B)=∞) must fail
  assert.ok(pickVertex10(q, s, "B").error);
  // Calling relax in pick phase must fail
  assert.ok(relaxValue10(q, s, "3").error);

  // Pick A -> enters relax phase for B and C
  let res = pickVertex10(q, s, "A");
  assert.equal(res.error, undefined);
  s = res.state;
  assert.equal(s.phase, "relax");
  assert.equal(s.pendingRelax[0].to, "B");

  // Picking another vertex before relaxing must fail
  assert.ok(pickVertex10(q, s, "B").error);
  // Wrong numeric relaxation must fail
  assert.ok(relaxValue10(q, s, "99").error);
  assert.ok(relaxValue10(q, s, "").error);

  // Relax B = 3, then C = 3
  res = relaxValue10(q, s, "3");
  assert.equal(res.error, undefined);
  s = res.state;
  res = relaxValue10(q, s, "3");
  assert.equal(res.error, undefined);
  s = res.state;
  assert.equal(s.phase, "pick");

  // Re-picking closed A must fail
  assert.ok(pickVertex10(q, s, "A").error);

  // Both B and C have d=3, so picking C first is valid
  res = pickVertex10(q, s, "C");
  assert.equal(res.error, undefined);
  s = res.state;
  assert.equal(s.phase, "relax");
  assert.equal(s.pendingRelax[0].to, "D");
  assert.equal(s.pendingRelax[0].expected, 5);
});
