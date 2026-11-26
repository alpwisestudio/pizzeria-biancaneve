"use client";

import { useEffect, useState } from "react";
import { openingSlots } from "./content";

function fmt(min: number) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}:${String(m).padStart(2, "0")}` : `${h}`;
}

// Ora di Roma in minuti, qualunque sia il fuso del telefono
function nowInRome() {
  const parts = new Intl.DateTimeFormat("it-IT", { timeZone: "Europe/Rome", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value ?? 0);
  return get("hour") * 60 + get("minute");
}

export function statusText(now: number) {
  const open = openingSlots.find((s) => now >= s.from && now < s.to);
  if (open) return { open: true, text: `Aperto ora, fino alle ${fmt(open.to)}` };
  const next = openingSlots.find((s) => now < s.from);
  if (next) return { open: false, text: `Chiuso, apre alle ${fmt(next.from)}` };
  return { open: false, text: `Chiuso, apre domani alle ${fmt(openingSlots[0].from)}` };
}

export function OpenStatus({ className = "" }: { className?: string }) {
  const [s, setS] = useState<{ open: boolean; text: string } | null>(null);
  useEffect(() => {
    const tick = () => setS(statusText(nowInRome()));
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <i aria-hidden className={`pallino size-2 rounded-full ${s ? (s.open ? "bg-[#7EE0A5]" : "bg-[#F08A7E]") : "bg-muto-chiaro"}`} />
      {s ? s.text : "11–15 e 17:30–23"}
    </span>
  );
}
