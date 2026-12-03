import * as React from "react";
import { cn } from "@/lib/utils";

export function WeightMatrix({ graph, editable = false, notes, onNoteChange }) {
  return (
    <div className={cn("weight-matrix", editable && "editable")}>
      <table aria-label="Matica váh">
        <thead>
          <tr>
            <th />
            {graph.vertices.map((v) => (
              <th key={v}>{v}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {graph.vertices.map((a, row) => (
            <tr key={a}>
              <th>{a}</th>
              {graph.vertices.map((b, column) => {
                if (a === b) return <td key={b}>—</td>;
                const edgeWeight = graph.edges.find((e) =>
                  graph.directed
                    ? e.a === a && e.b === b
                    : (e.a === a && e.b === b) || (e.b === a && e.a === b),
                )?.weight;
                const key = [a, b].sort().join("-");
                return (
                  <td
                    key={b}
                    className={
                      editable && column > row ? "matrix-upper" : undefined
                    }
                  >
                    {editable && edgeWeight == null ? (
                      <input
                        className="matrix-note"
                        data-matrix-note={key}
                        aria-label={`Poznámka k ceste ${a}–${b}`}
                        maxLength={80}
                        autoComplete="off"
                        value={notes[key] || ""}
                        onChange={(e) => onNoteChange(key, e.target.value)}
                      />
                    ) : (
                      (edgeWeight ?? "∞")
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
