// Tutti i testi e i dati del sito. Fonti in ../01-ricerca (scheda.md, menu.md, fonti.md).
// Per aggiornare orari, prezzi o recensioni si tocca solo questo file.

export const shop = {
  name: "Pizzeria Biancaneve",
  address: "Via Piave 1",
  city: "21013 Gallarate (VA)",
  // Numero scritto sull'insegna e sul volantino. Da confermare col titolare (scheda.md, punti aperti).
  phone: "0331 485 913",
  phoneHref: "tel:+390331485913",
  mobile: "393 002 3137",
  mobileHref: "tel:+393930023137",
  deliverooHref: "https://deliveroo.it/it/menu/milano/gallarate/pizzeria-biancaneve-gallarate-via-piave",
  // Pagina Just Eat non letta (bloccata agli accessi automatici): link da sostituire con quello diretto.
  justEatHref: "https://www.justeat.it/",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=" +
    encodeURIComponent("Pizzeria Biancaneve, Via Piave 1, Gallarate"),
  mapsEmbed:
    "https://maps.google.com/maps?q=" +
    encodeURIComponent("Via Piave 1, 21013 Gallarate") +
    "&z=17&output=embed",
  ratingGoogle: "4,5",
  reviewsGoogle: 49,
  ratingTripadvisor: "4,8",
};

// Orari dal volantino e da Facebook: tutti i giorni 11–15 e 17:30–23.
// Le fasce sono in minuti dalla mezzanotte, ora di Roma.
export const openingSlots = [
  { from: 11 * 60, to: 15 * 60 },
  { from: 17 * 60 + 30, to: 23 * 60 },
];
export const hoursLabel = "Tutti i giorni, 11–15 e 17:30–23";

export const facts = [
  { big: "70+", small: "pizze, tutte con il numero" },
  { big: "x4", small: "il formato Maxi" },
  { big: "11–15", small: "a pranzo, tutti i giorni" },
  { big: "17:30–23", small: "la sera, tutti i giorni" },
];

// Le più citate nelle recensioni (Chetti K su Tripadvisor: salsiccia e friarielli e Nutella)
// e le pizze di cui c'è una foto vera.
export const featured = [
  { n: "58", name: "Salsiccia e friarielli", ing: "mozzarella, salsiccia, friarielli", price: "11,50 €", img: "/img/tonde/salsiccia-friarielli.webp" },
  { n: "18", name: "Del pizzaiolo", ing: "pomodoro, mozzarella, salame piccante", price: "9,00 €", img: "/img/tonde/diavola-piatto.webp" },
  { n: "69", name: "Zola e noci", ing: "mozzarella, zola, noci", price: "7,00 €", img: "/img/tonde/zola-noci.webp" },
  // La pizza alla Nutella non è sul menù di Deliveroo: prezzo da chiedere.
  { n: "Dolce", name: "Alla Nutella", ing: "per chiudere la serata", price: "chiedi al banco", img: "/img/tonde/nutella.webp" },
];

export const lunch = {
  price: "6,50 €",
  text: "A pranzo qualsiasi pizza con la bibita, tutti i giorni dalle 11 alle 15.",
};
export const gifts = [
  "Ogni 2 pizze una lattina in omaggio",
  "Ogni 35 € una bibita o una birra in omaggio",
];

export const reviews = [
  { text: "Pizze ottime, impasto digeribilissimo, finalmente ci voleva una pizzeria d'asporto a Gallarate con questo impasto.", author: "Laura Pinna", source: "Google" },
  { text: "Il pizzaiolo è un personaggio.. simpatico e molto preparato.", author: "marco poli", source: "Google" },
  { text: "Impasto soffice e pizza croccante, pomodoro fresco e pizza piena di fiordilatte.", author: "Chetti K", source: "Tripadvisor" },
  { text: "L'offerta a pranzo qualsiasi pizza più bibita a 6.50 è molto conveniente.", author: "Nadia Diana", source: "Google" },
];

