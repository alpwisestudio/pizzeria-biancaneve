# Pizzeria Biancaneve · sito vetrina (anteprima)

Una pagina statica dal template approvato "D · Di sera" (`../03-design/template/d-sera.html`). Tutti i testi, gli orari e il menù stanno in `app/content.ts`.

Online su https://pizzeria-biancaneve.vercel.app (Vercel, team alpwise). Ogni push su `main` del repo alpwisestudio/pizzeria-biancaneve rifà il deploy.

```bash
npm install
npm run dev -- --port 3118
```

- Anteprima protetta: `robots: noindex, nofollow`, etichetta "Anteprima" nel footer, nessun dominio del cliente.
- Menù completo da Deliveroo (73 pizze, sfilatini, focacce, calzoni) più fritti e bevande dal volantino. Ricerca per numero o ingrediente, formato Normale o Maxi x4.
- Animazioni: apertura (foto che si avvicina, sottotitolo che sale), comparsa allo scroll (`app/reveal.tsx`, `data-reveal`), striscia che scorre, pizze in evidenza che entrano ribaltandosi e poi girano piano (senza effetto al passaggio del mouse), righe del menù a cascata, barra Chiama che sale dopo la vetrina. Tutte in `globals.css` dentro `prefers-reduced-motion: no-preference`: con "riduci movimento" sono spente.
- Next.js 16.4.6: la 16.4.4 aveva advisory di sicurezza e la build si fermava.
- Lo stato "Aperto ora / Chiuso" si calcola sull'ora di Roma dalle fasce in `openingSlots`.
- Foto: solo quelle vere dalla scheda Google. Le pizze sono ritagliate a cerchio (`public/img/tonde/`). In produzione servono le originali, col permesso del titolare.

## Da chiedere al titolare prima di pubblicare
- Prezzi in negozio rispetto a Deliveroo.
- La 32 manca, la 33 non ha il prezzo Normale, la 30 ha gli stessi ingredienti della 28, la 38 su Deliveroo si chiama "Mc Donald's" (qui "Wurstel e patatine").
- Prezzo della pizza alla Nutella.
- Link diretto a Just Eat (ora punta alla home di Just Eat).
- Quale fisso è giusto: 0331 485 913 (insegna) o 0331 148 5913 (Google).

## Modulo contatti
Sezione "Scrivici" (`app/contact-form.tsx`): è finto, non invia niente. Premendo invia mostra un messaggio che dice che è un'anteprima e rimanda al telefono. Per farlo funzionare serve decidere col titolare dove arrivano i messaggi (email, WhatsApp).
