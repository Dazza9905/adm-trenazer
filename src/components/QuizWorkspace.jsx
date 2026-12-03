import * as React from "react";
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Check,
  Cpu,
  FileCheck2,
  Flame,
  Heart,
  Infinity as InfinityIcon,
  RotateCcw,
  SkipForward,
  X,
} from "lucide-react";
import {
  AI_QUESTION_COUNT,
  EXAM_QUESTION_COUNT,
  QUIZ_MODES,
  QUIZ_TOPICS,
  SOURCE_FILTERS,
  buildTestDeck,
  filterQuizQuestions,
  loadQuizStats,
  pickNextInfiniteQuestion,
  quizQuestions,
  recordQuizResult,
  saveQuizStats,
  scoreQuizAnswer,
} from "../quiz.js";
import { glossaryById } from "../glossary.js";
import { GlossaryText } from "@/components/GlossaryText.jsx";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function SourceBadge({ question }) {
  if (question.source === "exam") {
    return (
      <span
        data-source-badge="exam"
        className="inline-flex items-center gap-1 rounded-[5px] border border-[var(--focus-blue-border)] bg-[var(--focus-blue-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--focus-blue)]"
      >
        <FileCheck2 className="size-3 shrink-0" />
        <span>Originál · {question.examLabel}</span>
        {question.variants?.length ? (
          <span className="opacity-75 font-mono text-[10px] hidden sm:inline">
            (Var. {question.variants.slice(0, 3).join(", ")}
            {question.variants.length > 3 ? "…" : ""})
          </span>
        ) : null}
      </span>
    );
  }
  return (
    <span
      data-source-badge="ai"
      className="inline-flex items-center gap-1 rounded-[5px] border border-[rgba(245,158,11,0.38)] bg-[rgba(245,158,11,0.10)] px-2 py-0.5 text-[11px] font-semibold text-[#d97706] dark:text-[#fbbf24]"
    >
      <Cpu className="size-3 shrink-0" />
      <span>AI variácia</span>
    </span>
  );
}

