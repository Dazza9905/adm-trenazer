import * as React from "react";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
} from "lucide-react";
import { cheatVisuals, PHASE_META } from "../cheat-visuals.js";
import { cn } from "@/lib/utils";

const NODE_R = 16;

function computeEdgeGeometry(edge, nodesById, directed) {
  const a = nodesById[edge.a];
  const b = nodesById[edge.b];
  if (!a || !b) return null;

  if (edge.a === edge.b) {
    // Self-loop above the vertex
    const d = `M ${a.x - 9} ${a.y - 14} C ${a.x - 42} ${a.y - 68} ${a.x + 42} ${a.y - 68} ${a.x + 9} ${a.y - 14}`;
    return {
      d,
      labelX: a.x + (edge.labelOffset?.x || 0),
      labelY: a.y - 54 + (edge.labelOffset?.y || 0),
    };
  }

  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len;
  const uy = dy / len;

  const startPad = NODE_R + 1;
  const endPad = directed ? NODE_R + 5 : NODE_R + 1;
  const sx = a.x + ux * startPad;
  const sy = a.y + uy * startPad;
  const ex = b.x - ux * endPad;
  const ey = b.y - uy * endPad;

  const curve = edge.curve || 0;
  // Normal perpendicular vector
  const nx = -uy;
  const ny = ux;
  const cx = (a.x + b.x) / 2 + nx * curve;
  const cy = (a.y + b.y) / 2 + ny * curve;

  const d =
    curve !== 0
      ? `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${cx.toFixed(1)} ${cy.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`
      : `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`;

  // Midpoint on quadratic bezier at t = 0.5
  const midX = 0.25 * sx + 0.5 * cx + 0.25 * ex;
  const midY = 0.25 * sy + 0.5 * cy + 0.25 * ey;

  return {
    d,
    labelX: midX + (edge.labelOffset?.x || 0),
    labelY: midY + (edge.labelOffset?.y || 0),
  };
}

