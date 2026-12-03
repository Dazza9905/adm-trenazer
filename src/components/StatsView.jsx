import * as React from "react";
import { ArrowLeft, Settings } from "lucide-react";
import { presentations } from "../content.js";
import { summarize } from "../stats.js";
import { LEVEL_TITLES } from "@/lib/trainer-logic.js";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const ALL_MODULES = presentations.flatMap((p) => p.modules);

export function StatsView({ attempts, statsLimit, onLimitChange }) {
  const [limitDraft, setLimitDraft] = React.useState(String(statsLimit));
  const [limitShake, setLimitShake] = React.useState(false);

  React.useEffect(() => {
    setLimitDraft(String(statsLimit));
  }, [statsLimit]);

  const recent = attempts.slice(-statsLimit);
  const summary = summarize(recent);
  const percent = (n, total) => (total ? Math.round((100 * n) / total) : 0);

  const commitLimit = (raw) => {
    const value = Number(raw);
    if (!Number.isInteger(value) || value < 1 || value > 2000) {
      setLimitDraft(String(statsLimit));
      setLimitShake(true);
      setTimeout(() => setLimitShake(false), 360);
      return;
    }
    onLimitChange(value);
  };

  const maxErrors = Math.max(
    1,
    ...Object.keys(LEVEL_TITLES).map(
      (l) => summarize(recent.filter((a) => a.level === l)).errors,
    ),
  );

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="topbar sticky top-0">
        <Button asChild variant="outline" size="sm">
          <a href="#" className="settings-back no-underline">
            <ArrowLeft /> Späť na tréning
          </a>
        </Button>
        <Button asChild variant="outline" size="sm">
          <a href="#nastavenia" className="settings-back no-underline">
            <Settings /> Nastavenia
          </a>
        </Button>
      </header>

      <main className="settings-page stats-page mx-auto max-w-3xl px-4 py-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="m-0 text-2xl font-bold tracking-tight">Čo už vieš</h1>
          <p className="m-0 text-sm text-muted-foreground">
            Prehľad posledných skúšaných príkladov. Samostatne znamená vyriešené
            bez chyby a bez nápovedy.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-[10px] border border-border bg-card px-4 py-3">
          <label className="stats-filter inline-flex items-center gap-2 text-xs font-medium text-foreground">
            <span>Posledných</span>
            <Input
              id="stats-limit"
              type="number"
              min={1}
              max={2000}
              step={1}
              value={limitDraft}
              className={cn(
                "w-20 h-8 text-center tabular-nums",
                limitShake && "shake-error",
              )}
              onChange={(e) => setLimitDraft(e.target.value)}
              onBlur={(e) => commitLimit(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") commitLimit(e.currentTarget.value);
              }}
            />
            <span>príkladov</span>
          </label>
          <p className="m-0 font-mono text-xs tabular-nums text-muted-foreground">
            Zobrazených {summary.total} z {attempts.length} uložených príkladov.
          </p>
        </div>

        {!summary.total ? (
          <Card className="settings-card">
            <CardHeader>
              <CardTitle>Začni tréningom</CardTitle>
              <CardDescription>
                Po prvej odpovedi, kroku alebo nápovede sa tu objaví tvoj
                prehľad. Staršie počty vyriešených úloh neobsahujú údaje o
                chybách.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild variant="default" size="sm">
                <a href="#" className="settings-back no-underline">
                  Prejsť na tréning →
                </a>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="stats-totals grid grid-cols-3 gap-3">
              <Card className="settings-card p-4 flex flex-col gap-0.5">
                <b className="font-mono text-2xl font-bold tabular-nums tracking-tight text-foreground">
                  {percent(summary.independent, summary.total)} %
                </b>
                <span className="text-xs text-muted-foreground">samostatne</span>
              </Card>
              <Card className="settings-card p-4 flex flex-col gap-0.5">
                <b className="font-mono text-2xl font-bold tabular-nums tracking-tight text-foreground">
                  {summary.solved} / {summary.total}
                </b>
                <span className="text-xs text-muted-foreground">vyriešených</span>
              </Card>
              <Card className="settings-card p-4 flex flex-col gap-0.5">
                <b className="font-mono text-2xl font-bold tabular-nums tracking-tight text-foreground">
                  {summary.errors}
                </b>
                <span className="text-xs text-muted-foreground">chýb</span>
              </Card>
            </div>

            <Card className="settings-card">
              <CardHeader className="pb-3">
                <CardTitle>Čo ti ide a čo precvičiť</CardTitle>
                <CardDescription>
                  Úspešnosť v každej obťažnosti má vlastnú vrstvu v jednom
                  pruhu. Ťažšia obťažnosť prekrýva ľahšiu. Malý počet príkladov
                  ešte nemusí vystihovať tvoje vedomosti.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {ALL_MODULES.map((m, idx) => {
                  const values = summarize(
                    recent.filter((a) => a.moduleId === m.id),
                  );
                  const rate = percent(values.independent, values.total);
                  const layers = Object.entries(LEVEL_TITLES).map(
                    ([id, title]) => {
                      const group = summarize(
                        recent.filter(
                          (a) => a.moduleId === m.id && a.level === id,
                        ),
                      );
                      return {
                        id,
                        title,
                        total: group.total,
                        rate: percent(group.independent, group.total),
                      };
                    },
                  );
                  const description = layers
                    .map(
                      (l) =>
                        `${l.title}: ${l.total ? `${l.rate} % z ${l.total} príkladov` : "bez údajov"}`,
                    )
                    .join("; ");

                  return (
                    <div
                      key={m.id}
                      className="stats-row stagger-item flex flex-col gap-1"
                      style={{ "--stagger-index": Math.min(idx, 10) }}
                    >
                      <div className="stats-row-heading flex items-baseline justify-between gap-2 text-xs">
                        <b className="font-semibold text-foreground">{m.title}</b>
                        <span className="font-mono tabular-nums text-muted-foreground">
                          {values.total ? `${rate} % spolu` : "Zatiaľ bez údajov"}
                        </span>
                      </div>
                      <div
                        className="stats-bar stats-bar-layered"
                        role="img"
                        aria-label={`${m.title}. ${description}`}
                      >
                        {layers.map((l, i) => (
                          <span
                            key={l.id}
                            className={`stats-level-${l.id}`}
                            data-stat-level={l.id}
                            ref={(el) => {
                              if (el) {
                                el.setAttribute(
                                  "style",
                                  `width:${l.rate}%;z-index:${i + 1}`,
                                );
                              }
                            }}
                          />
                        ))}
                      </div>
                      <div className="stats-level-list">
                        {layers.map((l) => (
                          <span
                            key={l.id}
                            className={`stats-level-label stats-level-${l.id}`}
                            title={`${l.title}: ${l.total} príkladov`}
                          >
                            {l.title} {l.total ? `${l.rate} %` : "—"}
                          </span>
                        ))}
                      </div>
                      <small className="font-mono text-[11px] tabular-nums text-[var(--tertiary-foreground)]">
                        {values.total} príkladov · {values.errors} chýb ·{" "}
                        {values.hints} nápovied
                      </small>
                    </div>
                  );
                })}
              </CardContent>
            </Card>

            <Card className="settings-card">
              <CardHeader className="pb-3">
                <CardTitle>Chyby podľa obťažnosti</CardTitle>
                <CardDescription>
                  Každá nesprávna odpoveď alebo neplatný krok je jedna chyba.
                  Jeden príklad môže mať viac chýb.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3">
                {Object.entries(LEVEL_TITLES).map(([id, title]) => {
                  const values = summarize(
                    recent.filter((a) => a.level === id),
                  );
                  return (
                    <div key={id} className="stats-row flex flex-col gap-1">
                      <div className="stats-row-heading flex items-baseline justify-between gap-2 text-xs">
                        <b className="font-semibold text-foreground">{title}</b>
                        <span className="font-mono tabular-nums text-muted-foreground">
                          {values.errors} chýb / {values.total} príkladov
                        </span>
                      </div>
                      <div
                        className="stats-bar errors"
                        role="img"
                        aria-label={`${title}: ${values.errors} chýb v ${values.total} príkladoch`}
                      >
                        <span
                          style={{
                            width: `${(100 * values.errors) / maxErrors}%`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </>
        )}

        <p className="m-0 text-xs text-muted-foreground">
          Počítajú sa aj rozpracované a opustené príklady, pri ktorých si už
          odpovedal alebo použil nápovedu. Ukladá sa posledných 2 000 príkladov
          iba v tomto prehliadači.
        </p>
      </main>
    </div>
  );
}
