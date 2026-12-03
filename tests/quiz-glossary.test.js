import { test } from "node:test";
import assert from "node:assert/strict";
import {
  glossaryById,
  glossaryTerms,
  tokenizeGlossaryText,
} from "../src/glossary.js";
import {
  AI_QUESTION_COUNT,
  EXAM_QUESTION_COUNT,
  SCORE_RIGHT,
  SCORE_SKIP,
  SCORE_WRONG,
  buildTestDeck,
  filterQuizQuestions,
  pickNextInfiniteQuestion,
  quizQuestions,
  scoreQuizAnswer,
} from "../src/quiz.js";
import { seededRandom } from "../src/exercise-route.js";

test("glosár teórie má platné prepojenia medzi pojmami a rozpoznáva kľúčové slová", () => {
  assert.ok(glossaryTerms.length >= 25);
  for (const term of glossaryTerms) {
    assert.ok(term.title && term.summary && term.points.length >= 2);
    assert.ok(term.related.length >= 1, `${term.id} musí mať súvisiace pojmy`);
    for (const relId of term.related) {
      assert.ok(
        glossaryById[relId],
        `${term.id} odkazuje na neexistujúci pojem ${relId}`,
      );
      assert.notEqual(relId, term.id, `${term.id} nesmie odkazovať sám na seba`);
    }
  }

  const sample =
    "Každý ťah (trail) nie je cesta; Eulerovský graf má okruh a Primov algoritmus hľadá MST.";
  const tokens = tokenizeGlossaryText(sample);
  const foundIds = new Set(
    tokens.filter((t) => t.type === "term").map((t) => t.termId),
  );
  assert.ok(foundIds.has("tah"));
  assert.ok(foundIds.has("cesta"));
  assert.ok(foundIds.has("eulerovsky"));
  assert.ok(foundIds.has("prim"));
  assert.ok(foundIds.has("kostra-mst"));
  // Concatenated text must be 100% lossless
  assert.equal(tokens.map((t) => t.text).join(""), sample);
});

test("banka otázok obsahuje všetkých 52 originálnych otázok z Malého testu 04 + AI variácie s platnou teóriou", () => {
  assert.equal(EXAM_QUESTION_COUNT, 52);
  assert.ok(AI_QUESTION_COUNT >= 20);
  const ids = new Set();

  for (const q of quizQuestions) {
    assert.ok(!ids.has(q.id), `Duplicitné ID otázky ${q.id}`);
    ids.add(q.id);
    assert.ok(q.source === "exam" || q.source === "ai");
    assert.equal(typeof q.answer, "boolean");
    assert.ok(q.statement.length > 10);
    assert.ok(q.explanation.length > 15);
    assert.ok(
      Array.isArray(q.terms) && q.terms.length >= 1,
      `Otázka ${q.id} musí mať teoretické časti`,
    );
    for (const termId of q.terms) {
      assert.ok(
        glossaryById[termId],
        `Otázka ${q.id} odkazuje na neznámy pojem ${termId}`,
      );
    }
  }
});

test("bodovanie malých písomiek je +1 správne, -1 nesprávne a 0 preskočené", () => {
  const qTrue = quizQuestions.find((q) => q.answer === true);
  const qFalse = quizQuestions.find((q) => q.answer === false);

  assert.deepEqual(scoreQuizAnswer(qTrue, true), {
    ok: true,
    skipped: false,
    delta: SCORE_RIGHT,
  });
  assert.deepEqual(scoreQuizAnswer(qTrue, false), {
    ok: false,
    skipped: false,
    delta: SCORE_WRONG,
  });
  assert.deepEqual(scoreQuizAnswer(qTrue, null), {
    ok: false,
    skipped: true,
    delta: SCORE_SKIP,
  });
  assert.equal(scoreQuizAnswer(qFalse, false).delta, 1);
  assert.equal(scoreQuizAnswer(qFalse, true).delta, -1);
});

test("generátor Malého testu 04 (16 otázok) a nekonečného režimu rešpektuje filtre", () => {
  const rng = seededRandom("deadbeef");
  const deck = buildTestDeck({ sourceFilter: "exam", count: 16, rng });
  assert.equal(deck.length, 16);
  assert.equal(new Set(deck.map((q) => q.id)).size, 16);
  assert.ok(deck.every((q) => q.source === "exam"));

  const aiOnly = filterQuizQuestions(quizQuestions, { sourceFilter: "ai" });
  assert.equal(aiOnly.length, AI_QUESTION_COUNT);

  const nextAi = pickNextInfiniteQuestion({
    sourceFilter: "ai",
    recentIds: [aiOnly[0].id],
    rng,
  });
  assert.equal(nextAi.source, "ai");
  assert.notEqual(nextAi.id, aiOnly[0].id);
});