export function CheatSheetVisualizer({ moduleId, open }) {
  const viz = cheatVisuals[moduleId];
  const uid = React.useId().replace(/:/g, "");
  const [stepIdx, setStepIdx] = React.useState(0);
  const [direction, setDirection] = React.useState(1);
  const [playing, setPlaying] = React.useState(false);

  // Reset step & autoplay when switching module or closing drawer
  React.useEffect(() => {
    setStepIdx(0);
    setDirection(1);
    setPlaying(false);
  }, [moduleId]);

  React.useEffect(() => {
    if (!open) setPlaying(false);
  }, [open]);

  const total = viz?.steps?.length || 0;

  React.useEffect(() => {
    if (!playing || !open || total <= 1) return undefined;
    const id = window.setInterval(() => {
      setDirection(1);
      setStepIdx((prev) => {
        if (prev >= total - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => window.clearInterval(id);
  }, [playing, open, total]);

  const nodesById = React.useMemo(() => {
    if (!viz) return {};
    return Object.fromEntries(viz.nodes.map((n) => [n.id, n]));
  }, [viz]);

  const edgeGeoms = React.useMemo(() => {
    if (!viz) return [];
    return viz.edges.map((e) => ({
      edge: e,
      geom: computeEdgeGeometry(e, nodesById, Boolean(viz.directed)),
    }));
  }, [viz, nodesById]);

  if (!viz || !total) return null;

  const safeIdx = Math.min(stepIdx, total - 1);
  const step = viz.steps[safeIdx];
  const phase = PHASE_META[step.phaseKind] || PHASE_META.start;
  const isFirst = safeIdx === 0;
  const isLast = safeIdx === total - 1;
  const progressPct = ((safeIdx + 1) / total) * 100;

  const tokenNode = step.token ? nodesById[step.token] : null;

  const goTo = (next) => {
    setPlaying(false);
    setDirection(next >= safeIdx ? 1 : -1);
    setStepIdx(Math.max(0, Math.min(total - 1, next)));
  };

  const handlePrev = () => {
    if (!isFirst) goTo(safeIdx - 1);
  };

  const handleNext = () => {
    setPlaying(false);
    if (isLast) {
      setDirection(-1);
      setStepIdx(0);
    } else {
      setDirection(1);
      setStepIdx(safeIdx + 1);
    }
  };

  const handleTogglePlay = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (isLast) {
      setDirection(1);
      setStepIdx(0);
    }
    setPlaying(true);
  };

  const markerFor = (state) => {
    if (!viz.directed) return undefined;
    if (state === "active") return `url(#${uid}-arr-active)`;
    if (state === "done") return `url(#${uid}-arr-done)`;
    if (state === "warn") return `url(#${uid}-arr-warn)`;
    if (state === "dim") return `url(#${uid}-arr-dim)`;
    return `url(#${uid}-arr-default)`;
  };

  return (
    <section
      className="cheat-viz"
      aria-label="Interaktívna ukážka postupu"
      data-cheat-viz={moduleId}
      data-step-index={safeIdx}
    >
      {/* Top phase bar (status only, nav buttons live on bottom) */}
      <div className="cheat-viz-header">
        <span className={cn("cheat-phase-pill", `phase-${step.phaseKind}`)}>
          {phase.label}
        </span>
        <span className="cheat-viz-counter tabular-nums">
          Krok {safeIdx + 1} / {total}
        </span>
      </div>

      {/* Smooth progress bar */}
      <div className="cheat-viz-progress" aria-hidden="true">
        <div
          className={cn("cheat-viz-progress-fill", `phase-${step.phaseKind}`)}
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Animated blueprint SVG canvas */}
      <div className="cheat-viz-stage">
        <svg
          viewBox="0 0 340 168"
          className="cheat-viz-svg"
          role="img"
          aria-label={`Vizualizácia kroku ${safeIdx + 1}: ${step.title}`}
        >
          <defs>
            {[
              ["default", "var(--muted-foreground)"],
              ["active", "var(--focus-blue)"],
              ["done", "var(--status-ok)"],
              ["warn", "#f59e0b"],
              ["dim", "var(--tertiary-foreground)"],
            ].map(([key, color]) => (
              <marker
                key={key}
                id={`${uid}-arr-${key}`}
                viewBox="0 0 10 10"
                refX="8.5"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto"
              >
                <path d="M 0 1 L 9 5 L 0 9 z" fill={color} />
              </marker>
            ))}
          </defs>

          {/* Optional Min-Cut line */}
          {step.cutLine && (
            <line
              x1={step.cutLine.x1}
              y1={step.cutLine.y1}
              x2={step.cutLine.x2}
              y2={step.cutLine.y2}
              className="cheat-cut-line"
            />
          )}

          {/* Edges */}
          {edgeGeoms.map(({ edge, geom }) => {
            if (!geom) return null;
            const state = step.edgeStates?.[edge.id] || "default";
            const label =
              step.edgeLabels?.[edge.id] !== undefined
                ? step.edgeLabels[edge.id]
                : edge.weight;
            const isFlowing = state === "active" || state === "dup";

            return (
              <g
                key={edge.id}
                className={cn(
                  "cheat-edge",
                  `state-${state}`,
                  edge.dashed && "is-dashed",
                )}
              >
                <path
                  d={geom.d}
                  className="cheat-edge-base"
                  markerEnd={markerFor(state)}
                />
                {isFlowing && (
                  <path d={geom.d} className="cheat-edge-flow" />
                )}
                {label && state !== "hidden" && (
                  <g className="cheat-edge-label">
                    <rect
                      x={geom.labelX - Math.max(12, label.length * 4 + 6)}
                      y={geom.labelY - 9}
                      width={Math.max(24, label.length * 8 + 12)}
                      height={18}
                      rx={5}
                      className={cn("cheat-weight-bg", `state-${state}`)}
                    />
                    <text
                      x={geom.labelX}
                      y={geom.labelY + 4}
                      className={cn("cheat-weight-text", `state-${state}`)}
                    >
                      {label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {viz.nodes.map((node) => {
            const state = step.nodeStates?.[node.id] || "default";
            const sub = step.nodeSub?.[node.id];
            const displayLabel = node.label || node.id;
            const smallLabel = displayLabel.length > 2;
            const subY = node.y >= 128 ? node.y + 26 : node.y + 28;

            return (
              <g
                key={node.id}
                className={cn("cheat-node", `state-${state}`)}
              >
                {state === "active" && (
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={NODE_R + 6}
                    className="cheat-node-halo"
                  />
                )}
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={NODE_R}
                  className="cheat-node-circle"
                />
                <text
                  x={node.x}
                  y={node.y + (smallLabel ? 3.5 : 5)}
                  className={cn(
                    "cheat-node-label",
                    smallLabel && "is-compact",
                  )}
                >
                  {displayLabel}
                </text>
                {sub && (
                  <text
                    x={node.x}
                    y={subY}
                    className={cn("cheat-node-sub", `state-${state}`)}
                  >
                    {sub}
                  </text>
                )}
              </g>
            );
          })}

          {/* Smoothly gliding token cursor */}
          <g
            className="cheat-token"
            style={{
              opacity: tokenNode ? 1 : 0,
              transform: tokenNode
                ? `translate(${tokenNode.x}px, ${tokenNode.y}px)`
                : "translate(170px, 84px)",
            }}
            aria-hidden="true"
          >
            <circle cx={NODE_R - 2} cy={-NODE_R + 2} r={5.5} className="cheat-token-dot" />
          </g>
        </svg>

        {step.badge && (
          <div
            key={`${moduleId}-badge-${safeIdx}`}
            className={cn("cheat-viz-badge", `phase-${step.phaseKind}`)}
          >
            {step.badge}
          </div>
        )}
      </div>

      {/* Animated step explanation */}
      <div
        key={`${moduleId}-step-${safeIdx}`}
        className={cn(
          "cheat-viz-explain",
          direction >= 0 ? "enter-forward" : "enter-back",
        )}
      >
        <div className="cheat-viz-title">{step.title}</div>
        <p className="cheat-viz-desc">{step.explain}</p>
      </div>

      {/* Bottom navigation bar */}
      <div className="cheat-viz-nav" role="group" aria-label="Ovládanie krokov ukážky">
        <div className="cheat-viz-nav-left">
          <button
            type="button"
            className="cheat-nav-btn btn-tactile"
            onClick={handlePrev}
            disabled={isFirst}
            aria-label="Predchádzajúci krok"
          >
            <ChevronLeft className="size-3.5" />
            <span>Späť</span>
          </button>

          <button
            type="button"
            className={cn(
              "cheat-nav-btn cheat-nav-icon btn-tactile",
              playing && "is-playing",
            )}
            onClick={handleTogglePlay}
            aria-label={playing ? "Pozastaviť animáciu" : "Prehrať animáciu"}
            title={playing ? "Pozastaviť" : "Prehrať automaticky"}
          >
            {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
          </button>
        </div>

        <div className="cheat-viz-dots" role="tablist" aria-label="Výber kroku">
          {viz.steps.map((s, idx) => {
            const meta = PHASE_META[s.phaseKind] || PHASE_META.start;
            return (
              <button
                key={idx}
                type="button"
                role="tab"
                aria-selected={idx === safeIdx}
                aria-label={`Krok ${idx + 1}: ${meta.label}`}
                title={`${idx + 1}. ${meta.label}: ${s.title}`}
                className={cn(
                  "cheat-step-dot",
                  idx === safeIdx && "active",
                  idx < safeIdx && "visited",
                )}
                onClick={() => goTo(idx)}
              />
            );
          })}
        </div>

        <button
          type="button"
          className="cheat-nav-btn cheat-nav-primary btn-tactile"
          onClick={handleNext}
          data-cheat-next
        >
          {isLast ? (
            <>
              <RotateCcw className="size-3.5" />
              <span>Od začiatku</span>
            </>
          ) : (
            <>
              <span>Ďalší krok</span>
              <ChevronRight className="size-3.5" />
            </>
          )}
        </button>
      </div>
    </section>
  );
}
