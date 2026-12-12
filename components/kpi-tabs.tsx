"use client";

import { useState } from "react";

import type { Kpi } from "@/config/content";

export function Kpis({ kpis }: { kpis: Kpi[] }) {
  return (
    <div className="kpis">
      {kpis.map((k) => (
        <div key={k.t} className={`kpi${k.fill ? " f" : ""}`}>
          <b>{k.n}</b>
          <span>{k.t}</span>
        </div>
      ))}
    </div>
  );
}

export function KpiTabs({ tabs }: { tabs: { key: string; label: string; kpis: Kpi[] }[] }) {
  const [on, setOn] = useState(tabs[0].key);
  const current = tabs.find((t) => t.key === on) ?? tabs[0];
  return (
    <>
      <div className="tabhint">
        click to switch the view <i>↓</i>
      </div>
      <div className="tabs" role="tablist">
        {tabs.map((t) => (
          <button key={t.key} role="tab" aria-selected={t.key === on} className={t.key === on ? "on" : undefined} onClick={() => setOn(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <Kpis kpis={current.kpis} />
    </>
  );
}