function TheoryBreakdown({
  question,
  expandedByDefault,
  onSelectTerm,
  onOpenInTheory,
}) {
  const [expanded, setExpanded] = React.useState(expandedByDefault);
  React.useEffect(() => {
    setExpanded(expandedByDefault);
  }, [question.id, expandedByDefault]);

  const terms = (question.terms || [])
    .map((id) => glossaryById[id])
    .filter(Boolean);

  if (!terms.length) return null;

  return (
    <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">
          <BookOpen className="size-3.5 text-[var(--focus-blue)]" />
          <span>Teoretické časti, z ktorých sa otázka skladá</span>
        </div>
        {!expanded && (
          <button
            type="button"
            className="text-[11px] font-medium text-[var(--focus-blue)] hover:underline bg-transparent border-0 p-0 cursor-pointer"
            onClick={() => setExpanded(true)}
          >
            Rozbaliť teóriu ({terms.length})
          </button>
        )}
      </div>

      {!expanded ? (
        <div className="flex flex-wrap gap-1.5">
          {terms.map((t) => (
            <button
              key={t.id}
              type="button"
              className="term-chip btn-tactile"
              onClick={() => onSelectTerm(t.id)}
            >
              {t.shortTitle}
            </button>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2" data-theory-breakdown="open">
          {terms.map((t) => (
            <div
              key={t.id}
              className="rounded-[8px] border border-border bg-[var(--surface-sunken)] p-3 flex flex-col gap-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => onSelectTerm(t.id)}
                  className="text-left text-xs font-bold text-foreground hover:text-[var(--focus-blue)] bg-transparent border-0 p-0 cursor-pointer"
                >
                  {t.title}
                </button>
                <button
                  type="button"
                  onClick={() => onOpenInTheory?.(t.id)}
                  className="text-[10.5px] font-medium text-[var(--focus-blue)] hover:underline bg-transparent border-0 p-0 cursor-pointer shrink-0"
                >
                  Teória →
                </button>
              </div>
              <p className="m-0 text-xs leading-relaxed text-foreground/90">
                <GlossaryText
                  text={t.summary}
                  excludeTermId={t.id}
                  onSelectTerm={onSelectTerm}
                />
              </p>
              <ul className="m-0 pl-4 list-disc flex flex-col gap-0.5 text-[11.5px] leading-relaxed text-muted-foreground">
                {t.points.slice(0, 2).map((pt, i) => (
                  <li key={i}>
                    <GlossaryText
                      text={pt}
                      excludeTermId={t.id}
                      onSelectTerm={onSelectTerm}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function QuizWorkspace({
  mode = "test04",
  initialTopic = "all",
  onChangeMode,
  onSelectTerm,
  onOpenInTheory,
}) {
  const modeInfo = QUIZ_MODES.find((m) => m.id === mode) || QUIZ_MODES[0];

  const [stats, setStats] = React.useState(() => loadQuizStats());
  const [sourceFilter, setSourceFilter] = React.useState(
    mode === "test04" ? "exam" : "all",
  );
  const [topicFilter, setTopicFilter] = React.useState(initialTopic || "all");
  const [examBlind, setExamBlind] = React.useState(false);

  // Sync default source filter when switching mode
  React.useEffect(() => {
    setSourceFilter(mode === "test04" ? "exam" : "all");
  }, [mode]);

  React.useEffect(() => {
    if (initialTopic) setTopicFilter(initialTopic);
  }, [initialTopic]);

  // ----- TEST04 STATE (16 questions) -----
  const [testDeck, setTestDeck] = React.useState(() =>
    buildTestDeck({ sourceFilter: "exam", topicFilter: "all", count: 16 }),
  );
  const [testIdx, setTestIdx] = React.useState(0);
  const [testAnswers, setTestAnswers] = React.useState({}); // { [qid]: { choice, ok, skipped, delta } }
  const [testFinished, setTestFinished] = React.useState(false);

  const startNewTest = React.useCallback(
    (src = sourceFilter, top = topicFilter) => {
      const deck = buildTestDeck({
        sourceFilter: src,
        topicFilter: top,
        count: 16,
      });
      setTestDeck(deck);
      setTestIdx(0);
      setTestAnswers({});
      setTestFinished(false);
    },
    [sourceFilter, topicFilter],
  );

  // ----- INFINITE STATE -----
  const [infCurrent, setInfCurrent] = React.useState(() =>
    pickNextInfiniteQuestion({ sourceFilter: "all", topicFilter: "all" }),
  );
  const [infRecent, setInfRecent] = React.useState([]);
  const [infResult, setInfResult] = React.useState(null); // { choice, ok, skipped, delta }
  const [infScore, setInfScore] = React.useState(0);
  const [infStreak, setInfStreak] = React.useState(0);
  const [infCounts, setInfCounts] = React.useState({ right: 0, wrong: 0, skipped: 0 });

  const nextInfinite = React.useCallback(
    (src = sourceFilter, top = topicFilter, curId = infCurrent?.id) => {
      const nextRecent = curId ? [...infRecent, curId].slice(-20) : infRecent;
      const q = pickNextInfiniteQuestion({
        sourceFilter: src,
        topicFilter: top,
        recentIds: nextRecent,
        statsMap: stats.answered,
      });
      setInfRecent(nextRecent);
      setInfCurrent(q);
      setInfResult(null);
    },
    [sourceFilter, topicFilter, infCurrent, infRecent, stats.answered],
  );

  // ----- SURVIVAL STATE (3 lives) -----
  const [survCurrent, setSurvCurrent] = React.useState(() =>
    pickNextInfiniteQuestion({ sourceFilter: "all", topicFilter: "all" }),
  );
  const [survRecent, setSurvRecent] = React.useState([]);
  const [survResult, setSurvResult] = React.useState(null);
  const [survScore, setSurvScore] = React.useState(0);
  const [survLives, setSurvLives] = React.useState(3);
  const [survSkipsLeft, setSurvSkipsLeft] = React.useState(2);
  const [survOver, setSurvOver] = React.useState(false);

  const resetSurvival = React.useCallback(
    (src = sourceFilter, top = topicFilter) => {
      const q = pickNextInfiniteQuestion({
        sourceFilter: src,
        topicFilter: top,
        statsMap: stats.answered,
      });
      setSurvCurrent(q);
      setSurvRecent([]);
      setSurvResult(null);
      setSurvScore(0);
      setSurvLives(3);
      setSurvSkipsLeft(2);
      setSurvOver(false);
    },
    [sourceFilter, topicFilter, stats.answered],
  );

  // ----- BANK STATE -----
  const [bankOnlyMissed, setBankOnlyMissed] = React.useState(false);
  const [bankRevealed, setBankRevealed] = React.useState({}); // { [qid]: { choice, ok, skipped, delta } }

  // Rebuild active question when filters change
  const applyFilterChange = (nextSource, nextTopic) => {
    setSourceFilter(nextSource);
    setTopicFilter(nextTopic);
    if (mode === "test04") startNewTest(nextSource, nextTopic);
    else if (mode === "infinite") nextInfinite(nextSource, nextTopic, null);
    else if (mode === "survival") resetSurvival(nextSource, nextTopic);
  };

  // Persist stats helper
  const commitStat = React.useCallback((qid, res, extraUpdater) => {
    setStats((prev) => {
      let next = recordQuizResult(prev, qid, res);
      if (extraUpdater) next = extraUpdater(next);
      saveQuizStats(next);
      return next;
    });
  }, []);

  // Answer handlers
  const handleAnswerTest = React.useCallback(
    (choice) => {
      const q = testDeck[testIdx];
      if (!q || testAnswers[q.id]) return;
      const res = { choice, ...scoreQuizAnswer(q, choice) };
      const nextMap = { ...testAnswers, [q.id]: res };
      setTestAnswers(nextMap);
      const isLast = testIdx === testDeck.length - 1;
      commitStat(q.id, res, (s) =>
        isLast ? { ...s, testsCompleted: s.testsCompleted + 1 } : s,
      );
      if (examBlind) {
        if (isLast) setTestFinished(true);
        else setTestIdx((i) => i + 1);
      }
    },
    [testDeck, testIdx, testAnswers, examBlind, commitStat],
  );

  const handleAnswerInfinite = React.useCallback(
    (choice) => {
      if (!infCurrent || infResult) return;
      const res = { choice, ...scoreQuizAnswer(infCurrent, choice) };
      const nextScore = infScore + res.delta;
      const nextStreak = res.ok ? infStreak + 1 : res.skipped ? infStreak : 0;
      setInfResult(res);
      setInfScore(nextScore);
      setInfStreak(nextStreak);
      setInfCounts((c) => ({
        right: c.right + (res.ok ? 1 : 0),
        wrong: c.wrong + (!res.ok && !res.skipped ? 1 : 0),
        skipped: c.skipped + (res.skipped ? 1 : 0),
      }));
      commitStat(infCurrent.id, res, (s) => ({
        ...s,
        bestInfiniteScore: Math.max(s.bestInfiniteScore, nextScore),
        bestStreak: Math.max(s.bestStreak, nextStreak),
      }));
    },
    [infCurrent, infResult, infScore, infStreak, commitStat],
  );

  const handleAnswerSurvival = React.useCallback(
    (choice) => {
      if (!survCurrent || survResult || survOver) return;
      if (choice === null && survSkipsLeft <= 0) return;
      const res = { choice, ...scoreQuizAnswer(survCurrent, choice) };
      const nextScore = survScore + res.delta;
      const nextLives = !res.ok && !res.skipped ? survLives - 1 : survLives;
      if (res.skipped) setSurvSkipsLeft((n) => n - 1);
      setSurvResult(res);
      setSurvScore(nextScore);
      setSurvLives(nextLives);
      if (nextLives <= 0) setSurvOver(true);
      commitStat(survCurrent.id, res, (s) => ({
        ...s,
        bestSurvival: Math.max(s.bestSurvival, nextScore),
      }));
    },
    [survCurrent, survResult, survOver, survSkipsLeft, survScore, survLives, commitStat],
  );

  const handleBankAnswer = (q, choice) => {
    const res = { choice, ...scoreQuizAnswer(q, choice) };
    setBankRevealed((prev) => ({ ...prev, [q.id]: res }));
    commitStat(q.id, res);
  };

  // Determine active question & result for single-card modes
  const activeQuestion =
    mode === "test04"
      ? testDeck[testIdx]
      : mode === "infinite"
        ? infCurrent
        : mode === "survival"
          ? survCurrent
          : null;

  const activeResult =
    mode === "test04"
      ? activeQuestion
        ? testAnswers[activeQuestion.id] || null
        : null
      : mode === "infinite"
        ? infResult
        : mode === "survival"
          ? survResult
          : null;

  const handleAnswerActive = (choice) => {
    if (mode === "test04") handleAnswerTest(choice);
    else if (mode === "infinite") handleAnswerInfinite(choice);
    else if (mode === "survival") handleAnswerSurvival(choice);
  };

  const handleAdvanceActive = React.useCallback(() => {
    if (mode === "test04") {
      if (testIdx < testDeck.length - 1) setTestIdx((i) => i + 1);
      else setTestFinished(true);
    } else if (mode === "infinite") {
      nextInfinite();
    } else if (mode === "survival") {
      if (survOver) {
        resetSurvival();
      } else {
        const nextRec = [...survRecent, survCurrent.id].slice(-20);
        const q = pickNextInfiniteQuestion({
          sourceFilter,
          topicFilter,
          recentIds: nextRec,
          statsMap: stats.answered,
        });
        setSurvRecent(nextRec);
        setSurvCurrent(q);
        setSurvResult(null);
      }
    }
  }, [
    mode,
    testIdx,
    testDeck.length,
    nextInfinite,
    survOver,
    resetSurvival,
    survRecent,
    survCurrent,
    sourceFilter,
    topicFilter,
    stats.answered,
  ]);

  // Keyboard shortcuts for fast True/False drilling
  React.useEffect(() => {
    if (mode === "bank" || (mode === "test04" && testFinished)) return;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA") return;
      const k = e.key.toLowerCase();
      if (!activeResult) {
        if (k === "a" || k === "1") {
          e.preventDefault();
          handleAnswerActive(true);
        } else if (k === "n" || k === "2") {
          e.preventDefault();
          handleAnswerActive(false);
        } else if (k === "s" || k === "0") {
          e.preventDefault();
          handleAnswerActive(null);
        }
      } else if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        handleAdvanceActive();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, testFinished, activeResult, handleAdvanceActive]);

  // Compute test04 live score
  const testScoreSummary = React.useMemo(() => {
    let score = 0;
    let right = 0;
    let wrong = 0;
    let skipped = 0;
    for (const q of testDeck) {
      const r = testAnswers[q.id];
      if (!r) continue;
      score += r.delta;
      if (r.ok) right++;
      else if (r.skipped) skipped++;
      else wrong++;
    }
    return { score, right, wrong, skipped, answered: right + wrong + skipped };
  }, [testDeck, testAnswers]);

  const missedCount = React.useMemo(
    () =>
      Object.values(stats.answered).filter((r) => r && r.lastWrong).length,
    [stats.answered],
  );

  const bankFiltered = React.useMemo(
    () =>
      filterQuizQuestions(quizQuestions, {
        sourceFilter,
        topicFilter,
        onlyMissed: bankOnlyMissed,
        statsMap: stats.answered,
      }),
    [sourceFilter, topicFilter, bankOnlyMissed, stats.answered],
  );

  const canSkip =
    mode !== "survival" || survSkipsLeft > 0;

  return (
    <main className="trainer-main quiz-main">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <span className="hidden sm:inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-border bg-secondary font-mono text-xs font-bold text-[var(--focus-blue)]">
            {modeInfo.icon}
          </span>
          <h1 className="m-0 text-base sm:text-lg font-bold tracking-tight truncate">
            {modeInfo.title}
          </h1>
        </div>

        {/* Live Score / Mode HUD */}
        <div className="flex flex-wrap items-center gap-1.5">
          {mode === "test04" && (
            <>
              <Badge
                variant={
                  testScoreSummary.score > 0
                    ? "success"
                    : testScoreSummary.score < 0
                      ? "destructive"
                      : "muted"
                }
                data-quiz-score
              >
                Skóre: {testScoreSummary.score > 0 ? `+${testScoreSummary.score}` : testScoreSummary.score}
              </Badge>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 px-2 text-xs"
                onClick={() => setExamBlind((b) => !b)}
                title="Prepína medzi okamžitým vysvetlením a vyhodnotením až na konci testu"
              >
                {examBlind ? "Skúškový (na konci)" : "Okamžité vysvetlenie"}
              </Button>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 px-2 text-xs"
                onClick={() => startNewTest()}
              >
                <RotateCcw className="size-3" />
                <span>Nový test</span>
              </Button>
            </>
          )}

          {mode === "infinite" && (
            <>
              <Badge
                variant={
                  infScore > 0 ? "success" : infScore < 0 ? "destructive" : "muted"
                }
                data-quiz-score
              >
                Skóre: {infScore > 0 ? `+${infScore}` : infScore}
              </Badge>
              <Badge variant="muted" className="gap-1">
                <Flame className="size-3 text-[#f59e0b]" />
                Séria {infStreak} (rekord {stats.bestStreak})
              </Badge>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 px-2 text-xs"
                onClick={() => {
                  setInfScore(0);
                  setInfStreak(0);
                  setInfCounts({ right: 0, wrong: 0, skipped: 0 });
                  nextInfinite();
                }}
              >
                <RotateCcw className="size-3" />
                <span>Reset</span>
              </Button>
            </>
          )}

          {mode === "survival" && (
            <>
              <Badge
                variant={
                  survScore > 0 ? "success" : survScore < 0 ? "destructive" : "muted"
                }
                data-quiz-score
              >
                Skóre: {survScore > 0 ? `+${survScore}` : survScore} (rekord{" "}
                {stats.bestSurvival})
              </Badge>
              <span
                className="inline-flex items-center gap-0.5 rounded-full border border-border bg-card px-2 py-0.5"
                aria-label={`Zostávajúce životy: ${survLives} z 3`}
              >
                {[0, 1, 2].map((i) => (
                  <Heart
                    key={i}
                    className={cn(
                      "size-3.5",
                      i < survLives
                        ? "fill-[#ef4444] text-[#ef4444]"
                        : "text-muted-foreground/30",
                    )}
                  />
                ))}
              </span>
              <Button
                type="button"
                variant="outline"
                size="sm"
                className="h-7 px-2 text-xs"
                onClick={() => resetSurvival()}
              >
                <RotateCcw className="size-3" />
                <span>Znova</span>
              </Button>
            </>
          )}

          {mode === "bank" && (
            <Badge variant="muted">
              {EXAM_QUESTION_COUNT} originál · {AI_QUESTION_COUNT} AI
            </Badge>
          )}
        </div>
      </div>

      {/* Filter & Scoring Bar */}
      <div className="quiz-toolbar shrink-0">
        <div className="flex flex-wrap items-center gap-1.5">
          {SOURCE_FILTERS.map((sf) => (
            <button
              key={sf.id}
              type="button"
              data-source-filter={sf.id}
              className={cn(
                "filter-pill btn-tactile",
                sourceFilter === sf.id && "active",
              )}
              onClick={() => applyFilterChange(sf.id, topicFilter)}
            >
              {sf.label}
            </button>
          ))}
          <span className="h-3.5 w-px bg-border mx-0.5 hidden sm:inline-block" />
          <select
            aria-label="Filter témy"
            value={topicFilter}
            onChange={(e) => applyFilterChange(sourceFilter, e.target.value)}
            className="h-7 rounded-[6px] border border-border bg-card px-2 text-xs text-foreground focus:outline-none focus:border-[var(--focus-blue)]"
          >
            {QUIZ_TOPICS.map((tp) => (
              <option key={tp.id} value={tp.id}>
                {tp.label}
              </option>
            ))}
          </select>

          {mode === "bank" && (
            <button
              type="button"
              className={cn(
                "filter-pill btn-tactile",
                bankOnlyMissed && "active",
              )}
              onClick={() => setBankOnlyMissed((v) => !v)}
            >
              Len moje chyby ({missedCount})
            </button>
          )}
        </div>

        <span className="text-[11px] font-mono text-muted-foreground hidden md:inline">
          Správne <b className="text-[var(--status-ok-fg)]">+1</b> · Nesprávne{" "}
          <b className="text-[var(--status-err-fg)]">−1</b> · Preskočiť <b>0</b>
        </span>
      </div>

      {/* Main Scrollable Content Area */}
      <div className="quiz-body">
        {/* ==================== TEST04 SUMMARY SCREEN ==================== */}
        {mode === "test04" && testFinished ? (
          <section className="quiz-card p-5 flex flex-col gap-4">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Výsledok simulácie · Malý test 04
                </span>
                <h2 className="m-0 mt-1 text-xl font-bold tracking-tight">
                  Celkové skóre:{" "}
                  <span
                    className={cn(
                      "font-mono",
                      testScoreSummary.score > 0
                        ? "text-[var(--status-ok-fg)]"
                        : testScoreSummary.score < 0
                          ? "text-[var(--status-err-fg)]"
                          : "text-foreground",
                    )}
                  >
                    {testScoreSummary.score > 0
                      ? `+${testScoreSummary.score}`
                      : testScoreSummary.score}{" "}
                    / {testDeck.length}
                  </span>
                </h2>
                <p className="m-0 mt-1 text-xs text-muted-foreground">
                  Prepočet na AIS (0,5 b./otázka):{" "}
                  <b className="font-mono text-foreground">
                    {(testScoreSummary.score * 0.5).toFixed(1)} b.
                  </b>{" "}
                  z {(testDeck.length * 0.5).toFixed(1)} b. · Správne{" "}
                  {testScoreSummary.right} · Nesprávne {testScoreSummary.wrong} ·
                  Preskočené {testScoreSummary.skipped}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Button type="button" onClick={() => startNewTest()}>
                  <RotateCcw className="size-3.5" />
                  <span>Spustiť nový test</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onChangeMode?.("infinite")}
                >
                  <InfinityIcon className="size-3.5" />
                  <span>Nekonečný režim</span>
                </Button>
              </div>
            </div>

            <div className="flex flex-col gap-3">
              {testDeck.map((q, idx) => {
                const r = testAnswers[q.id];
                const isWrong = r && !r.ok && !r.skipped;
                return (
                  <div
                    key={q.id}
                    className={cn(
                      "rounded-[10px] border p-3.5 flex flex-col gap-2",
                      r?.ok
                        ? "border-[var(--status-ok-border)] bg-[var(--status-ok-bg)]"
                        : isWrong
                          ? "border-[var(--status-err-border)] bg-[var(--status-err-bg)]"
                          : "border-border bg-card",
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs font-bold text-muted-foreground">
                          #{idx + 1}
                        </span>
                        <SourceBadge question={q} />
                      </div>
                      <Badge
                        variant={
                          r?.ok
                            ? "success"
                            : isWrong
                              ? "destructive"
                              : "muted"
                        }
                      >
                        {r?.ok
                          ? "+1 · Správne"
                          : isWrong
                            ? "−1 · Nesprávne"
                            : "0 · Preskočené"}
                      </Badge>
                    </div>
                    <p className="m-0 text-sm font-medium leading-relaxed text-foreground">
                      <GlossaryText
                        text={q.statement}
                        onSelectTerm={onSelectTerm}
                      />
                    </p>
                    <p className="m-0 text-xs leading-relaxed text-foreground/90">
                      <GlossaryText
                        text={q.explanation}
                        onSelectTerm={onSelectTerm}
                      />
                    </p>
                    {isWrong && (
                      <TheoryBreakdown
                        question={q}
                        expandedByDefault={true}
                        onSelectTerm={onSelectTerm}
                        onOpenInTheory={onOpenInTheory}
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ) : mode === "bank" ? (
          /* ==================== QUESTION BANK & MISTAKE DRILL ==================== */
          <div className="flex flex-col gap-3">
            {bankFiltered.length === 0 ? (
              <div className="quiz-card p-6 text-center flex flex-col items-center gap-2">
                <p className="m-0 text-sm font-semibold text-foreground">
                  {bankOnlyMissed
                    ? "Zatiaľ nemáš žiadne nevyriešené chyby v tomto filtri."
                    : "Žiadne otázky nezodpovedajú zvolenému filtru."}
                </p>
                {bankOnlyMissed && (
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setBankOnlyMissed(false)}
                  >
                    Zobraziť všetky otázky
                  </Button>
                )}
              </div>
            ) : (
              bankFiltered.map((q, idx) => {
                const res = bankRevealed[q.id];
                const hist = stats.answered[q.id];
                return (
                  <article key={q.id} className="quiz-card p-4 flex flex-col gap-2.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-xs text-muted-foreground">
                          {idx + 1}.
                        </span>
                        <SourceBadge question={q} />
                        {hist?.lastWrong && (
                          <Badge variant="destructive" className="text-[10px]">
                            Naposledy chyba
                          </Badge>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Button
                          type="button"
                          size="xs"
                          variant={
                            res?.choice === true
                              ? res.ok
                                ? "default"
                                : "destructive"
                              : "outline"
                          }
                          onClick={() => handleBankAnswer(q, true)}
                        >
                          ÁNO
                        </Button>
                        <Button
                          type="button"
                          size="xs"
                          variant={
                            res?.choice === false
                              ? res.ok
                                ? "default"
                                : "destructive"
                              : "outline"
                          }
                          onClick={() => handleBankAnswer(q, false)}
                        >
                          NIE
                        </Button>
                      </div>
                    </div>

                    <p className="m-0 text-sm font-medium leading-relaxed text-foreground">
                      <GlossaryText
                        text={q.statement}
                        onSelectTerm={onSelectTerm}
                      />
                    </p>

                    {res && (
                      <div
                        className={cn(
                          "rounded-[8px] border p-3 text-xs leading-relaxed",
                          res.ok
                            ? "border-[var(--status-ok-border)] bg-[var(--status-ok-bg)]"
                            : "border-[var(--status-err-border)] bg-[var(--status-err-bg)]",
                        )}
                      >
                        <p className="m-0 font-semibold text-foreground mb-1">
                          {res.ok
                            ? "✓ Správne (+1 bod)"
                            : `✕ Nesprávne (−1 bod) · Správna odpoveď: ${q.answer ? "ÁNO" : "NIE"}`}
                        </p>
                        <p className="m-0 text-foreground/90">
                          <GlossaryText
                            text={q.explanation}
                            onSelectTerm={onSelectTerm}
                          />
                        </p>
                        <TheoryBreakdown
                          question={q}
                          expandedByDefault={!res.ok}
                          onSelectTerm={onSelectTerm}
                          onOpenInTheory={onOpenInTheory}
                        />
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        ) : activeQuestion ? (
          /* ==================== SINGLE-QUESTION ACTIVE CARD (TEST04 / INFINITE / SURVIVAL) ==================== */
          <div className="flex flex-col gap-3 max-w-4xl mx-auto w-full">
            {/* Test 04 progress strip */}
            {mode === "test04" && (
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center gap-1 flex-wrap">
                  {testDeck.map((q, i) => {
                    const r = testAnswers[q.id];
                    return (
                      <button
                        key={q.id}
                        type="button"
                        aria-label={`Otázka ${i + 1}`}
                        onClick={() => setTestIdx(i)}
                        className={cn(
                          "quiz-dot btn-tactile",
                          i === testIdx && "current",
                          r?.ok && "ok",
                          r && !r.ok && !r.skipped && "err",
                          r?.skipped && "skip",
                        )}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-xs text-muted-foreground">
                  Otázka {testIdx + 1} / {testDeck.length}
                </span>
              </div>
            )}

            {/* Question Card */}
            <section className="quiz-card p-5 flex flex-col gap-4" data-question-id={activeQuestion.id}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <SourceBadge question={activeQuestion} />
                  <Badge variant="muted">
                    {QUIZ_TOPICS.find((t) => t.id === activeQuestion.topic)?.label}
                  </Badge>
                </div>
                <span className="text-[11px] text-muted-foreground">
                  Podčiarknuté pojmy otvoríš kliknutím
                </span>
              </div>

              {/* Statement with underlined clickable terms */}
              <blockquote className="m-0 text-base sm:text-lg font-semibold leading-relaxed text-foreground tracking-tight">
                <GlossaryText
                  text={activeQuestion.statement}
                  onSelectTerm={onSelectTerm}
                />
              </blockquote>

              {/* Action Buttons: ÁNO (+1/-1), NIE (+1/-1), Preskočiť (0) */}
              <div className="grid grid-cols-2 sm:grid-cols-[1fr_1fr_auto] gap-2.5 pt-1">
                <button
                  type="button"
                  data-quiz-choice="true"
                  disabled={Boolean(activeResult)}
                  onClick={() => handleAnswerActive(true)}
                  className={cn(
                    "quiz-choice-btn btn-tactile",
                    activeResult?.choice === true &&
                      (activeResult.ok ? "choice-ok" : "choice-err"),
                    activeResult &&
                      activeResult.choice !== true &&
                      activeQuestion.answer === true &&
                      "choice-correct-hint",
                  )}
                >
                  <Check className="size-4" />
                  <span>ÁNO</span>
                  <kbd className="quiz-kbd">A</kbd>
                </button>

                <button
                  type="button"
                  data-quiz-choice="false"
                  disabled={Boolean(activeResult)}
                  onClick={() => handleAnswerActive(false)}
                  className={cn(
                    "quiz-choice-btn btn-tactile",
                    activeResult?.choice === false &&
                      (activeResult.ok ? "choice-ok" : "choice-err"),
                    activeResult &&
                      activeResult.choice !== false &&
                      activeQuestion.answer === false &&
                      "choice-correct-hint",
                  )}
                >
                  <X className="size-4" />
                  <span>NIE</span>
                  <kbd className="quiz-kbd">N</kbd>
                </button>

                <button
                  type="button"
                  data-quiz-choice="skip"
                  disabled={Boolean(activeResult) || !canSkip}
                  onClick={() => handleAnswerActive(null)}
                  className="col-span-2 sm:col-span-1 quiz-skip-btn btn-tactile"
                  title="Neodpovedať — 0 bodov namiesto penalizácie −1"
                >
                  <SkipForward className="size-3.5" />
                  <span>
                    Preskočiť (0)
                    {mode === "survival" ? ` · ${survSkipsLeft}×` : ""}
                  </span>
                </button>
              </div>

              {/* Immediate Feedback & Complete Theoretical Breakdown */}
              {activeResult && (
                <div
                  data-quiz-feedback={
                    activeResult.ok
                      ? "ok"
                      : activeResult.skipped
                        ? "skip"
                        : "wrong"
                  }
                  className={cn(
                    "rounded-[10px] border p-4 flex flex-col gap-2",
                    activeResult.ok
                      ? "border-[var(--status-ok-border)] bg-[var(--status-ok-bg)]"
                      : activeResult.skipped
                        ? "border-border bg-[var(--surface-sunken)]"
                        : "border-[var(--status-err-border)] bg-[var(--status-err-bg)]",
                  )}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {activeResult.ok ? (
                        <Check className="size-4 text-[var(--status-ok)]" />
                      ) : activeResult.skipped ? (
                        <SkipForward className="size-4 text-muted-foreground" />
                      ) : (
                        <AlertTriangle className="size-4 text-[var(--status-err)]" />
                      )}
                      <strong className="text-sm text-foreground">
                        {activeResult.ok
                          ? "Správne! (+1 bod)"
                          : activeResult.skipped
                            ? `Preskočené (0 bodov) · Správna odpoveď je ${activeQuestion.answer ? "ÁNO" : "NIE"}`
                            : `Nesprávne (−1 bod) · Správna odpoveď je ${activeQuestion.answer ? "ÁNO" : "NIE"}`}
                      </strong>
                    </div>

                    <Button
                      type="button"
                      size="sm"
                      id="quiz-next"
                      onClick={handleAdvanceActive}
                    >
                      <span>
                        {mode === "survival" && survOver
                          ? "Koniec výzvy · Hrať znova"
                          : mode === "test04" && testIdx === testDeck.length - 1
                            ? "Zobraziť vyhodnotenie"
                            : "Ďalšia otázka"}
                      </span>
                      <ArrowRight className="size-3.5" />
                    </Button>
                  </div>

                  {/* Specific explanation tailored to this exact question */}
                  <p className="m-0 text-[13.5px] leading-relaxed text-foreground/95">
                    <GlossaryText
                      text={activeQuestion.explanation}
                      onSelectTerm={onSelectTerm}
                    />
                  </p>

                  {mode === "survival" && survOver && (
                    <div className="rounded-[8px] border border-[var(--status-err-border)] bg-card px-3 py-2 text-xs text-foreground">
                      Minuli sa ti všetky 3 životy. Dosiahnuté skóre:{" "}
                      <b className="font-mono">{survScore}</b> (tvoj rekord:{" "}
                      <b className="font-mono">{stats.bestSurvival}</b>).
                    </div>
                  )}

                  {/* Full breakdown of every theoretical concept that makes up the question */}
                  <TheoryBreakdown
                    question={activeQuestion}
                    expandedByDefault={!activeResult.ok}
                    onSelectTerm={onSelectTerm}
                    onOpenInTheory={onOpenInTheory}
                  />
                </div>
              )}
            </section>

            {/* Session mini-stats bar for infinite mode */}
            {mode === "infinite" && (
              <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs text-muted-foreground">
                <span>
                  Relácia: <b className="text-foreground">{infCounts.right}</b>{" "}
                  správne · <b className="text-foreground">{infCounts.wrong}</b>{" "}
                  nesprávne ·{" "}
                  <b className="text-foreground">{infCounts.skipped}</b>{" "}
                  preskočené
                </span>
                <span>
                  Najlepšie skóre:{" "}
                  <b className="font-mono text-foreground">
                    {stats.bestInfiniteScore}
                  </b>
                </span>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </main>
  );
}
