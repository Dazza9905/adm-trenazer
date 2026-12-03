import * as React from "react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  CornerDownLeft,
  Delete,
  Lightbulb,
  RotateCcw,
} from "lucide-react";
import { labels, walkLabels } from "../content.js";
import { isCv9, conditionLabels } from "../cv9.js";
import { isCv10 } from "../cv10.js";
import { isCv11, treeLabels } from "../cv11.js";
import { isCv12 } from "../cv12.js";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function AnswerPanel({
  exercise,
  activeGraph,
  currentState,
  algo,
  mode,
  selected,
  onToggleOption,
  answer,
  onAnswerChange,
  draft9,
  finalized,
  awarded,
  trainingMode,
  errorShakeSeq,
  exerciseSeq,
  onCheck,
  onHint,
  onNext,
  onPerformCv8,
  onVertex9,
  onPick10,
  onVertex11,
  onVertex12,
  onResetFlowPath,
  onStepBack,
  onStepForward,
  onJumpHistory,
}) {
  const inputRef = React.useRef(null);
  const [shaking, setShaking] = React.useState(false);

  React.useEffect(() => {
    if (!errorShakeSeq) return;
    setShaking(false);
    const raf = requestAnimationFrame(() => setShaking(true));
    const timer = setTimeout(() => setShaking(false), 360);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [errorShakeSeq]);

  const { moduleId, sequence, focusVertex, q9, q10, q11, q12, history, cursor } =
    exercise;
  const cv9 = isCv9(moduleId);
  const cv10 = isCv10(moduleId);
  const cv11 = isCv11(moduleId);
  const cv12 = isCv12(moduleId);
  const isCv9Custom = cv9 && !["complete9", "tsp9"].includes(moduleId);
  const isCv10Custom = cv10 && moduleId !== "digraph10";
  const isMultiChoice = ["types", "walk"].includes(moduleId);
  const isAlgoSteps = algo && mode === "steps";

  const showFooterActions = !algo || mode === "whole";
  const showNext =
    ((cv9 || cv10 || cv11 || cv12) && awarded) ||
    (trainingMode === "learning" && finalized);

  const handleKeypadPress = (k) => {
    if (finalized) return;
    if (k === "↵") {
      onCheck();
      return;
    }
    if (k === "?") {
      onHint();
      return;
    }
    const input = inputRef.current;
    const start = input?.selectionStart ?? answer.length;
    const end = input?.selectionEnd ?? start;
    if (k === "←" || (k === "→" && !algo)) {
      if (input) {
        input.focus();
        const idx = Math.max(
          0,
          Math.min(answer.length, start + (k === "←" ? -1 : 1)),
        );
        input.setSelectionRange(idx, idx);
      }
      return;
    }
    let insert = k === "AC" ? "" : k === "⌫" ? "" : k === "→" ? " → " : k;
    if (
      algo &&
      activeGraph.vertices.includes(k) &&
      start === end &&
      /[A-Z]$/.test(answer.slice(0, start))
    ) {
      insert = " → " + k;
    }
    let a = start;
    let b = end;
    if (k === "⌫" && a === b) a = Math.max(0, a - 1);
    const nextVal =
      k === "AC" ? "" : answer.slice(0, a) + insert + answer.slice(b);
    onAnswerChange(nextVal);
    requestAnimationFrame(() => {
      if (!inputRef.current) return;
      inputRef.current.focus({ preventScroll: true });
      const at = k === "AC" ? 0 : a + insert.length;
      inputRef.current.setSelectionRange(at, at);
    });
  };

  const renderCv10Body = () => {
    const s = currentState;
    const relaxKeys = [
      "1",
      "2",
      "3",
      "⌫",
      "4",
      "5",
      "6",
      "AC",
      "7",
      "8",
      "9",
      "?",
      "0",
      "↵",
    ];

    if (q10.id === "dtsp10") {
      return (
        <>
          <div className={cn("sequence", shaking && "shake-error")}>
            Trasa: {s.path.join(" → ")} · cena {s.cost}
          </div>
          {s.done ? (
            <div className="rounded-[6px] border border-[var(--status-ok-border)] bg-[var(--status-ok-bg)] px-3 py-2 text-xs text-[var(--status-ok-fg)]">
              <div className="font-semibold">Orientovaný Hamiltonovský cyklus</div>
              <div className="mt-0.5 font-mono font-bold text-sm">
                {s.path.join(" → ")} · cena {s.cost}
              </div>
            </div>
          ) : (
            <div
              className="step-choices"
              style={{
                "--vertex-columns": Math.ceil(q10.g.vertices.length / 2),
              }}
            >
              {q10.g.vertices.map((v) => (
                <Button
                  key={v}
                  variant="secondary"
                  data-v10={v}
                  disabled={finalized}
                  onClick={() => onPick10(v)}
                >
                  {v}
                </Button>
              ))}
            </div>
          )}
          <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
            <Button
              id="back"
              variant="outline"
              size="xs"
              disabled={cursor === 0}
              onClick={onStepBack}
            >
              <ArrowLeft /> Späť
            </Button>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              Krok {cursor} · {Math.min(s.path.length, q10.g.vertices.length)}/{q10.g.vertices.length} vrcholov
            </span>
            <Button
              id="forward"
              variant="outline"
              size="xs"
              disabled={cursor === history.length - 1}
              onClick={onStepForward}
            >
              Ďalej <ArrowRight />
            </Button>
          </div>
        </>
      );
    }

    if (q10.id === "cpm10") {
      const targetTask = s.phase === "ct" ? s.pendingCt[0] : null;
      return (
        <>
          <div className="dijkstra-table-wrap">
            <table className="dijkstra-table" aria-label="Tabuľka kritickej cesty">
              <thead>
                <tr>
                  <th>Úloha</th>
                  {q10.tasks.map((t) => (
                    <th
                      key={t}
                      className={cn(
                        targetTask === t && "dj-col-relax",
                        s.ct[t] !== undefined && targetTask !== t && "dj-col-closed",
                        s.path.includes(t) && "dj-col-current",
                      )}
                    >
                      {t}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th>pt</th>
                  {q10.tasks.map((t) => (
                    <td key={t} className="text-muted-foreground">
                      {q10.pt[t]}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th>ct</th>
                  {q10.tasks.map((t) => (
                    <td
                      key={t}
                      className={cn(targetTask === t && "dj-col-relax font-bold")}
                    >
                      {s.ct[t] !== undefined ? s.ct[t] : "?"}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>

          {s.done ? (
            <div className="rounded-[6px] border border-[var(--status-ok-border)] bg-[var(--status-ok-bg)] px-3 py-2 text-xs text-[var(--status-ok-fg)] flex flex-col gap-0.5">
              <div className="font-mono font-bold text-sm">
                {s.path.join(" → ")} · dĺžka {q10.criticalLength}
              </div>
              <div>
                OPT (2 procesory) ≥ max({q10.criticalLength}, ⌈{q10.sumPt}/2⌉) ={" "}
                <strong>{q10.opt2}</strong>
              </div>
              <div className="font-mono text-[11px] opacity-90">
                Priorita: {q10.priorityList.map((t) => `${t}[${q10.solutionCt[t]}]`).join(" → ")}
              </div>
            </div>
          ) : s.phase === "ct" ? (
            <>
              <div
                className={cn(
                  "sequence border-[var(--focus-blue-border)]",
                  shaking && "shake-error",
                )}
              >
                ct({targetTask}) = {q10.pt[targetTask]} + max ct(
                {q10.succ[targetTask].join(", ")})
              </div>
              <Input
                ref={inputRef}
                id="answer"
                className={cn(
                  "answer-input h-9 text-base font-semibold",
                  shaking && "shake-error",
                )}
                type="text"
                inputMode="none"
                autoComplete="off"
                value={answer}
                placeholder={`Hodnota ct(${targetTask})`}
                onChange={(e) => onAnswerChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") onCheck();
                }}
              />
              <div className="keypad dijkstra-keypad">
                {relaxKeys.map((k) => {
                  const isPrimaryKey = k === "↵";
                  const isAccentKey = k === "⌫" || k === "AC" || k === "?";
                  return (
                    <Button
                      key={k}
                      variant={
                        isPrimaryKey
                          ? "default"
                          : isAccentKey
                            ? "secondary"
                            : "outline"
                      }
                      data-key={k}
                      className={cn(
                        k === "0" && "col-span-2",
                        k === "↵" && "col-span-2",
                      )}
                      aria-label={k === "↵" ? "Potvrdiť ct" : k}
                      onClick={() => handleKeypadPress(k)}
                    >
                      {k === "↵" ? (
                        <CornerDownLeft className="size-4" />
                      ) : k === "?" ? (
                        <Lightbulb className="size-4" />
                      ) : (
                        k
                      )}
                    </Button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div className={cn("sequence", shaking && "shake-error")}>
                Kritická cesta: {s.path.join(" → ")} → ?
              </div>
              <div
                className="step-choices"
                style={{
                  "--vertex-columns": Math.ceil((q10.tasks.length + 1) / 2),
                }}
              >
                {[...q10.tasks, "E"].map((v) => (
                  <Button
                    key={v}
                    variant="secondary"
                    data-v10={v}
                    disabled={finalized}
                    onClick={() => onPick10(v)}
                  >
                    {v}
                  </Button>
                ))}
              </div>
            </>
          )}

          <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
            <Button
              id="back"
              variant="outline"
              size="xs"
              disabled={cursor === 0}
              onClick={onStepBack}
            >
              <ArrowLeft /> Späť
            </Button>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              Krok {cursor} · {s.phase === "ct" ? "výpočet ct(v)" : "kritická cesta"}
            </span>
            <Button
              id="forward"
              variant="outline"
              size="xs"
              disabled={cursor === history.length - 1}
              onClick={onStepForward}
            >
              Ďalej <ArrowRight />
            </Button>
          </div>
        </>
      );
    }

    const targetRelax = s.phase === "relax" ? s.pendingRelax[0] : null;
    const arrow = q10.g.directed ? "→" : "–";

    return (
      <>
        {/* Live Dijkstra Distance & Predecessor Table */}
        <div className="dijkstra-table-wrap">
          <table className="dijkstra-table" aria-label="Tabuľka Dijkstrovho algoritmu">
            <thead>
              <tr>
                <th>v</th>
                {q10.g.vertices.map((v) => {
                  const isClosed = s.closed.includes(v);
                  const isCurrent = s.current === v;
                  const isTarget = targetRelax?.to === v;
                  return (
                    <th
                      key={v}
                      className={cn(
                        isCurrent && "dj-col-current",
                        isClosed && !isCurrent && "dj-col-closed",
                        isTarget && "dj-col-relax",
                      )}
                    >
                      {v}
                      {isClosed ? "✓" : ""}
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>d(v)</th>
                {q10.g.vertices.map((v) => {
                  const d = s.dist[v];
                  const isTarget = targetRelax?.to === v;
                  return (
                    <td
                      key={v}
                      className={cn(isTarget && "dj-col-relax font-bold")}
                    >
                      {Number.isFinite(d) ? d : "∞"}
                    </td>
                  );
                })}
              </tr>
              <tr>
                <th>pred</th>
                {q10.g.vertices.map((v) => (
                  <td key={v} className="text-muted-foreground">
                    {s.pred[v] || "—"}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Phase-specific step instruction + controls */}
        {s.done ? (
          <div className="rounded-[6px] border border-[var(--status-ok-border)] bg-[var(--status-ok-bg)] px-3 py-2 text-xs text-[var(--status-ok-fg)]">
            <div className="font-semibold">
              Najkratšia cesta {q10.start} → {q10.target}
            </div>
            <div className="mt-0.5 font-mono font-bold text-sm">
              {q10.optimalPath.join(" → ")} · cena {q10.optimum}
            </div>
          </div>
        ) : s.phase === "pick" ? (
          <>
            <div className={cn("sequence", shaking && "shake-error")}>
              {s.closed.length === 0
                ? `Krok 1: Vyber štartovací vrchol ${q10.start} (d = 0).`
                : "Vyber neuzavretý vrchol s najmenším d(v)."}
            </div>
            <div
              className="step-choices"
              style={{
                "--vertex-columns": Math.ceil(q10.g.vertices.length / 2),
              }}
            >
              {q10.g.vertices.map((v) => (
                <Button
                  key={v}
                  variant="secondary"
                  data-v10={v}
                  disabled={finalized}
                  onClick={() => onPick10(v)}
                >
                  {v}
                </Button>
              ))}
            </div>
          </>
        ) : (
          <>
            <div
              className={cn(
                "sequence border-[var(--focus-blue-border)]",
                shaking && "shake-error",
              )}
            >
              Relaxuj {targetRelax.to} cez {s.current}: d({s.current}) + w(
              {s.current}
              {arrow}
              {targetRelax.to}) = ?
            </div>
            <Input
              ref={inputRef}
              id="answer"
              className={cn(
                "answer-input h-9 text-base font-semibold",
                shaking && "shake-error",
              )}
              type="text"
              inputMode="none"
              autoComplete="off"
              value={answer}
              placeholder={`Nové d(${targetRelax.to})`}
              onChange={(e) => onAnswerChange(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") onCheck();
              }}
            />
            <div className="keypad dijkstra-keypad">
              {relaxKeys.map((k) => {
                const isPrimaryKey = k === "↵";
                const isAccentKey = k === "⌫" || k === "AC" || k === "?";
                return (
                  <Button
                    key={k}
                    variant={
                      isPrimaryKey
                        ? "default"
                        : isAccentKey
                          ? "secondary"
                          : "outline"
                    }
                    data-key={k}
                    className={cn(
                      k === "0" && "col-span-2",
                      k === "↵" && "col-span-2",
                    )}
                    aria-label={
                      k === "⌫"
                        ? "Vymazať posledný znak"
                        : k === "AC"
                          ? "Vymazať odpoveď"
                          : k === "↵"
                            ? "Potvrdiť relaxáciu"
                            : k === "?"
                              ? "Nápoveda"
                              : k
                    }
                    onClick={() => handleKeypadPress(k)}
                  >
                    {k === "↵" ? (
                      <CornerDownLeft className="size-4" />
                    ) : k === "?" ? (
                      <Lightbulb className="size-4" />
                    ) : (
                      k
                    )}
                  </Button>
                );
              })}
            </div>
          </>
        )}

        <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
          <Button
            id="back"
            variant="outline"
            size="xs"
            disabled={cursor === 0}
            onClick={onStepBack}
          >
            <ArrowLeft /> Späť
          </Button>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            Krok {cursor} · {s.closed.length}/{q10.g.vertices.length} uzavretých
          </span>
          <Button
            id="forward"
            variant="outline"
            size="xs"
            disabled={cursor === history.length - 1}
            onClick={onStepForward}
          >
            Ďalej <ArrowRight />
          </Button>
        </div>
      </>
    );
  };

  const renderCv9Body = () => {
    if (q9.id === "conditions9") {
      return (
        <div className="options">
          {Object.entries(conditionLabels).map(([k, v], i) => {
            const isSelected = selected.includes(k);
            return (
              <button
                key={`${exerciseSeq}-${k}`}
                type="button"
                className={cn(
                  "option btn-tactile stagger-item",
                  isSelected && "selected",
                )}
                style={{ "--stagger-index": i }}
                data-option={k}
                aria-pressed={isSelected}
                disabled={finalized}
                onClick={() => onToggleOption(k)}
              >
                <span className="flex-1 leading-snug">{v}</span>
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border text-[10px]",
                    isSelected
                      ? "border-[var(--focus-blue)] bg-[var(--focus-blue)] text-white"
                      : "border-[var(--border-strong)] bg-card",
                  )}
                >
                  {isSelected ? "✓" : ""}
                </span>
              </button>
            );
          })}
        </div>
      );
    }

    if (q9.id === "hamilton") {
      return (
        <>
          <div className={cn("sequence", shaking && "shake-error")}>
            {answer || "Zadaj postupnosť vrcholov…"}
          </div>
          <div
            className="step-choices"
            style={{
              "--vertex-columns": Math.ceil(q9.g.vertices.length / 2),
            }}
          >
            {q9.g.vertices.map((v) => (
              <Button
                key={v}
                variant="secondary"
                data-v9={v}
                disabled={finalized}
                onClick={() => onVertex9(v)}
              >
                {v}
              </Button>
            ))}
          </div>
          <div className="history-controls flex items-center gap-2">
            <Button
              id="v9-delete"
              variant="outline"
              size="sm"
              disabled={finalized || !answer}
              onClick={() =>
                onAnswerChange(answer.split(" → ").slice(0, -1).join(" → "))
              }
            >
              <Delete /> Späť
            </Button>
            <Button
              id="v9-clear"
              variant="outline"
              size="sm"
              disabled={finalized || !answer}
              onClick={() => onAnswerChange("")}
            >
              <RotateCcw /> Vymazať
            </Button>
          </div>
        </>
      );
    }

    const pairs =
      ["eulerize", "semi9", "cheap9"].includes(q9.id) ||
      (q9.id === "insert9" && ["first", "second"].includes(currentState.phase));

    const instruction = currentState.done
      ? "Hotovo."
      : pairs
        ? `Zadaj dva vrcholy hrany${draft9.length ? `: ${draft9[0]} → …` : "."}`
        : q9.id === "insert9"
          ? currentState.phase === "outside"
            ? "Vyber nový vrchol X."
            : `Y=${currentState.y}, X=${currentState.x}. Vyber suseda Z na vloženie.`
          : !currentState.route.length
            ? `Vyber štart${q9.id === "rnn9" ? ` ${q9.g.vertices[currentState.results.length]}` : ""}.`
            : "Vyber ďalší vrchol.";

    return (
      <>
        <div className={cn("sequence v9-status", shaking && "shake-error")}>
          {instruction}
        </div>
        {currentState.route.length > 0 && (
          <div className="sequence">
            {currentState.route.join(" → ")}
            {currentState.cost ? ` · cena ${currentState.cost}` : ""}
          </div>
        )}
        {["eulerize", "semi9"].includes(q9.id) && (
          <div className="sequence">
            Duplikované:{" "}
            {currentState.copies
              .map((id) => {
                const e = q9.g.edges.find((x) => x.id === id);
                return `${e.a}–${e.b}`;
              })
              .join(", ") || "žiadne"}{" "}
            · cena {currentState.cost}
          </div>
        )}
        {q9.id === "cheap9" && (
          <div className="sequence">
            {currentState.used
              .map((id) => {
                const e = q9.g.edges.find((x) => x.id === id);
                return `${e.a}–${e.b}`;
              })
              .join(", ") || "Zatiaľ bez hrán"}{" "}
            · cena {currentState.cost}
          </div>
        )}
        {currentState.results.length > 0 && (
          <details className="v9-results">
            <summary>
              Výsledky behov ({currentState.results.length}/
              {q9.g.vertices.length}) · najlepšia cena{" "}
              {Math.min(...currentState.results.map((r) => r.cost))}
            </summary>
            <div className="mt-2 flex flex-col gap-1 font-mono text-xs">
              {currentState.results.map((r, idx) => (
                <p key={idx} className="m-0">
                  {r.route.join(" → ")} = {r.cost}
                </p>
              ))}
            </div>
          </details>
        )}
        <div
          className="step-choices"
          style={{
            "--vertex-columns": Math.ceil(q9.g.vertices.length / 2),
          }}
        >
          {q9.g.vertices.map((v) => (
            <Button
              key={v}
              variant="secondary"
              data-v9={v}
              onClick={() => onVertex9(v)}
            >
              {v}
            </Button>
          ))}
        </div>
        <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
          <Button
            id="back"
            variant="outline"
            size="xs"
            disabled={cursor === 0}
            onClick={onStepBack}
          >
            <ArrowLeft /> Späť
          </Button>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            Krok {cursor}
          </span>
          <Button
            id="forward"
            variant="outline"
            size="xs"
            disabled={cursor === history.length - 1}
            onClick={onStepForward}
          >
            Ďalej <ArrowRight />
          </Button>
        </div>
      </>
    );
  };

  const renderMultiChoice = () => {
    const entries = Object.entries(
      moduleId === "types" ? labels : walkLabels,
    ).filter(
      ([k]) =>
        !activeGraph.directed ||
        !["euler", "semi", "complete", "completeBipartite"].includes(k),
    );
    return (
      <>
        <p className="compact-hide m-0 text-[11.5px] text-muted-foreground">
          Môže platiť viac odpovedí súčasne.
        </p>
        <div className={cn("options", shaking && "shake-error")}>
          {entries.map(([k, v], i) => {
            const isSelected = selected.includes(k);
            return (
              <button
                key={`${exerciseSeq}-${k}`}
                type="button"
                className={cn(
                  "option btn-tactile stagger-item",
                  isSelected && "selected",
                )}
                style={{ "--stagger-index": i }}
                data-option={k}
                aria-pressed={isSelected}
                disabled={finalized}
                onClick={() => onToggleOption(k)}
              >
                <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-[4px] border border-border bg-card font-mono text-[10px] text-muted-foreground">
                  {String.fromCharCode(65 + i)}
                </span>
                <span className="flex-1 truncate leading-tight">{v}</span>
                <span
                  className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border text-[10px]",
                    isSelected
                      ? "border-[var(--focus-blue)] bg-[var(--focus-blue)] text-white"
                      : "border-[var(--border-strong)] bg-card",
                  )}
                >
                  {isSelected ? "✓" : ""}
                </span>
              </button>
            );
          })}
        </div>
        {activeGraph.directed && moduleId === "types" && (
          <p className="compact-hide m-0 text-[11px] leading-snug text-muted-foreground">
            Pri šípkach hodnotíme súvislosť a bipartitnosť po zanedbaní smeru.
          </p>
        )}
      </>
    );
  };

  const renderAlgoSteps = () => (
    <>
      <div className="flex items-center justify-between gap-2">
        <p className="compact-hide m-0 text-xs text-muted-foreground truncate">
          {currentState.done
            ? "Hotovo. Prejdená je každá hrana."
            : currentState.at === null
              ? "Vyber štartovací vrchol."
              : moduleId === "hierholzer" && !currentState.cycle.length
                ? "Vyber vrchol okruhu s nepoužitou hranou."
                : `Ďalší vrchol po ${currentState.at}`}
        </p>
        <Badge
          variant="muted"
          aria-label="Použité hrany"
          className="shrink-0"
        >
          {currentState.used.length} / {activeGraph.edges.length}
        </Badge>
      </div>

      <div className={cn("sequence", shaking && "shake-error")}>
        {currentState.route.join(" → ") || "Tvoj postup sa začne tu…"}
      </div>

      {currentState.cycle.length > 0 && (
        <div className="cycle-box rounded-[6px] border border-[var(--focus-blue-border)] bg-[var(--focus-blue-bg)] px-2.5 py-1.5">
          <div className="compact-hide text-[10.5px] font-medium text-[var(--focus-blue)]">
            Rozpracovaný cyklus
          </div>
          <p className="m-0 font-mono text-xs font-semibold text-foreground truncate">
            {currentState.cycle.join(" → ")}
          </p>
        </div>
      )}

      <Progress value={currentState.used.length} max={activeGraph.edges.length} />

      <div
        className="step-choices"
        style={{
          "--vertex-columns": Math.ceil(activeGraph.vertices.length / 2),
        }}
      >
        {activeGraph.vertices.map((v) => (
          <Button
            key={v}
            variant="secondary"
            data-start={v}
            disabled={finalized}
            onClick={() => onPerformCv8({ type: "vertex", v })}
          >
            {v}
          </Button>
        ))}
      </div>
    </>
  );

  const renderKeypadInput = () => {
    const keys = algo
      ? [...activeGraph.vertices, "→", "⌫", "AC", "↵"]
      : [
          "1",
          "2",
          "3",
          "⌫",
          "4",
          "5",
          "6",
          "AC",
          "7",
          "8",
          "9",
          "?",
          "←",
          "0",
          "→",
          "↵",
        ];

    const labelText =
      moduleId === "counts"
        ? "Výsledný počet"
        : moduleId === "degree"
          ? `Stupeň vrcholu ${focusVertex}`
          : moduleId === "cost"
            ? "Cena prechádzky"
            : "Postupnosť vrcholov oddelená medzerou";

    return (
      <>
        <label
          htmlFor="answer"
          className="compact-hide text-xs font-medium text-muted-foreground"
        >
          {labelText}
        </label>
        <Input
          ref={inputRef}
          id="answer"
          className={cn(
            "answer-input h-10 text-base font-semibold",
            shaking && "shake-error",
          )}
          type="text"
          inputMode="none"
          autoComplete="off"
          value={answer}
          placeholder={algo ? "A → B → C…" : "Tvoja odpoveď"}
          onChange={(e) => onAnswerChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onCheck();
          }}
        />
        <div className="keypad">
          {keys.map((k) => {
            const isPrimaryKey = k === "↵";
            const isAccentKey = k === "⌫" || k === "AC" || k === "?";
            const ariaLabel =
              k === "⌫"
                ? "Vymazať posledný znak"
                : k === "AC"
                  ? "Vymazať odpoveď"
                  : k === "↵"
                    ? "Skontrolovať odpoveď"
                    : k === "?"
                      ? "Nápoveda"
                      : k;
            return (
              <Button
                key={k}
                variant={
                  isPrimaryKey
                    ? "default"
                    : isAccentKey
                      ? "secondary"
                      : "outline"
                }
                data-key={k}
                aria-label={ariaLabel}
                onClick={() => handleKeypadPress(k)}
              >
                {k === "↵" ? (
                  <CornerDownLeft className="size-4" />
                ) : k === "?" ? (
                  <Lightbulb className="size-4" />
                ) : (
                  k
                )}
              </Button>
            );
          })}
        </div>
        {algo && (
          <p className="compact-hide m-0 text-[11px] text-muted-foreground">
            Klikanie na vrcholy dopĺňa zápis. Skladanie cyklov precvičíš v krokovom režime.
          </p>
        )}
      </>
    );
  };

  const renderCv11Body = () => {
    const s = currentState;
    if (q11.id === "trees11") {
      return (
        <div className="options">
          {Object.entries(treeLabels).map(([k, v], i) => {
            const isSelected = selected.includes(k);
            return (
              <button
                key={`${exerciseSeq}-${k}`}
                type="button"
                data-option={k}
                aria-pressed={isSelected}
                disabled={finalized}
                onClick={() => onToggleOption(k)}
                style={{ animationDelay: `${i * 22}ms` }}
                className={cn(
                  "option btn-tactile stagger-item",
                  isSelected && "selected",
                )}
              >
                <span className="option-check" aria-hidden="true">
                  {isSelected && <Check className="size-3 stroke-[2.75]" />}
                </span>
                <span className="truncate">{v}</span>
              </button>
            );
          })}
        </div>
      );
    }

    if (q11.id === "kruskal11" || q11.id === "prim11") {
      const targetEdges = q11.g.vertices.length - 1;
      return (
        <>
          <div className={cn("sequence", shaking && "shake-error")}>
            {s.done
              ? `Minimálna kostra hotová · cena ${s.cost}`
              : draft9.length
                ? `Vybraný 1. vrchol: ${draft9[0]} → vyber 2. vrchol hrany.`
                : q11.id === "prim11"
                  ? `Strom: {${s.tree.join(", ")}} · zadaj hranu zo stromu von.`
                  : `Zadaj dva vrcholy najlacnejšej hrany bez cyklu.`}
          </div>
          <div className="sequence text-xs">
            Hrany ({s.used.length}/{targetEdges}):{" "}
            {s.edgePairs.length ? s.edgePairs.join(", ") : "žiadne"} · cena{" "}
            {s.cost}
          </div>
          {!s.done && (
            <div
              className="step-choices"
              style={{
                "--vertex-columns": Math.ceil(q11.g.vertices.length / 2),
              }}
            >
              {q11.g.vertices.map((v) => (
                <Button
                  key={v}
                  variant={draft9[0] === v ? "default" : "secondary"}
                  data-v11={v}
                  disabled={finalized}
                  onClick={() => onVertex11(v)}
                >
                  {v}
                </Button>
              ))}
            </div>
          )}
          <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
            <Button
              id="back"
              variant="outline"
              size="xs"
              disabled={cursor === 0}
              onClick={onStepBack}
            >
              <ArrowLeft /> Späť
            </Button>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              Krok {cursor} · {s.used.length}/{targetEdges} hrán
            </span>
            <Button
              id="forward"
              variant="outline"
              size="xs"
              disabled={cursor === history.length - 1}
              onClick={onStepForward}
            >
              Ďalej <ArrowRight />
            </Button>
          </div>
        </>
      );
    }

    // dfs11 / bfs11
    return (
      <>
        <div className={cn("sequence", shaking && "shake-error")}>
          Poradie: {s.visited.join(" → ")}
        </div>
        <div className="sequence text-xs text-muted-foreground">
          {q11.id === "dfs11"
            ? `Zásobník: [${s.stack.join(", ")}]`
            : `Rad: [${s.queue.join(", ")}] · Úrovne: ${s.visited.map((v) => `${v}:${s.levels[v]}`).join(" ")}`}
        </div>
        {s.done ? (
          <div className="rounded-[6px] border border-[var(--status-ok-border)] bg-[var(--status-ok-bg)] px-3 py-2 text-xs text-[var(--status-ok-fg)]">
            <div className="font-semibold">
              {q11.id === "dfs11" ? "DFS dokončené" : "BFS dokončené"}
            </div>
            <div className="mt-0.5 font-mono font-bold text-sm">
              {s.visited.join(" → ")}
            </div>
          </div>
        ) : (
          <div
            className="step-choices"
            style={{
              "--vertex-columns": Math.ceil(q11.g.vertices.length / 2),
            }}
          >
            {q11.g.vertices.map((v) => (
              <Button
                key={v}
                variant="secondary"
                data-v11={v}
                disabled={finalized}
                onClick={() => onVertex11(v)}
              >
                {v}
              </Button>
            ))}
          </div>
        )}
        <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
          <Button
            id="back"
            variant="outline"
            size="xs"
            disabled={cursor === 0}
            onClick={onStepBack}
          >
            <ArrowLeft /> Späť
          </Button>
          <span className="font-mono text-xs tabular-nums text-muted-foreground">
            Krok {cursor} · {s.visited.length}/{q11.g.vertices.length} vrcholov
          </span>
          <Button
            id="forward"
            variant="outline"
            size="xs"
            disabled={cursor === history.length - 1}
            onClick={onStepForward}
          >
            Ďalej <ArrowRight />
          </Button>
        </div>
      </>
    );
  };

  const renderCv12Body = () => {
    const s = currentState;
    if (q12.id === "matching12") {
      const matchedPairs = q12.g.edges
        .filter((e) => s.used.includes(e.id))
        .map((e) => `${e.a}–${e.b}`);
      return (
        <>
          <div className={cn("sequence", shaking && "shake-error")}>
            {draft9.length
              ? `Vybraný 1. vrchol: ${draft9[0]} → vyber 2. vrchol hrany.`
              : "Klikaj dvojice vrcholov hrany (pridá alebo odoberie z M)."}
          </div>
          <div className="sequence text-xs">
            Párovanie M (|M| = {s.used.length}):{" "}
            {matchedPairs.length ? matchedPairs.join(", ") : "prázdne"}
          </div>
          <div
            className="step-choices"
            style={{
              "--vertex-columns": Math.ceil(q12.g.vertices.length / 2),
            }}
          >
            {q12.g.vertices.map((v) => (
              <Button
                key={v}
                variant={draft9[0] === v ? "default" : "secondary"}
                data-v12={v}
                disabled={finalized}
                onClick={() => onVertex12(v)}
              >
                {v}
              </Button>
            ))}
          </div>
          <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
            <Button
              id="back"
              variant="outline"
              size="xs"
              disabled={cursor === 0}
              onClick={onStepBack}
            >
              <ArrowLeft /> Späť
            </Button>
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              Krok {cursor} · |M| = {s.used.length}
            </span>
            <Button
              id="forward"
              variant="outline"
              size="xs"
              disabled={cursor === history.length - 1}
              onClick={onStepForward}
            >
              Ďalej <ArrowRight />
            </Button>
          </div>
        </>
      );
    }

    // flow12
    return (
      <>
        <div className={cn("sequence", shaking && "shake-error")}>
          {s.done
            ? `Maximálny tok = ${s.totalFlow}`
            : `Aktuálna cesta: ${s.path.join(" → ")} → ? · tok ${s.totalFlow}`}
        </div>
        {s.pushedLog.length > 0 && (
          <div className="sequence text-xs text-muted-foreground">
            Cesty: {s.pushedLog.join(" · ")}
          </div>
        )}
        {s.done && s.finalCut ? (
          <div className="rounded-[6px] border border-[var(--status-ok-border)] bg-[var(--status-ok-bg)] px-3 py-2 text-xs text-[var(--status-ok-fg)] flex flex-col gap-0.5">
            <div className="font-mono font-bold text-sm">
              Max Flow = {s.totalFlow} · Min-Cut = {s.finalCut.capacity}
            </div>
            <div className="font-mono text-[11px]">
              Rez: {"{"}
              {s.finalCut.sSide.join(", ")}
              {"}"} | {"{"}
              {s.finalCut.tSide.join(", ")}
              {"}"}
            </div>
          </div>
        ) : (
          <div
            className="step-choices"
            style={{
              "--vertex-columns": Math.ceil(q12.g.vertices.length / 2),
            }}
          >
            {q12.g.vertices.map((v) => (
              <Button
                key={v}
                variant="secondary"
                data-v12={v}
                disabled={finalized}
                onClick={() => onVertex12(v)}
              >
                {v}
              </Button>
            ))}
          </div>
        )}
        <div className="history-controls flex items-center justify-between gap-2 pt-0.5">
          <Button
            id="back"
            variant="outline"
            size="xs"
            disabled={cursor === 0}
            onClick={onStepBack}
          >
            <ArrowLeft /> Späť
          </Button>
          {s.path.length > 1 && !s.done ? (
            <Button
              variant="ghost"
              size="xs"
              onClick={onResetFlowPath}
            >
              <RotateCcw className="size-3" /> Zrušiť cestu
            </Button>
          ) : (
            <span className="font-mono text-xs tabular-nums text-muted-foreground">
              Krok {cursor} · tok {s.totalFlow}
            </span>
          )}
          <Button
            id="forward"
            variant="outline"
            size="xs"
            disabled={cursor === history.length - 1}
            onClick={onStepForward}
          >
            Ďalej <ArrowRight />
          </Button>
        </div>
      </>
    );
  };

  const showCheckButton =
    (!isCv10Custom && !cv11 && !cv12) ||
    (moduleId === "dijkstra10" && currentState.phase === "relax") ||
    (moduleId === "cpm10" && currentState.phase === "ct") ||
    moduleId === "trees11" ||
    moduleId === "matching12";

  const checkLabel =
    moduleId === "dijkstra10"
      ? "Potvrdiť relaxáciu"
      : moduleId === "cpm10"
        ? "Potvrdiť ct(v)"
        : "Skontrolovať";

  const headerBadge =
    moduleId === "dijkstra10" || moduleId === "cpm10"
      ? `${q10.start} → ${q10.target}`
      : moduleId === "dtsp10"
        ? `Štart ${q10.start}`
        : moduleId === "flow12"
          ? `Tok ${currentState.totalFlow}`
          : moduleId === "prim11" ||
              moduleId === "dfs11" ||
              moduleId === "bfs11"
            ? `Štart ${q11.start}`
            : null;

  return (
    <section className="answer-card">
      <div className="flex items-center justify-between px-3.5 py-2 border-b border-border bg-[var(--surface-sunken)] shrink-0">
        <span className="text-[11px] font-semibold tracking-wide uppercase text-muted-foreground">
          {algo || isCv10Custom || (cv11 && moduleId !== "trees11") || cv12
            ? "Postup"
            : "Odpoveď"}
        </span>
        {["walk", "cost"].includes(moduleId) && (
          <span className="text-[11px] text-muted-foreground">
            Zadaná prechádzka
          </span>
        )}
        {headerBadge && <Badge variant="accent">{headerBadge}</Badge>}
      </div>

      <div className="answer-card-body">
        {["walk", "cost"].includes(moduleId) && (
          <div className="sequence">{sequence.join(" → ")}</div>
        )}

        {cv12
          ? renderCv12Body()
          : cv11
            ? renderCv11Body()
            : isCv10Custom
              ? renderCv10Body()
              : isCv9Custom
                ? renderCv9Body()
                : isMultiChoice
                  ? renderMultiChoice()
                  : isAlgoSteps
                    ? renderAlgoSteps()
                    : renderKeypadInput()}
      </div>

      {/* Pinned action bar with safe-area bottom breathing room */}
      <div className="answer-footer shrink-0 border-t border-border bg-[var(--surface-sunken)] px-3 pt-2 flex flex-col gap-1.5">
        {isAlgoSteps && (
          <div className="history-controls flex items-center justify-between gap-1.5">
            <Button
              id="back"
              variant="outline"
              size="xs"
              disabled={cursor === 0}
              onClick={onStepBack}
            >
              <ArrowLeft />
              <span className="hidden sm:inline">Späť</span>
            </Button>
            <span
              aria-label={`Krok ${cursor}`}
              className="font-mono text-xs font-semibold tabular-nums text-foreground px-1"
            >
              {cursor}
            </span>
            <Button
              id="forward"
              variant="outline"
              size="xs"
              disabled={cursor === history.length - 1}
              onClick={onStepForward}
            >
              <span className="hidden sm:inline">Ďalej</span>
              <ArrowRight />
            </Button>
            <select
              id="history"
              aria-label="Návrat k vypracovanému kroku"
              value={cursor}
              onChange={(e) => onJumpHistory(Number(e.target.value))}
              className="hidden sm:block h-7 rounded-[4px] border border-border bg-card px-1.5 font-mono text-xs text-foreground"
            >
              {history.map((_, i) => (
                <option key={i} value={i}>
                  #{i}
                </option>
              ))}
            </select>
            <Button
              id="hint"
              variant="outline"
              size="xs"
              disabled={finalized}
              onClick={onHint}
              className="ml-auto"
            >
              <Lightbulb /> Nápoveda
            </Button>
          </div>
        )}

        {showFooterActions && (
          <div className="answer-actions flex items-center gap-2">
            {showCheckButton && (
              <Button
                id="check"
                variant="default"
                size="sm"
                disabled={finalized}
                onClick={onCheck}
                className="flex-1 justify-center font-semibold"
              >
                <Check /> {checkLabel}
              </Button>
            )}
            <Button
              id="hint"
              variant="outline"
              size="sm"
              disabled={finalized}
              onClick={onHint}
              className={cn(!showCheckButton && "flex-1 justify-center")}
            >
              <Lightbulb /> Nápoveda
            </Button>
          </div>
        )}

        {showNext && (
          <Button
            id="next"
            variant="secondary"
            size="sm"
            onClick={onNext}
            className="w-full justify-center font-semibold border-[var(--focus-blue-border)] text-[var(--focus-blue)]"
          >
            Ďalší príklad <ChevronRight />
          </Button>
        )}
      </div>
    </section>
  );
}
