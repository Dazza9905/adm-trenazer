import * as React from "react";
import { ArrowLeft, Download, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function SettingsView({
  personalization,
  trainingMode,
  theme,
  level,
  attempts,
  progress,
  onUpdateSetting,
  onImportData,
}) {
  const fileInputRef = React.useRef(null);
  const [dataStatus, setDataStatus] = React.useState("");
  const [statusError, setStatusError] = React.useState(false);

  const fields = [
    {
      title: "Personalizácia cvičení",
      description:
        "Zapnutá: ďalšie príklady častejšie vyberajú témy, v ktorých robíš chyby, používaš nápovedu alebo ich nedokončíš. Vychádza z posledných 100 skúšaných príkladov pri zvolenej obťažnosti. Ostatné témy sa tiež opakujú. Vypnutá: pokračuješ v ručne vybratej téme.",
      key: "personalization",
      options: [
        ["off", "Vypnutá"],
        ["on", "Zapnutá"],
      ],
      value: personalization ? "on" : "off",
    },
    {
      title: "Režim tréningu",
      description:
        "Učenie zobrazí vysvetlenia po odpovedi. Testovanie ich vypne; ručne vyžiadaná nápoveda zostáva dostupná.",
      key: "trainingMode",
      options: [
        ["learning", "Učenie"],
        ["testing", "Testovanie"],
      ],
      value: trainingMode,
    },
    {
      title: "Vzhľad",
      description:
        "Tmavá téma je predvolená. Prepnutie prebehne okamžite bez farebného prechodu a uloží sa v tomto prehliadači.",
      key: "theme",
      options: [
        ["dark", "Tmavý"],
        ["light", "Svetlý"],
      ],
      value: theme,
    },
    {
      title: "Obťažnosť",
      description:
        "Platí pre nové príklady. Nápovedu môžeš použiť na každej obťažnosti.",
      key: "level",
      options: [
        ["easy", "Easy"],
        ["medium", "Med"],
        ["hard", "Hard"],
        ["fiit", "FIIT ☠"],
      ],
      value: level,
    },
  ];

  const handleExport = () => {
    const blob = new Blob(
      [JSON.stringify({ version: 1, attempts, progress }, null, 2)],
      { type: "application/json" },
    );
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `adm-trening-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setStatusError(false);
    setDataStatus("Záloha je pripravená na stiahnutie.");
  };

  const handleFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 2_000_000) {
        throw new Error("Súbor je príliš veľký (maximum 2 MB).");
      }
      const parsed = JSON.parse(await file.text());
      const importedCount = onImportData(parsed);
      setStatusError(false);
      setDataStatus(
        `Importované: ${importedCount} príkladov. História a pokrok boli nahradené.`,
      );
    } catch (error) {
      setStatusError(true);
      setDataStatus(
        `Import sa nepodaril. ${
          error instanceof SyntaxError
            ? "Súbor nie je platný JSON."
            : error.message
        }`,
      );
    }
    event.target.value = "";
  };

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <header className="topbar sticky top-0">
        <Button asChild variant="outline" size="sm">
          <a href="#" className="settings-back no-underline">
            <ArrowLeft /> Späť na tréning
          </a>
        </Button>
        <span className="brand text-sm font-bold tracking-tight">ADM</span>
      </header>

      <main className="settings-page mx-auto max-w-2xl px-4 py-6 flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h1 className="m-0 text-2xl font-bold tracking-tight">Nastavenia</h1>
          <p className="m-0 text-sm text-muted-foreground">
            Prispôsob si tréning. Zmeny sa ukladajú automaticky v prehliadači.
          </p>
        </div>

        {fields.map((field) => (
          <Card key={field.key} className="settings-card">
            <CardHeader className="pb-3">
              <CardTitle>{field.title}</CardTitle>
              <CardDescription>{field.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="settings-options flex flex-wrap gap-2">
                {field.options.map(([value, label]) => {
                  const active = field.value === value;
                  return (
                    <Button
                      key={value}
                      variant={active ? "default" : "outline"}
                      size="sm"
                      data-setting={field.key}
                      data-value={value}
                      aria-pressed={active}
                      onClick={() => onUpdateSetting(field.key, value)}
                    >
                      {label}
                    </Button>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        ))}

        <Card className="settings-card">
          <CardHeader>
            <CardTitle>Spôsob skúšania</CardTitle>
            <CardDescription>
              V algoritmoch zadávaš iba vrcholy. Na každej obťažnosti máš na
              výber všetky vrcholy; nesprávny krok sa vysvetlí až po zadaní.
              Nápoveda sa zobrazí iba po stlačení tlačidla.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card className="settings-card">
          <CardHeader className="pb-3">
            <CardTitle>Tréningové dáta</CardTitle>
            <CardDescription>
              História a pokrok zostávajú v tomto prehliadači. Export uloží
              zálohu JSON. Import nahradí históriu aj počty vyriešených
              príkladov údajmi zo súboru; vzhľad a obťažnosť zostanú zachované.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col gap-3">
            <div className="settings-options flex flex-wrap gap-2">
              <Button id="export-data" variant="outline" size="sm" onClick={handleExport}>
                <Download /> Exportovať dáta
              </Button>
              <Button
                id="import-data"
                variant="outline"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload /> Importovať dáta
              </Button>
              <input
                ref={fileInputRef}
                id="import-file"
                type="file"
                accept="application/json,.json"
                hidden
                onChange={handleFileChange}
              />
            </div>
            <p
              id="data-status"
              role="status"
              className={cn(
                "m-0 text-xs font-medium min-h-4",
                statusError
                  ? "text-[var(--status-err-fg)]"
                  : "text-muted-foreground",
              )}
            >
              {dataStatus}
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
