import * as React from "react";
import { placeWeightLabels } from "../graph-layout.js";
import { isCv9 } from "../cv9.js";
import { isCv10 } from "../cv10.js";
import { isCv11 } from "../cv11.js";
import { isCv12 } from "../cv12.js";

const BASE_W = 480;
const BASE_H = 485;
const CENTER_X = 240;
const CENTER_Y = 207.5; // -35 + 485/2

export function GraphCanvas({
  graph,
  moduleId,
  mode,
  algo,
  focusVertex,
  currentState,
  onVertexClick,
  zoom = 1,
  onZoomChange,
}) {
  const n = graph.vertices.length;
  const cv10 = isCv10(moduleId);
  const cv11 = isCv11(moduleId);
  const cv12 = isCv12(moduleId);
  const svgRef = React.useRef(null);
  const [pan, setPan] = React.useState({ x: 0, y: 0 });
  const [isPanning, setIsPanning] = React.useState(false);
  const dragRef = React.useRef(null);
  const pinchRef = React.useRef(null);

  // Reset pan when graph changes or zoom returns to <= 1
  React.useEffect(() => {
    setPan({ x: 0, y: 0 });
  }, [graph]);

  React.useEffect(() => {
    if (zoom <= 1) setPan({ x: 0, y: 0 });
  }, [zoom]);

  // Non-passive wheel listener for smooth zoom over graph stage
  React.useEffect(() => {
    const el = svgRef.current;
    if (!el || !onZoomChange) return;
    const onWheel = (e) => {
      e.preventDefault();
      const delta = e.deltaY < 0 ? 0.12 : -0.12;
      onZoomChange((z) => z + delta);
    };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [onZoomChange]);

  const { pos, edgePaths, weightPositions } = React.useMemo(() => {
    const positions =
      graph.positions ||
      Object.fromEntries(
        graph.vertices.map((v, i) => [
          v,
          {
            x: 240 + 165 * Math.cos((2 * Math.PI * i) / n - Math.PI / 2),
            y: 215 + 155 * Math.sin((2 * Math.PI * i) / n - Math.PI / 2),
          },
        ]),
      );
    const curves = [];
    const paths = graph.edges.map((e) => {
      const a = positions[e.a];
      const b = positions[e.b];
      const pairKey = [e.a, e.b].sort().join();
      const same = graph.edges.filter(
        (x) => [x.a, x.b].sort().join() === pairKey,
      );
      const idx = same.indexOf(e);
      const offset = (idx - (same.length - 1) / 2) * 55 * (e.a < e.b ? 1 : -1);
      const len = Math.hypot(b.x - a.x, b.y - a.y) || 1;
      const mx = (a.x + b.x) / 2 - ((b.y - a.y) / len) * offset;
      const my = (a.y + b.y) / 2 + ((b.x - a.x) / len) * offset;
      const dx = (b.x - a.x) / len;
      const dy = (b.y - a.y) / len;

      if (graph.weighted) {
        curves.push({
          id: e.id,
          points:
            e.a === e.b
              ? [
                  { x: a.x - 12, y: a.y - 16 },
                  { x: a.x - 80, y: a.y - 85 },
                  { x: a.x + 80, y: a.y - 85 },
                  { x: a.x + 12, y: a.y - 16 },
                ]
              : [
                  { x: a.x + dx * 24, y: a.y + dy * 24 },
                  { x: mx, y: my },
                  { x: b.x - dx * 27, y: b.y - dy * 27 },
                ],
        });
      }

      const d =
        e.a === e.b
          ? `M ${a.x - 12} ${a.y - 16} C ${a.x - 80} ${a.y - 85} ${a.x + 80} ${a.y - 85} ${a.x + 12} ${a.y - 16}`
          : `M ${a.x + dx * 24} ${a.y + dy * 24} Q ${mx} ${my} ${b.x - dx * 27} ${b.y - dy * 27}`;

      return { edge: e, d };
    });

    const wPos = placeWeightLabels(curves, Object.values(positions));
    return { pos: positions, edgePaths: paths, weightPositions: wPos };
  }, [graph, n]);

  const relaxingEdgeId =
    moduleId === "dijkstra10" && currentState.phase === "relax"
      ? currentState.pendingRelax?.[0]?.edgeId
      : null;
  const relaxingTarget =
    moduleId === "dijkstra10" && currentState.phase === "relax"
      ? currentState.pendingRelax?.[0]?.to
      : moduleId === "cpm10" && currentState.phase === "ct"
        ? currentState.pendingCt?.[0]
        : null;

  const safeZoom = Math.min(2.5, Math.max(0.5, zoom));
  const vbW = BASE_W / safeZoom;
  const vbH = BASE_H / safeZoom;
  const maxPanX = Math.max(0, (BASE_W - vbW) / 2 + 60);
  const maxPanY = Math.max(0, (BASE_H - vbH) / 2 + 60);
  const clampedPanX = Math.min(maxPanX, Math.max(-maxPanX, pan.x));
  const clampedPanY = Math.min(maxPanY, Math.max(-maxPanY, pan.y));
  const vbX = CENTER_X - vbW / 2 - clampedPanX;
  const vbY = CENTER_Y - vbH / 2 - clampedPanY;

  const handlePointerDown = (e) => {
    if (safeZoom <= 1) return;
    if (e.button !== 0 && e.pointerType === "mouse") return;
    if (e.target.closest?.(".vertex")) return;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      originX: clampedPanX,
      originY: clampedPanY,
      moved: false,
    };
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const dxPx = e.clientX - d.startX;
    const dyPx = e.clientY - d.startY;
    if (!d.moved && Math.hypot(dxPx, dyPx) < 4) return;
    d.moved = true;
    setIsPanning(true);
    const rect = svgRef.current?.getBoundingClientRect();
    const scale = rect && rect.width > 0 ? vbW / rect.width : 1;
    setPan({
      x: Math.min(maxPanX, Math.max(-maxPanX, d.originX + dxPx * scale)),
      y: Math.min(maxPanY, Math.max(-maxPanY, d.originY + dyPx * scale)),
    });
  };

  const handlePointerUp = (e) => {
    if (dragRef.current && dragRef.current.pointerId === e.pointerId) {
      dragRef.current = null;
      setIsPanning(false);
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches.length === 2 && onZoomChange) {
      const [t1, t2] = e.touches;
      pinchRef.current = {
        dist: Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY),
        startZoom: safeZoom,
      };
    }
  };

  const handleTouchMove = (e) => {
    if (e.touches.length === 2 && pinchRef.current && onZoomChange) {
      const [t1, t2] = e.touches;
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      if (pinchRef.current.dist > 10) {
        const ratio = dist / pinchRef.current.dist;
        onZoomChange(pinchRef.current.startZoom * ratio);
      }
    }
  };

  const handleTouchEnd = () => {
    pinchRef.current = null;
  };

  return (
    <svg
      ref={svgRef}
      viewBox={`${vbX.toFixed(2)} ${vbY.toFixed(2)} ${vbW.toFixed(2)} ${vbH.toFixed(2)}`}
      role="group"
      aria-label="Interaktívny graf"
      data-zoom={safeZoom.toFixed(2)}
      className={`graph-svg select-none${safeZoom > 1 ? (isPanning ? " panning" : " pannable") : ""}`}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      <defs>
        <marker
          id="arrow"
          viewBox="0 0 10 10"
          refX="9"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="currentColor" />
        </marker>
      </defs>

      {/* Edges first */}
      {edgePaths.map(({ edge, d }) => {
        const isRelaxEdge =
          (moduleId === "dijkstra10" && edge.id === relaxingEdgeId) ||
          (moduleId === "flow12" && currentState.pathEdges?.includes(edge.id));
        const isTreeEdge =
          ((cv10 || cv11 || moduleId === "matching12") &&
            currentState.used?.includes(edge.id)) ||
          (moduleId === "flow12" &&
            !currentState.pathEdges?.includes(edge.id) &&
            (currentState.flows?.[edge.id] || 0) === edge.weight);
        const used =
          !cv10 &&
          !cv11 &&
          !cv12 &&
          ((algo && mode === "steps") || isCv9(moduleId)) &&
          currentState.used.includes(edge.id);
        const cls = [
          "edge",
          used && "used",
          isTreeEdge && "tree-edge",
          isRelaxEdge && "relax-edge",
        ]
          .filter(Boolean)
          .join(" ");
        return (
          <g key={edge.id} className={cls}>
            <path className="edge-hit" d={d} />
            <path
              className="edge-line"
              d={d}
              markerEnd={graph.directed ? "url(#arrow)" : undefined}
            />
          </g>
        );
      })}

      {/* Edge weights immediately after edges (preserves DOM order invariant) */}
      {graph.weighted &&
        graph.edges.map((e) => {
          const p = weightPositions.get(e.id);
          if (!p) return null;
          const hasCustomLabel = typeof e.label === "string";
          return (
            <g
              key={`w-${e.id}`}
              className="edge-weight"
              data-weight-edge={e.id}
              pointerEvents="none"
            >
              {hasCustomLabel ? (
                <rect
                  x={p.x - 22}
                  y={p.y - 12}
                  width="44"
                  height="24"
                  rx="8"
                  className="weight-bg"
                />
              ) : (
                <circle cx={p.x} cy={p.y} r="16" className="weight-bg" />
              )}
              <text x={p.x} y={p.y + 4.5} className="weight">
                {hasCustomLabel ? e.label : e.weight}
              </text>
            </g>
          );
        })}

      {/* Interactive vertices on top */}
      {graph.vertices.map((v) => {
        const p = pos[v];
        const matchedVerts =
          moduleId === "matching12"
            ? graph.edges
                .filter((e) => currentState.used?.includes(e.id))
                .flatMap((e) => [e.a, e.b])
            : [];
        const isClosed =
          (moduleId === "dijkstra10" && currentState.closed?.includes(v)) ||
          (moduleId === "cpm10" &&
            currentState.ct?.[v] !== undefined &&
            v !== "E" &&
            v !== "S") ||
          (moduleId === "prim11" && currentState.tree?.includes(v)) ||
          ((moduleId === "dfs11" || moduleId === "bfs11") &&
            currentState.visited?.includes(v)) ||
          (moduleId === "matching12" && matchedVerts.includes(v));
        const isRelaxing = v === relaxingTarget;
        const active =
          (["degree", "counts", "digraph10"].includes(moduleId) &&
            v === focusVertex) ||
          (algo && mode === "steps" && currentState.at === v) ||
          (moduleId === "dijkstra10" && currentState.current === v) ||
          (moduleId === "dtsp10" &&
            currentState.path?.[currentState.path.length - 1] === v) ||
          (moduleId === "cpm10" &&
            currentState.phase === "path" &&
            currentState.path?.[currentState.path.length - 1] === v) ||
          (moduleId === "dfs11" &&
            currentState.stack?.[currentState.stack.length - 1] === v) ||
          (moduleId === "bfs11" && currentState.queue?.[0] === v) ||
          (moduleId === "flow12" &&
            currentState.path?.[currentState.path.length - 1] === v);
        const cls = [
          "vertex",
          active && "current",
          isClosed && !active && "closed",
          isRelaxing && "relaxing",
        ]
          .filter(Boolean)
          .join(" ");
        const badge = graph.vertexBadges?.[v];
        const ctVal =
          moduleId === "cpm10" && currentState.ct?.[v] !== undefined
            ? `[${currentState.ct[v]}]`
            : null;
        return (
          <g
            key={v}
            className={cls}
            data-vertex={v}
            tabIndex={0}
            role="button"
            aria-label={`Vrchol ${v}`}
            onClick={() => onVertexClick(v)}
            onKeyDown={(ev) => {
              if (ev.key === "Enter" || ev.key === " ") {
                ev.preventDefault();
                onVertexClick(v);
              }
            }}
          >
            <circle cx={p.x} cy={p.y} r="24" />
            <text x={p.x} y={p.y + 6}>
              {v}
            </text>
            {badge && (
              <text x={p.x} y={p.y + 39} className="vertex-sub">
                {badge}
                {ctVal ? ` ${ctVal}` : ""}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
