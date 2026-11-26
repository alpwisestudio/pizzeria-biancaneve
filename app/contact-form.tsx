"use client";

import { useState } from "react";
import { shop } from "./content";

const field = "h-12 w-full rounded-2xl border-2 border-[#C8C2B2] bg-white px-4 text-[16px] text-notte outline-none transition-colors placeholder:text-muto focus:border-cobalto";

// Anteprima: il modulo non invia niente. Al posto dell'invio spiega cosa succede e rimanda al telefono.
export function ContactForm() {
  const [sent, setSent] = useState(false);

  if (sent) {
    return (
      <div role="status" className="rounded-[22px] bg-white p-6 md:p-8">
        <p className="display text-[30px] text-cobalto md:text-[40px]">Grazie!</p>
        <p className="mt-2 max-w-[42ch] text-lg">
          Questa è un&apos;anteprima del sito: il modulo non invia ancora i messaggi. Per ordinare o chiedere qualcosa adesso chiama lo{" "}
          <a className="font-extrabold underline underline-offset-2" href={shop.phoneHref}>{shop.phone}</a>.
        </p>
        <button onClick={() => setSent(false)} className="btn btn-notte mt-5">Scrivi un altro messaggio</button>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setSent(true);
      }}
      className="grid gap-3.5 rounded-[22px] bg-white/60 p-5 lg:grid-cols-2 md:p-7"
    >
      <label className="grid gap-1.5">
        <span className="text-sm font-extrabold">Nome</span>
        <input required name="nome" autoComplete="name" placeholder="Come ti chiami" className={field} />
      </label>
      <label className="grid gap-1.5">
        <span className="text-sm font-extrabold">Telefono</span>
        <input required name="telefono" type="tel" autoComplete="tel" inputMode="tel" placeholder="Per richiamarti" className={field} />
      </label>
      <label className="grid gap-1.5 lg:col-span-2">
        <span className="text-sm font-extrabold">Di cosa si tratta</span>
        <select name="motivo" defaultValue="ordine" className={`${field} appearance-none`}>
          <option value="ordine">Un ordine per tante persone</option>
          <option value="allergie">Allergie o intolleranze</option>
          <option value="menu">Una domanda sul menù</option>
          <option value="altro">Altro</option>
        </select>
      </label>
      <label className="grid gap-1.5 lg:col-span-2">
        <span className="text-sm font-extrabold">Messaggio</span>
        <textarea required name="messaggio" rows={4} placeholder="Es. sabato sera, 6 Maxi per una festa" className={`${field} h-auto py-3`} />
      </label>
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 lg:col-span-2">
        <button type="submit" className="btn btn-rosso">Invia il messaggio</button>
        <span className="text-sm text-muto">Ti richiamiamo noi negli orari di apertura.</span>
      </div>
    </form>
  );
}
