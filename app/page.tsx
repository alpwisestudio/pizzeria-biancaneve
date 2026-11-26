import Image from "next/image";
import { facts, featured, gifts, hoursLabel, lunch, reviews, shop } from "./content";
import { CallBar } from "./call-bar";
import { ContactForm } from "./contact-form";
import { Menu } from "./menu";
import { OpenStatus } from "./open-status";

export default function Home() {
  const [first, ...others] = reviews;
  const d = (s: number) => ({ "--d": `${s}s` }) as React.CSSProperties;
  const ticker = ["Impasto leggero", "Forno a legna", "Tutti i giorni 11–15 e 17:30–23", "Ogni 2 pizze una lattina", "Normale o Maxi x4"];
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 py-4 md:px-12 md:py-6">
        <OpenStatus className="rounded-full bg-notte/80 px-3.5 py-1.5 text-sm font-bold backdrop-blur" />
        <a className="btn btn-rosso !py-2.5" href={shop.phoneHref}>Chiama</a>
      </header>

      <main id="top">
        {/* La vetrina di sera, col nome sopra come una seconda insegna */}
        <section className="relative overflow-hidden">
          <Image
            src="/img/vetrina.webp"
            alt="La vetrina di Pizzeria Biancaneve di sera, con l'insegna accesa e il pizzaiolo al banco"
            width={1600}
            height={900}
            priority
            sizes="100vw"
            className="vetrina-foto h-[560px] w-full object-cover object-[52%_50%] md:h-[760px]"
          />
          <div aria-hidden className="absolute inset-0 bg-[linear-gradient(180deg,rgb(21_32_58/.25)_0%,rgb(21_32_58/0)_30%,rgb(21_32_58/.65)_72%,var(--notte)_100%)]" />
          <div className="wrap absolute inset-x-0 bottom-6 z-10 md:bottom-10">
            <h1>
              <span className="display nome">Biancaneve</span>
              <span className="display sale mt-2.5 block text-[min(4.8vw,64px)]">pizza d&apos;asporto, via Piave 1</span>
            </h1>
          </div>
        </section>

        <section className="wrap grid gap-8 pb-10 pt-5 md:grid-cols-2 md:gap-16 md:pb-18 md:pt-8">
          <div>
            <p className="sale max-w-[34ch] text-lg text-[#D3DAEA]" style={d(1.1)}>
              Impasto leggero e forno a legna. Chiami, dici il numero della pizza e la passi a prendere calda. Oppure arriva a casa con{" "}
              <a className="underline underline-offset-2" href={shop.deliverooHref}>Deliveroo</a> o{" "}
              <a className="underline underline-offset-2" href={shop.justEatHref}>Just Eat</a>.
            </p>
            <div className="sale mt-5 flex flex-wrap gap-2.5" style={d(1.25)}>
              <a className="btn btn-rosso" href={shop.phoneHref}>Chiama lo {shop.phone}</a>
              <a className="btn btn-carta" href="#menu">Il menù</a>
            </div>
          </div>
          <dl data-reveal className="grid grid-cols-2 gap-px overflow-hidden rounded-[18px] bg-white/15">
            {facts.map((f) => (
              <div key={f.small} className="bg-notte-2 p-4">
                <dt className="sr-only">{f.small}</dt>
                <dd>
                  <span className="display block text-2xl text-limone md:text-[30px]">{f.big}</span>
                  <span className="text-sm text-muto-chiaro">{f.small}</span>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div aria-hidden className="relative z-10 -mb-6 overflow-x-clip py-3 md:-mb-8">
          <div className="-mx-12 -rotate-2 overflow-hidden whitespace-nowrap bg-rosso py-3.5">
            <div className="scorre inline-flex">
              {[0, 1].map((k) => (
                <span key={k} className="display inline-flex shrink-0 text-[26px] md:text-[38px]">
                  {ticker.map((t) => (
                    <span key={t} className="px-5 after:ml-10 after:text-limone after:content-['✺']">{t}</span>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>

        <section id="menu" className="on-carta scroll-mt-4 rounded-t-[32px] bg-carta pb-12 pt-12 text-notte md:rounded-t-[48px] md:pb-20 md:pt-20">
          <div className="wrap">
            <h2 data-reveal className="display pt-4 text-[44px] text-rosso md:text-[96px]">Le più ordinate</h2>
            <p className="mt-2.5 max-w-[40ch] text-muto">Al telefono basta il numero. I prezzi sono del formato Normale.</p>
            <div className="mt-7 grid gap-6 md:grid-cols-2 md:gap-x-16 md:gap-y-10">
              {featured.map((p, i) => (
                <article key={p.name} className="grid grid-cols-[44%_1fr] items-center gap-4">
                  <div data-reveal="pizza" style={d(i % 2 ? 0.15 : 0)}>
                    <Image src={p.img} alt="" width={560} height={560} sizes="(min-width: 900px) 260px, 44vw" className="gira aspect-square w-full rounded-full object-cover" />
                  </div>
                  <div data-reveal style={d(0.25 + (i % 2) * 0.15)}>
                    <span className="display text-[22px] text-cobalto">{p.n}</span>
                    <h3 className="display mt-0.5 text-[26px] leading-[.95] md:text-[34px]">{p.name}</h3>
                    <p className="mt-1.5 text-[15px] text-muto">{p.ing}</p>
                    <span className="mt-2.5 inline-block rounded-full bg-rosso px-3 py-1 font-extrabold text-white">{p.price}</span>
                  </div>
                </article>
              ))}
            </div>

            <h2 data-reveal className="display mt-16 text-[44px] md:mt-24 md:text-[96px]">Tutto il menù</h2>
            <p className="mt-2.5 max-w-[46ch] text-muto">Cerca per numero o ingrediente e scegli il formato. Prezzi da Deliveroo, in negozio possono cambiare.</p>
            <Menu />
          </div>
        </section>

        <section className="overflow-hidden bg-rosso py-9">
          <div className="wrap grid items-center gap-3 md:grid-cols-[auto_1fr] md:gap-10">
            <p data-reveal="botto" className="display contorno text-[62px] md:text-[120px]">{lunch.price}</p>
            <div data-reveal style={d(0.2)}>
              <p className="text-lg font-bold md:max-w-[26ch] md:text-2xl">{lunch.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {gifts.map((g) => (
                  <li key={g} className="rounded-full border-[1.5px] border-white/60 px-3.5 py-1.5 text-[15px] font-bold">{g}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="wrap grid items-start gap-7 py-12 md:grid-cols-[1fr_1.3fr] md:gap-16 md:py-20">
          <div data-reveal>
            <h2 className="display text-[44px] text-limone md:text-[68px]">Detto da chi c&apos;è stato</h2>
            <div className="mt-4 flex gap-7">
              <p><span className="display block text-[46px]">{shop.ratingGoogle}</span><span className="text-sm text-muto-chiaro">su Google, {shop.reviewsGoogle} recensioni</span></p>
              <p><span className="display block text-[46px]">{shop.ratingTripadvisor}</span><span className="text-sm text-muto-chiaro">su Tripadvisor</span></p>
            </div>
          </div>
          <div className="grid gap-3.5">
            <blockquote data-reveal className="rounded-[20px] bg-cobalto p-5">
              <p className="text-[22px] font-bold leading-snug">«{first.text}»</p>
              <footer className="mt-2 text-sm text-muto-chiaro">{first.author}, su {first.source}</footer>
            </blockquote>
            {others.map((r, i) => (
              <blockquote key={r.author} data-reveal style={d(0.12 * (i + 1))} className="rounded-[20px] bg-notte-2 p-5">
                <p className="text-lg font-medium">«{r.text}»</p>
                <footer className="mt-2 text-sm text-muto-chiaro">{r.author}, su {r.source}</footer>
              </blockquote>
            ))}
          </div>
        </section>

        <section id="dove" className="bg-notte-2 py-12 md:py-20">
          <div className="wrap grid items-start gap-6 md:grid-cols-[1fr_1.3fr] md:gap-16">
            <div data-reveal>
              <h2 className="display text-[44px] md:text-[96px]">Via Piave 1</h2>
              <dl className="mt-5 grid gap-3.5">
                <div><dt className="text-sm text-muto-chiaro">Dove</dt><dd className="text-xl font-extrabold"><a href={shop.mapsHref} className="underline-offset-2 hover:underline">{shop.address}, {shop.city}</a></dd></div>
                <div><dt className="text-sm text-muto-chiaro">Quando</dt><dd className="text-xl font-extrabold">{hoursLabel}</dd></div>
                <div><dt className="text-sm text-muto-chiaro">Telefono</dt><dd className="text-xl font-extrabold"><a className="underline underline-offset-2" href={shop.phoneHref}>{shop.phone}</a> o <a className="underline underline-offset-2" href={shop.mobileHref}>{shop.mobile}</a></dd></div>
              </dl>
              <a className="btn btn-carta mt-6" href={shop.mapsHref}>Apri in Google Maps</a>
            </div>
            <iframe
              title="Mappa di via Piave 1, Gallarate"
              src={shop.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              data-reveal
              style={d(0.15)}
              className="aspect-[4/3] w-full rounded-[20px] border-0 bg-notte-3"
            />
          </div>
        </section>

        <section id="scrivici" className="on-carta bg-carta py-12 text-notte md:py-20">
          <div className="wrap grid items-start gap-7 md:grid-cols-[1fr_1.3fr] md:gap-16">
            <div data-reveal>
              <h2 className="display text-[44px] text-rosso md:text-[96px]">Scrivici</h2>
              <p className="mt-3 max-w-[36ch] text-lg text-muto">Un ordine per tanti, un&apos;allergia da segnalare o una domanda sul menù. Lasciaci il numero e ti richiamiamo.</p>
              <p className="mt-5 text-lg">Hai fretta? <a className="font-extrabold underline underline-offset-2" href={shop.phoneHref}>Chiama lo {shop.phone}</a></p>
            </div>
            <div data-reveal style={d(0.15)}>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="relative overflow-hidden bg-notte pb-28 pt-14 md:pb-8 md:pt-20">
        <div className="wrap">
          {/* Il nome come sull'insegna, con le due cose da sapere sotto */}
          <div className="grid items-end gap-6 md:grid-cols-[minmax(0,1fr)_auto]">
            <div className="min-w-0">
              <p aria-hidden className="display nome !text-[min(12.4vw,140px)]">Biancaneve</p>
              <p className="mt-4 max-w-[38ch] text-lg text-[#D3DAEA]">Pizza d&apos;asporto con impasto leggero e forno a legna, in via Piave 1 a Gallarate. Aperti tutti i giorni, a pranzo e la sera.</p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <a className="btn btn-rosso" href={shop.phoneHref}>Chiama lo {shop.phone}</a>
              <a className="btn btn-carta" href="#menu">Il menù</a>
            </div>
          </div>

          <div className="mt-12 grid gap-px overflow-hidden rounded-[22px] bg-white/12 sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-notte-2 p-5">
              <h2 className="display text-[22px] text-limone">Ordina</h2>
              <ul className="mt-3 grid gap-2 font-bold">
                <li><a className="underline-offset-2 hover:underline" href={shop.phoneHref}>{shop.phone}</a> <span className="font-normal text-muto-chiaro">fisso</span></li>
                <li><a className="underline-offset-2 hover:underline" href={shop.mobileHref}>{shop.mobile}</a> <span className="font-normal text-muto-chiaro">cellulare</span></li>
                <li><a className="underline-offset-2 hover:underline" href={shop.deliverooHref}>Deliveroo</a></li>
                <li><a className="underline-offset-2 hover:underline" href={shop.justEatHref}>Just Eat</a></li>
              </ul>
            </div>
            <div className="bg-notte-2 p-5">
              <h2 className="display text-[22px] text-limone">Quando</h2>
              <dl className="mt-3 grid gap-2">
                <div><dt className="text-sm text-muto-chiaro">Pranzo</dt><dd className="font-bold">11:00–15:00</dd></div>
                <div><dt className="text-sm text-muto-chiaro">Sera</dt><dd className="font-bold">17:30–23:00</dd></div>
              </dl>
              <OpenStatus className="mt-3 text-sm font-bold" />
            </div>
            <div className="bg-notte-2 p-5">
              <h2 className="display text-[22px] text-limone">Dove</h2>
              <p className="mt-3 font-bold">{shop.address}<br />{shop.city}</p>
              <p className="mt-1 text-sm text-muto-chiaro">Angolo corso Colombo</p>
              <a className="mt-3 inline-block font-bold underline underline-offset-2" href={shop.mapsHref}>Apri in Google Maps</a>
            </div>
            <div className="bg-notte-2 p-5">
              <h2 className="display text-[22px] text-limone">Offerte</h2>
              <ul className="mt-3 grid gap-2 text-[15px]">
                <li><b>{lunch.price}</b> pizza e bibita a pranzo</li>
                {gifts.map((g) => <li key={g}>{g}</li>)}
              </ul>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/12 pt-5 text-sm text-muto-chiaro">
            <span>{shop.name}, {shop.address}, Gallarate</span>
            <span><span className="rounded-full bg-limone px-2 py-px font-extrabold text-notte">Anteprima</span> sito realizzato da Alpwise Studio</span>
            <a className="font-bold text-white underline-offset-2 hover:underline" href="#top">Torna su ↑</a>
          </div>
        </div>
      </footer>

      {/* Su telefono il numero resta sempre a portata di pollice */}
      <CallBar />
    </>
  );
}
