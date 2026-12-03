import * as React from "react";
import {
  BarChart3,
  BookOpen,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  Waypoints,
} from "lucide-react";
import { Button } from "@/components/ui/button";

export function Topbar({ onToggleMenu, sidebarCollapsed = false, menuOpen = false }) {
  return (
    <header className="topbar">
      <div className="flex items-center gap-2.5 min-w-0">
        <Button
          id="menu"
          variant="outline"
          size="icon"
          className="menu-toggle shrink-0"
          aria-label={sidebarCollapsed ? "Zobraziť menu" : "Skryť menu"}
          aria-expanded={!sidebarCollapsed || menuOpen}
          title={sidebarCollapsed ? "Zobraziť menu" : "Skryť menu"}
          onClick={onToggleMenu}
        >
          <Menu className="menu-icon-mobile" />
          {sidebarCollapsed ? (
            <PanelLeftOpen className="menu-icon-desktop" />
          ) : (
            <PanelLeftClose className="menu-icon-desktop" />
          )}
        </Button>
        <a
          className="brand flex items-center gap-2.5 no-underline text-foreground min-w-0"
          href="#"
        >
          <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-secondary text-[var(--focus-blue)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
            <Waypoints className="size-4" strokeWidth={2} />
          </span>
          <span className="flex items-baseline gap-2 truncate">
            <span className="text-sm font-bold tracking-tight">ADM</span>
            <span className="hidden sm:inline text-xs font-normal text-muted-foreground">
              Grafy do hlavy
            </span>
          </span>
        </a>
      </div>

      <div className="header-end tooltip-group flex items-center gap-2">
        <span className="saved hidden md:inline-flex items-center gap-1.5 rounded-full border border-border bg-muted px-2.5 py-0.5 text-[11px] text-muted-foreground">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 rounded-full bg-[var(--status-ok)]"
          />
          Lokálne uložené
        </span>
        <Button asChild variant="outline" size="icon">
          <a
            className="settings-link theory-link"
            href="#teoria"
            aria-label="Teória a pojmy"
            data-tooltip="Teória a pojmy"
          >
            <BookOpen />
          </a>
        </Button>
        <Button asChild variant="outline" size="icon">
          <a
            className="settings-link stats-link"
            href="#statistiky"
            aria-label="Štatistiky"
            data-tooltip="Štatistiky"
          >
            <BarChart3 />
          </a>
        </Button>
        <Button asChild variant="outline" size="icon">
          <a
            className="settings-link"
            href="#nastavenia"
            aria-label="Nastavenia"
            data-tooltip="Nastavenia"
          >
            <Settings />
          </a>
        </Button>
      </div>
    </header>
  );
}
