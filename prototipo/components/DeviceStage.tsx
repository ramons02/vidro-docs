"use client";
import Link from "next/link";
import { useState } from "react";
import AppShell from "./AppShell";

const modes = [
  ["mobile", "📱 Celular"],
  ["tablet", "📟 Tablet"],
  ["full", "🖥️ Tela cheia"],
] as const;

export default function DeviceStage({ embed = false }: { embed?: boolean }) {
  const [mode, setMode] = useState<(typeof modes)[number][0]>("mobile");
  return (
    <>
      {!embed && (
      <div className="stage-bar">
        <Link href="/" style={{ fontSize: 13, fontWeight: 600, color: "var(--brand)", marginRight: 10 }}>← Site</Link>
        <span>Visualizar em:</span>
        {modes.map(([k, label]) => (
          <button key={k} className={mode === k ? "on" : ""} onClick={() => setMode(k)}>
            {label}
          </button>
        ))}
      </div>
      )}
      <div className={`stage ${embed ? "embed" : ""}`}>
        <div className={`device ${embed ? "embed" : mode}`}>
          <AppShell />
        </div>
      </div>
    </>
  );
}