export type Pizza = { n: string | null; name: string; ing: string; normal: string | null; maxi: string; nuova?: true };

// Menù da Deliveroo (26/11/2026), prezzi da confermare in negozio.
// Correzioni rispetto a Deliveroo: "Valtelina" → Valtellina; la 38 "Mc Donald's" (marchio) → Wurstel e patatine;
// la 32 non c'è; la 33 non ha il prezzo Normale. Da chiedere al titolare.
export const pizzas: Pizza[] = [
  { n: "01", name: "Alba", ing: "pomodoro, mozzarella, rucola, grana", normal: "11,50", maxi: "24,50" },
  { n: "02", name: "Anastasia", ing: "pomodoro, mozzarella, 'nduja, zola, salame piccante, cipolla", normal: "12,50", maxi: "25,00" },
  { n: "03", name: "Arcobaleno", ing: "pomodoro, mozzarella, rucola, grana, crudo, pomodorini", normal: "12,00", maxi: "26,00" },
  { n: "04", name: "Aristocratica", ing: "mozzarella, crudo, zola, noci", normal: "12,00", maxi: "26,50" },
  { n: "05", name: "Ardente", ing: "pomodoro, mozzarella, tonno, gamberetti", normal: "12,00", maxi: "25,00" },
  { n: "06", name: "Bismark", ing: "pomodoro, mozzarella, cotto, uovo", normal: "11,00", maxi: "24,00" },
  { n: "07", name: "Bomba", ing: "pomodoro, mozzarella, salame piccante, peperoni", normal: "11,50", maxi: "23,50" },
  { n: "08", name: "Braccio di ferro", ing: "pomodorini freschi, mozzarella, ricotta, spinaci", normal: "11,00", maxi: "22,50" },
  { n: "09", name: "Buona", ing: "pomodoro, mozzarella, tonno, peperoni, salame piccante", normal: "11,50", maxi: "23,50" },
  { n: "10", name: "Calabrese", ing: "pomodoro, mozzarella, 'nduja, zola, olive", normal: "9,50", maxi: "23,50" },
  { n: "11", name: "Campagnola", ing: "pomodoro, mozzarella, salsiccia, salame piccante, cotto", normal: "9,50", maxi: "25,50" },
  { n: "12", name: "Capricciosa", ing: "pomodoro, mozzarella, cotto, funghi, olive, carciofi, acciughe, capperi, origano", normal: "10,00", maxi: "26,50" },
  { n: "13", name: "Bella Napoli", ing: "pomodoro, bufala, porcini, crudo", normal: "10,00", maxi: "26,50" },
  { n: "14", name: "Valtellina", ing: "pomodoro, mozzarella, rucola, bresaola, grana", normal: "11,00", maxi: "22,50" },
  { n: "15", name: "Claudia", ing: "pomodoro, mozzarella, pomodorini, zucchine, scamorza", normal: "11,00", maxi: "26,00" },
  { n: "16", name: "Coccinella", ing: "pomodoro, bufala, zucchine, salame piccante, origano", normal: "11,50", maxi: "26,50" },
  { n: "17", name: "Cras", ing: "pomodoro, mozzarella, gamberetti, rucola", normal: "10,00", maxi: "24,50" },
  { n: "18", name: "Del pizzaiolo", ing: "pomodoro, mozzarella, salame piccante", normal: "9,00", maxi: "26,50" },
  { n: "19", name: "Dinamite", ing: "pomodoro, mozzarella, salame piccante, zola", normal: "9,00", maxi: "22,50" },
  { n: "20", name: "Doc", ing: "pomodoro, bufala, pomodorini", normal: "10,00", maxi: "24,50" },
  { n: "21", name: "Drago", ing: "pomodoro, mozzarella, peperoni, salame piccante, zola", normal: "10,50", maxi: "25,50" },
  { n: "22", name: "Dream", ing: "mozzarella, salame piccante, pancetta, uovo, pomodorini freschi", normal: "10,50", maxi: "26,50" },
  { n: "23", name: "Estate", ing: "pomodoro, mozzarella, pomodorini freschi", normal: "9,00", maxi: "23,50" },
  { n: "24", name: "Fantasia", ing: "pomodoro, mozzarella, prosciutto, peperoni, zola", normal: "9,50", maxi: "25,50" },
  { n: "25", name: "Fiume", ing: "pomodoro, mozzarella, scamorza, pancetta", normal: "9,00", maxi: "23,50" },
  { n: "26", name: "Fontana", ing: "pomodoro, mozzarella, funghi, peperoni, salame piccante", normal: "10,50", maxi: "26,50" },
  { n: "27", name: "Frutti di mare", ing: "pomodoro, mozzarella, frutti di mare", normal: "14,00", maxi: "30,00" },
  { n: "28", name: "Giulia", ing: "pomodoro, mozzarella, salsiccia, patatine", normal: "9,00", maxi: "25,50" },
  { n: "29", name: "Golosa", ing: "pomodoro, mozzarella, wurstel, salsiccia, uovo", normal: "10,50", maxi: "25,50" },
  { n: "30", name: "Giulio", ing: "pomodoro, mozzarella, salsiccia, patatine", normal: "11,00", maxi: "25,50" },
  { n: "31", name: "Il pescatore", ing: "pomodoro, mozzarella, polpa di granchio, gamberetti, pomodorini, rucola", normal: "11,00", maxi: "28,50" },
  { n: "33", name: "Madonna", ing: "pomodoro, mozzarella, salsiccia, zola, porcini", normal: null, maxi: "26,50" },
  { n: "34", name: "Maggy", ing: "pomodoro, mozzarella, cipolle, zola", normal: "9,00", maxi: "23,50" },
  { n: "35", name: "Mare e monti", ing: "pomodoro, mozzarella, gamberetti, porcini", normal: "11,00", maxi: "25,50" },
  { n: "36", name: "Margherita", ing: "pomodoro, mozzarella, basilico", normal: "7,00", maxi: "18,00" },
  { n: "37", name: "Marinara", ing: "pomodoro, aglio, origano, basilico", normal: "6,00", maxi: "14,00" },
  { n: "38", name: "Wurstel e patatine", ing: "pomodoro, mozzarella, wurstel, patatine fritte", normal: "9,00", maxi: "25,50" },
  { n: "39", name: "Melissa", ing: "pomodoro, mozzarella, salsiccia, scamorza", normal: "10,00", maxi: "25,50" },
  { n: "40", name: "Maria", ing: "pomodoro, mozzarella, salame piccante, porcini", normal: "10,50", maxi: "25,50" },
  { n: "41", name: "Miami", ing: "pomodoro, mozzarella, prosciutto, salame piccante", normal: "10,00", maxi: "23,50" },
  { n: "42", name: "Miss pizza", ing: "pomodoro, mozzarella, porcini, speck", normal: "10,50", maxi: "25,50" },
  { n: "43", name: "Napoli", ing: "pomodoro, mozzarella, origano, acciughe", normal: "6,00", maxi: "18,50" },
  { n: "44", name: "Novarese", ing: "pomodoro, mozzarella, prosciutto, zola", normal: "7,00", maxi: "19,50" },
  { n: "45", name: "Ortolana", ing: "pomodoro, mozzarella, zucchine, melanzane, peperoni", normal: "7,00", maxi: "20,50" },
  { n: "46", name: "Palma", ing: "pomodoro, mozzarella, trevisana, scamorza, speck", normal: "11,00", maxi: "26,00" },
  { n: "47", name: "Parma", ing: "pomodoro, mozzarella, crudo, grana", normal: "10,50", maxi: "23,50" },
  { n: "48", name: "Parmigiana", ing: "pomodoro, mozzarella, melanzane, grana", normal: "10,50", maxi: "23,50" },
  { n: "49", name: "Pastore", ing: "pomodoro, mozzarella, rucola, salsiccia", normal: "10,00", maxi: "24,00" },
  { n: "50", name: "Pizza bianca", ing: "mozzarella, zola, pere", normal: "9,00", maxi: "22,50" },
  { n: "51", name: "Primavera", ing: "pomodoro, bufala, rucola, pomodorini", normal: "10,50", maxi: "25,50" },
  { n: "52", name: "Pugliese", ing: "pomodoro, mozzarella, cipolla", normal: "9,00", maxi: "21,50" },
  { n: "53", name: "Real", ing: "pomodoro, mozzarella, salsiccia, cipolla", normal: "9,00", maxi: "23,50" },
  { n: "54", name: "Regina", ing: "pomodoro, mozzarella, panna, speck", normal: "9,00", maxi: "22,50" },
  { n: "55", name: "Risorgimento", ing: "pomodoro, mozzarella, wurstel, salame piccante, speck", normal: "12,00", maxi: "27,50" },
  { n: "56", name: "Romana", ing: "pomodoro, mozzarella, olive, acciughe, capperi, origano", normal: "9,00", maxi: "22,50" },
  { n: "57", name: "Salmonata", ing: "pomodoro, mozzarella, salmone", normal: "12,00", maxi: "25,50" },
  { n: "58", name: "Salsiccia e friarielli", ing: "mozzarella, salsiccia, friarielli", normal: "11,50", maxi: "27,50" },
  { n: null, name: "Christian", ing: "mozzarella, lardo, noci e mele", normal: "13,50", maxi: "28,50", nuova: true },
  { n: "59", name: "Siciliana", ing: "pomodoro, olive, capperi, acciughe, origano", normal: "9,00", maxi: "25,50" },
  { n: "60", name: "Simona", ing: "pomodoro, mozzarella, zucchine, gamberetti", normal: "11,00", maxi: "24,50" },
  { n: "61", name: "Smeraldo", ing: "pomodoro, bufala, crudo, pomodorini, basilico", normal: "11,00", maxi: "25,50" },
  { n: "62", name: "Super 4 formaggi", ing: "pomodoro, mozzarella, zola, scamorza, brie, porcini, rucola", normal: "12,00", maxi: "27,50" },
  { n: "63", name: "Terrazza", ing: "pomodoro, mozzarella, brie, crudo", normal: "11,50", maxi: "25,50" },
  { n: "64", name: "Tigre nera", ing: "pomodoro, mozzarella, olive nere", normal: "10,00", maxi: "22,50" },
  { n: "65", name: "Tirolese", ing: "mozzarella, zola, speck", normal: "12,00", maxi: "23,50" },
  { n: "66", name: "Tonno e cipolla", ing: "pomodoro, mozzarella, tonno, cipolla", normal: "10,50", maxi: "23,50" },
  { n: "67", name: "Valdostana", ing: "pomodoro, mozzarella, prosciutto, scamorza", normal: "10,00", maxi: "23,50" },
  { n: "68", name: "Vita mia", ing: "pomodoro, mozzarella, scamorza, speck", normal: "9,00", maxi: "22,50" },
  { n: "69", name: "Zola e noci", ing: "mozzarella, zola, noci", normal: "7,00", maxi: "19,50" },
  { n: "70", name: "3 fratelli", ing: "pomodoro, mozzarella, radicchio, salsiccia, grana", normal: "7,50", maxi: "20,50" },
  { n: "71", name: "4 formaggi", ing: "pomodoro, mozzarella, zola, scamorza, brie", normal: "9,00", maxi: "21,50" },
  { n: "72", name: "4 stagioni", ing: "pomodoro, mozzarella, prosciutto, funghi, olive, carciofi", normal: "10,00", maxi: "21,50" },
  { n: "73", name: "Kira", ing: "pomodoro, mozzarella, bresaola, rucola, stracciatella", normal: "12,00", maxi: "28,50" },
];

