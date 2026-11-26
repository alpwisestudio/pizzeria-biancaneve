"use client";

import { useEffect, useState } from "react";
import { shop } from "./content";

// Su telefono la barra sale da sotto quando hai passato la vetrina.
// Senza JS resta sempre visibile.
export function CallBar() {
  const [up, setUp] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const onScroll = () => setUp(window.scrollY > window.innerHeight * 0.55);
    onScroll();
    // la transizione parte solo dopo il primo disegno, così la barra non "scende" al caricamento
    const raf = requestAnimationFrame(() => setReady(true));
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);
  return (
    <div className={`barra fixed inset-x-2.5 bottom-[calc(10px+env(safe-area-inset-bottom))] z-30 flex items-center justify-between rounded-full bg-carta py-2 pl-5 pr-2 text-notte shadow-[0_10px_30px_rgb(0_0_0/.4)] md:hidden ${up ? "su" : ""} ${ready ? "pronto" : ""}`}>
      <div>
        <strong className="block font-extrabold">{shop.phone}</strong>
        <small className="text-[13px] text-muto">Dì il numero della pizza</small>
      </div>
      <a className="btn btn-rosso squilla" href={shop.phoneHref}>Chiama</a>
    </div>
  );
}
