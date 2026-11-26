"use client";

import { useMemo, useState } from "react";
import { otherSections, pizzas } from "./content";

const tabs = [{ id: "pizze", label: "Pizze" }, ...otherSections.map((s) => ({ id: s.id, label: s.label }))];

// Ricerca senza accenti e maiuscole: "nduja" trova "'nduja", "58" trova la 58
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ']/g, "");

export function Menu() {
  const [tab, setTab] = useState("pizze");
  const [maxi, setMaxi] = useState(false);
  const [q, setQ] = useState("");
  const [all, setAll] = useState(false);

  const list = useMemo(() => {
    const k = norm(q.trim());
    if (!k) return pizzas;
    return pizzas.filter((p) => norm(`${p.n ?? ""} ${p.name} ${p.ing}`).includes(k));
  }, [q]);

  const section = otherSections.find((s) => s.id === tab);

  return (
    <div className="mt-7">
      <div className="sticky top-0 z-10 -mx-5 bg-carta px-5 pb-3 pt-3 md:static md:mx-0 md:px-0">
        <div role="group" aria-label="Sezioni del menù" className="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
          {tabs.map((t) => (
            <button
              key={t.id}
              aria-pressed={tab === t.id}
              onClick={() => setTab(t.id)}
              className={`shrink-0 rounded-full px-4 py-2 text-[15px] font-extrabold transition-colors ${tab === t.id ? "bg-notte text-white" : "bg-white text-notte hover:bg-[#f6f3ea]"}`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === "pizze" && (
          <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto] gap-2">
            <label className="flex h-11 items-center gap-2 rounded-full bg-white px-4 text-muto focus-within:outline-3 focus-within:outline-cobalto">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
              <span className="sr-only">Cerca una pizza</span>
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Cerca, es. 58 o zola"
                className="w-full min-w-0 bg-transparent text-[16px] text-notte outline-none placeholder:text-muto"
                inputMode="search"
              />
            </label>
            <div role="group" aria-label="Formato" className="flex h-11 rounded-full bg-white p-1 text-[15px] font-extrabold">
              <button aria-pressed={!maxi} onClick={() => setMaxi(false)} className={`rounded-full px-3 ${!maxi ? "bg-notte text-white" : ""}`}>Normale</button>
              <button aria-pressed={maxi} onClick={() => setMaxi(true)} className={`rounded-full px-3 ${maxi ? "bg-notte text-white" : ""}`}>Maxi x4</button>
            </div>
          </div>
        )}
      </div>

      {tab === "pizze" ? (
        <>
          <p className="mt-3 text-sm text-muto" aria-live="polite">
            {q ? `${list.length} ${list.length === 1 ? "pizza" : "pizze"} con "${q}"` : `${pizzas.length} pizze, prezzi del formato ${maxi ? "Maxi x4" : "Normale"}`}
          </p>
          <ul className="mt-2 border-t-2 border-notte md:columns-2 md:gap-14">
            {(q || all ? list : list.slice(0, 12)).map((p, i) => {
              const price = maxi ? p.maxi : p.normal;
              return (
                <li key={`${p.n}-${p.name}-${maxi}-${q}`} style={{ "--i": i } as React.CSSProperties} className="riga-in grid break-inside-avoid grid-cols-[44px_minmax(0,1fr)_auto] gap-2.5 border-b border-[#C8C2B2] py-3">
                  <span className="font-extrabold text-cobalto">{p.n ?? "–"}</span>
                  <span>
                    <b className="font-extrabold">{p.name}</b>
                    {p.nuova && <span className="ml-2 rounded-full bg-limone px-2 py-0.5 text-xs font-extrabold">novità</span>}
                    <span className="block text-sm text-muto">{p.ing}</span>
                  </span>
                  <span className="font-extrabold">{price ?? "–"}</span>
                </li>
              );
            })}
          </ul>
          {!q && !all && (
            <button onClick={() => setAll(true)} className="btn btn-notte mt-5">
              Mostra tutte le {pizzas.length} pizze
            </button>
          )}
          {list.length === 0 && <p className="mt-4 font-bold">Nessuna pizza con &quot;{q}&quot;. Prova con un altro ingrediente, o chiedilo al telefono.</p>}
        </>
      ) : (
        section && (
          <>
            {section.note && <p className="mt-3 text-sm text-muto">{section.note}</p>}
            <ul className="mt-2 border-t-2 border-notte md:columns-2 md:gap-14">
              {section.items.map((it, i) => (
                <li key={`${tab}-${it.name}`} style={{ "--i": i } as React.CSSProperties} className="riga-in grid break-inside-avoid grid-cols-[minmax(0,1fr)_auto] gap-2.5 border-b border-[#C8C2B2] py-3">
                  <span>
                    <b className="font-extrabold">{it.name}</b>
                    {it.detail && <span className="block text-sm text-muto">{it.detail}</span>}
                  </span>
                  <span className="font-extrabold">{it.price}</span>
                </li>
              ))}
            </ul>
          </>
        )
      )}
    </div>
  );
}