export type Item = { name: string; detail?: string; price: string };

export const otherSections: { id: string; label: string; note?: string; items: Item[] }[] = [
  {
    id: "sfilatini",
    label: "Sfilatini",
    note: "Tutti a 12,00 €",
    items: [
      { name: "Napoli", detail: "pomodorini, mozzarella, crudo, grana", price: "12,00" },
      { name: "Casa della pizza", detail: "mozzarella, pomodoro, cotto, ricotta, basilico, grana", price: "12,00" },
      { name: "Del contadino", detail: "mozzarella, spinaci, pancetta, grana, scamorza", price: "12,00" },
      { name: "Campagnolo", detail: "mozzarella, zola, porcini, speck", price: "12,00" },
      { name: "Tricolore", detail: "rucola, pomodorini, bufala, cotto", price: "12,00" },
      { name: "Vegetariana", detail: "verdure alla griglia miste", price: "12,00" },
      { name: "4 formaggi", price: "12,00" },
    ],
  },
  {
    id: "focacce",
    label: "Focacce",
    items: [
      { name: "Liscia", price: "7,00" },
      { name: "Casa della pizza", detail: "crudo, rucola, bufala", price: "11,50" },
      { name: "Del sud", detail: "bufala, 'nduja, rucola, zola", price: "11,50" },
      { name: "Italiana", detail: "bresaola, rucola, grana", price: "11,50" },
      { name: "Tricolore", price: "11,00" },
      { name: "Deliziosa", detail: "bresaola, rucola, stracciatella", price: "13,00" },
      { name: "Salmone", detail: "salmone affumicato, rucola, grana", price: "14,00" },
    ],
  },
  {
    id: "calzoni",
    label: "Calzoni",
    items: [
      { name: "Normale", detail: "pomodoro, mozzarella, cotto", price: "10,00" },
      { name: "Farcito", detail: "pomodoro, mozzarella, cotto, funghi, carciofi", price: "11,00" },
      { name: "Smeraldo", detail: "cotto, salame piccante", price: "11,00" },
      { name: "4 formaggi", price: "12,00" },
      { name: "Vegetariano", price: "12,00" },
      { name: "Braccio di ferro", detail: "spinaci, ricotta", price: "12,00" },
    ],
  },
  {
    id: "fritti",
    label: "Fritti e taglieri",
    items: [
      { name: "Patatine", price: "3,50" },
      { name: "Crocchette di patate", detail: "8 pezzi", price: "4,00" },
      { name: "Mozzarelline", detail: "8 pezzi", price: "4,00" },
      { name: "Olive ascolane", detail: "8 pezzi", price: "4,00" },
      { name: "Anelli di cipolla", detail: "8 pezzi", price: "4,00" },
      { name: "Nuggets", detail: "8 pezzi", price: "4,00" },
      { name: "Arancini", detail: "2 pezzi", price: "5,00" },
      { name: "Alette di pollo", detail: "6 pezzi", price: "6,00" },
      { name: "Affettato misto", price: "10,00" },
      { name: "Tagliere di formaggi", price: "10,00" },
    ],
  },
  {
    id: "bevande",
    label: "Da bere",
    items: [
      { name: "Acqua", detail: "0,5 l", price: "1,50" },
      { name: "Lattina", price: "2,50" },
      { name: "Bibita in bottiglia", price: "4,00" },
      { name: "Beck's", price: "3,00" },
      { name: "Ceres, Tennent's, Corona", detail: "33 cl", price: "4,00" },
      { name: "Birra", detail: "66 cl", price: "4,00" },
      { name: "Vino bianco, rosso o prosecco", detail: "bottiglia", price: "10,00" },
    ],
  },
];
