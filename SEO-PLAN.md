# SEO-PLAN.md — mirdita.ch

Piano SEO basato su Google Search Console (set–dic 2026), analisi del codice e ricerca sulla concorrenza nell'Oberwallis (dic 2026).

## 1. Obiettivo

Posizione 1–3 su Google per le ricerche **locali dell'Oberwallis** (raggio ~30 km da Naters), con priorità sui clienti **B2B**: uffici, studi medici, amministrazioni immobiliari, aziende.

Fuori obiettivo: query nazionali generiche, Basso Vallese francofono, servizi che non offriamo (chemische Reinigung, Wäscherei, Teppich-, Polster-, Matratzenreinigung).

## 2. Decisioni prese (definitive, non chiedere conferma)

| Tema | Decisione |
|---|---|
| Indirizzo | **Belalpstrasse 2, 3904 Naters**. FO-Strasse 4 è obsoleto. Telefono principale ovunque: +41 76 202 79 84. Fonte unica: `src/config/site.ts`. |
| Prezzi | **Mai.** Nessuna cifra, tariffa oraria, forchetta, "ab CHF", Richtpreis: né in pagine, FAQ, meta, structured data, né altrove. Solo "Kostenlose Offerte" / "Fixpreis nach kostenloser Besichtigung". Se trovi prezzi esistenti, toglili. |
| Referenze | **Permesso ottenuto** da Volken-Group e Bosch Scintilla AG: si possono nominare e usare come casi studio. Solo fatti reali (vedi Task 6). |
| Claim | Ammessi: Abnahmegarantie, versichert, 5,0 ★ bei Google, aus Naters, festes Team, kostenlose Offerte, Besichtigung vor Ort. Vietati: "über X Jahre", "über X Aufträge", "Familienbetrieb", "24/7", "Nr. 1", qualsiasi numero non verificato. |
| Pagine FR Basso Vallese | `/fr/nettoyage-sion`, `/fr/nettoyage-martigny`, `/fr/nettoyage-monthey`, `/fr/nettoyage-sierre` → 301 verso `/fr`. Route eliminate, tolte da sitemap, `src/config/pages.ts`, menu e link interni. |
| Pagine FR restanti | `/fr` e pagine servizio FR restano, riposizionate su "Haut-Valais : Brigue-Glis, Viège, Naters" invece di "tout le Valais". |
| Villaggi senza domanda | `/reinigung-lalden`, `/reinigung-baltschieder` → `/reinigung-visp`; `/reinigung-ried-brig` → `/reinigung-brig-glis`; `/reinigung-steg` → `/reinigung-gampel` (301). **Eccezione:** se in GSC (90 giorni) una di queste ha più di ~20 impressioni o almeno un clic, non fonderla e segnalamelo. |
| Pagine città che restano | Naters, Brig-Glis, Visp, Leuk, Raron, Gampel, Stalden, Mörel, Fiesch, Zermatt, Saas-Fee. Per Zermatt, Saas-Fee, Fiesch il focus è Ferienwohnungen, Chalets, Endreinigung. |
| Redirect lingua | Rimuovere il redirect 307 automatico verso `/fr` in `src/middleware.ts`. Al suo posto: banner discreto "Version française disponible" + cookie. |

## 3. Rollout sicuro — non peggiorare (regola più importante)

Il sito oggi porta già richieste. Ogni modifica deve essere misurabile e reversibile.

1. **Baseline prima di tutto:** prima del Task 1 crea `seo/baseline-2026-12.md` con, per ogni pagina, title/H1/meta attuali e (se Fatbardh te li fornisce o hai accesso) posizione, clic e impressioni GSC degli ultimi 28 giorni + numero di richieste dal form (GA4 `generate_lead`). Serve per confrontare e per tornare indietro.
2. **A ondate, non tutto insieme:** una PR = un'ondata. Dopo ogni merge, **2 settimane di pausa** prima di toccare di nuovo le stesse pagine. Ordine per rischio:
   - **Ondata A (rischio ~zero, solo guadagno):** Task 1 (/kontakt, redirect URL legacy), Task 4 (structured data), Task 8 (performance, alt, script). Non cambiano testi che oggi rankano.
   - **Ondata B (rischio basso):** Task 5 e 6 — pagine servizio e /referenzen. Oggi sono in pos. 12–27: c'è poco da perdere e molto da guadagnare.
   - **Ondata C (rischio medio):** Task 2 e 3 su home e pagine città che già rankano bene (Naters, Brig-Glis, Visp). Cambiare title/H1 qui può far oscillare per qualche settimana.
   - **Ondata D:** redirect delle pagine FR del Basso Vallese e dei villaggi (Task 1 parte "sezione 2"), solo dopo aver verificato i dati GSC come da eccezione.
3. **Pagine che già funzionano: tocco minimo.** Per `/`, `/reinigung-naters`, `/reinigung-brig-glis`, `/reinigung-visp`: cambia title/H1/meta e aggiungi sezioni, ma **non riscrivere né cancellare** i paragrafi esistenti che contengono le keyword attuali. Aggiungi, non sostituire.
4. **Mai rimuovere contenuto senza redirect.** Ogni URL che sparisce ha un 301 verso la pagina più vicina.
5. **Rollback facile:** ogni ondata in una PR separata con titolo chiaro (`seo(wave-A): ...`). Nella PR scrivi come tornare indietro (`git revert <commit>`) e cosa controllare in GSC dopo 14 giorni.
6. **Soglia d'allarme:** se dopo 3 settimane una pagina perde più di 3 posizioni sulla sua query principale o le richieste dal form calano in modo netto, si fa revert di quell'ondata e se ne parla prima di riprovare.

## 4. Regole SEO (sempre valide)

1. **Una keyword, una pagina — niente cannibalizzazione:**
   - Home `/` → brand + "Reinigungsfirma Oberwallis". Niente nomi di città nel title/H1 della home.
   - Pagine città → "Reinigung <Città>" / "Reinigungsfirma <Città>". "Oberwallis" non è la loro keyword principale.
   - Pagine servizio → "<Servizio> Oberwallis", con link alle pagine città.
2. **Niente doorway / contenuti in serie:** non creare nuove pagine città. Ogni pagina città deve avere contenuto davvero unico. Test: se scambi il nome di due città e il testo regge ancora, va riscritto.
3. **URL stabili:** non cambiare URL esistenti oltre ai redirect di questo piano. Redirect sempre 301 diretti, mai catene.
4. **Structured data onesti:** niente `AggregateRating`/`Review` nello schema LocalBusiness. Le FAQ vanno in HTML visibile; lo schema FAQPage è opzionale (non dà più rich result).
5. **Tono:** sobrio, concreto, professionale. Frasi corte. Niente superlativi vuoti.
6. **Accessibilità e qualità:** alt specifici su ogni immagine, un solo H1 per pagina, gerarchia H2/H3 corretta.

## 5. Task (eseguili nell'ordine delle ondate della sezione 3, non in ordine numerico)

### Task 1 — URL legacy, /kontakt e redirect (priorità massima)
- Nuova route `src/app/kontakt/page.tsx` — pagina reale (HTTP 200), **non** un redirect:
  - title "Kontakt & Offerte – Mirdita Reinigung, Naters", H1 "Kontakt & kostenlose Offerte";
  - riusa `ContactSection`; NAP completo da `site.ts`, link Google Maps, WhatsApp, telefono, area servita (Oberwallis);
  - aggiungila a `src/config/pages.ts` (con `updatedAt`) → entra in sitemap.
  - Motivo: il pulsante "Reserve with Google" del Google Business Profile e l'indice Google puntano a `/kontakt`, oggi 404.
- `next.config.ts` → redirect 301 per gli URL del vecchio sito ancora indicizzati:
  - `/ueberuns` → `/ueber-uns`
  - `/unterhaltungsreinigung` → `/unterhaltsreinigung`
  - `/spezialreinigung` → `/grundreinigung`
  - `/dienstleistungen` → `/#leistungen`
  - `/blog` e `/blog/:path*` → `/`
  - I redirect di pagine FR e villaggi (sezione 2) NON vanno qui: sono l'Ondata D, in una PR separata.
- Mantieni i redirect esistenti (`/teppichreinigung`, `/fr/nettoyage-tapis-valais`).
- Aggiorna tutti i link interni che puntano a pagine rimosse.
- Nella PR, scrivimi la checklist manuale: (a) Vercel → Domains: `www.mirdita.ch` deve fare redirect permanente a `mirdita.ch` mantenendo il path; (b) Search Console → Pagine → "Non trovata (404)": URL legacy eventualmente mancanti da aggiungere.

### Task 2 — Title, H1, meta e linking interno
| Pagina | Title | H1 |
|---|---|---|
| `/` | Reinigungsfirma Oberwallis aus Naters \| Mirdita Reinigung | Ihre Reinigungsfirma im Oberwallis. |
| `/reinigung-naters` | Reinigung Naters – Reinigungsfirma direkt vor Ort \| Mirdita | (invariato) |
| `/reinigung-brig-glis` | Reinigung Brig-Glis – Büro- & Umzugsreinigung \| Mirdita | Reinigungsfirma für Brig-Glis – 5 Minuten von Naters. |
| `/reinigung-visp` | Reinigung Visp – Büro-, Unterhalts- & Umzugsreinigung \| Mirdita | Reinigungsfirma für Visp und Umgebung. |
| `/bueroreinigung` | Büroreinigung Oberwallis – Brig, Visp, Naters \| Mirdita | Büroreinigung im Oberwallis – diskret und nach fixem Plan. |
| `/unterhaltsreinigung` | Unterhaltsreinigung Oberwallis – Büros & Treppenhäuser \| Mirdita | Unterhaltsreinigung im Oberwallis. |
| `/praxisreinigung` | Praxisreinigung Oberwallis – Arzt- & Zahnarztpraxen \| Mirdita | Praxisreinigung im Oberwallis – hygienisch, ausserhalb der Sprechstunde. |
| `/umzugsreinigung` | Umzugsreinigung mit Abnahmegarantie – Brig, Visp \| Mirdita | Umzugsreinigung mit Abnahmegarantie im Oberwallis. |
| `/hauswartung` | Hauswartung Oberwallis – für Verwaltungen & STWE \| Mirdita | Hauswartung im Oberwallis für Verwaltungen und Eigentümer. |
| `/fensterreinigung` | Fensterreinigung Oberwallis – Fenster, Storen, Glas \| Mirdita | Fensterreinigung im Oberwallis. |
| `/grundreinigung` | Grundreinigung Oberwallis – Wohnungen, Büros, Gewerbe \| Mirdita | Grundreinigung im Oberwallis. |
| `/baureinigung` | Baureinigung Oberwallis – Bauend- & Zwischenreinigung \| Mirdita | Baureinigung im Oberwallis. |

- Pagine città restanti (Leuk, Raron, …): stesso schema "Reinigung <Città> – … | Mirdita".
- Meta description: 140–160 caratteri, servizio + luogo + un vantaggio reale (Abnahmegarantie, 5,0 ★ bei Google, Besichtigung vor Ort) + "kostenlose Offerte". Aggiorna anche `openGraph`.
- Home (`src/components/home.tsx`): riga di link interni "Reinigung in Brig-Glis · Visp · Naters · Leuk · …" con anchor "Reinigung in <Città>".
- Pagine servizio: link alle 3 città principali con anchor "<Servizio> in Brig-Glis" ecc.

### Task 3 — Da "ganzes Wallis" a "Oberwallis"
- `src/components/einsatzgebiet-section.tsx`: "Von Brig bis Martigny — wir reinigen im ganzen Wallis" → "Im Oberwallis zu Hause – von Fiesch bis Leuk, von Zermatt bis Saas-Fee."
- `src/components/site-footer.tsx`: "im ganzen Kanton Wallis" → "im Oberwallis".
- `src/app/layout.tsx`: title/description di default su "Oberwallis".
- Pagine FR restanti: "Haut-Valais (Brigue-Glis, Viège, Naters)".
- Cerca nel repo ogni altra occorrenza di "ganzen Wallis", "Unterwallis", "Martigny", "Sion" nei testi DE e sistemala.

### Task 4 — Structured data
- `src/components/site-config.ts` (`LOCAL_BUSINESS_JSON_LD`, `PROVIDER_JSON_LD`):
  - `@id` unico `https://mirdita.ch/#business`, riusato su tutte le pagine;
  - `name` "Mirdita Reinigung", `legalName` "Mirdita Reinigung Berisha" ovunque;
  - `areaServed` solo le località della sezione 2 (togli Verbier, Crans-Montana, Martigny, Monthey, Sion, Sierre);
  - aggiungi `geo`, `hasMap` (`BUSINESS.mapsUrl`), `sameAs` (Google Maps, Facebook e le altre schede ufficiali che trovi nel repo; se mancano URL, lascia un TODO in PR e chiedimeli).
  - `openingHoursSpecification` solo se gli orari sono già nel repo; altrimenti chiedimeli nella PR.
- `src/components/city-schema.tsx`: `provider` = `{ "@id": "https://mirdita.ch/#business" }` invece di un LocalBusiness ridefinito. Stesso schema `Service` (con `areaServed` Oberwallis) sulle pagine servizio.
- Valida l'output JSON-LD (struttura corretta, nessun campo vuoto).

### Task 5 — Pagine servizio B2B (contenuto)
Per `/bueroreinigung`, `/unterhaltsreinigung`, `/praxisreinigung`, `/umzugsreinigung`, `/hauswartung` (poi Grund-, Bau-, Fensterreinigung):
- **Für wen** — tipi di clienti e dimensioni di locali.
- **Leistungen** — checklist dettagliata per zona (Arbeitsplätze, Sanitär, Küche, Böden, Glas, Entsorgung…).
- **Intervalle & Zeiten** — giornaliero, settimanale, 14-täglich; fuori dagli orari d'ufficio.
- **So entsteht Ihre Offerte** — sopralluogo gratuito → offerta a prezzo fisso → avvio. Nessuna cifra.
- **Referenz** — box con il caso studio pertinente (Task 6) + recensione Google reale.
- **Einsatzgebiet Oberwallis** — link alle pagine città.
- **FAQ** — 6–8 domande vere per pagina, risposte brevi e concrete, componente riutilizzabile `src/components/faq-section.tsx` (HTML visibile, accessibile).
- Umzugsreinigung: spiega l'Abnahmegarantie in dettaglio (presenza alla consegna dell'appartamento, Nachreinigung gratuita se serve).
- Praxisreinigung: igiene, separazione delle zone, riservatezza, orari fuori Sprechstunde.
- Target: ogni pagina con contenuto utile e specifico, non testo di riempimento.

### Task 6 — Referenze: Volken-Group e Bosch Scintilla (permesso ottenuto)
- Nuova pagina `/referenzen` (title "Referenzen – Reinigung für Unternehmen im Oberwallis | Mirdita", H1 "Referenzen aus dem Oberwallis"), aggiunta a `pages.ts`, sitemap, menu e footer.
- Struttura di ogni caso studio: **Kunde → Ausgangslage → Unsere Lösung → Ergebnis**, logo (già in `public/clients/`), eventuale citazione.
- Fatti noti, usabili:
  - **Volken-Group:** Mirdita reinigt die Büros der Volken-Group (laufender Unterhaltsauftrag). Esiste una recensione Google pubblica del referente che lo conferma: usala come citazione (testo esatto da `src/lib/google-reviews.ts` o dai dati delle recensioni).
  - **Bosch Scintilla AG:** Industriereinigung von Produktionsmaschinen/Anlagen (Hartmetall- bzw. Bimetall-Fertigungszellen) am Standort.
- **Mai inventare dettagli** (frequenze, metri quadri, durata, numero di persone, risultati misurati, citazioni). Per tutto ciò che manca, prepara la struttura e nella PR elencami le domande precise (es. "Da quando pulite per Volken?", "Quanti uffici/piani?", "Il referente Bosch accetta una citazione?"). Pubblica solo con i fatti confermati.
- Collega i casi: Volken → `/bueroreinigung` e `/unterhaltsreinigung`; Bosch → `/grundreinigung` (o una sezione "Industriereinigung").
- Home: la barra loghi esistente linka a `/referenzen`.

### Task 7 — Pagine città
`src/components/de/de-city-page.tsx`: nuove props, obbligatorie per le pagine che restano:
- immagine hero propria con alt specifico (se manca una foto reale, usa una foto generica diversa da `/hero.jpg` e segnalamelo: le foto vere le fornisco io);
- 2–3 FAQ locali;
- distanza/tempi da Naters;
- link ai 3 servizi più rilevanti per quel luogo, anchor "<Servizio> in <Città>".
Riscrivi il testo di ogni pagina che non supera il test anti-doorway (sezione 4, regola 2).

### Task 8 — Tecnico e performance
- Immagini: `sizes` corretto su ogni `next/image`/`Photo`, `priority` solo sull'immagine LCP, quality ~75. Correggi gli alt generici e "Mirdita Detailreinigung".
- GA4 e Clarity con `next/script` `strategy="lazyOnload"`.
- Carosello recensioni duplicato per il marquee: copia con `aria-hidden="true"`.
- Middleware: banner lingua al posto del redirect (sezione 2).
- Verifica finale: `npm run build`, nessun link interno rotto (script che controlla tutti gli `href` interni contro le route esistenti), sitemap coerente con le route reali.

## 6. Definition of done (per ogni PR)
- Lint e build passano.
- Nessun prezzo, nessun claim vietato, nessun dato inventato.
- Nessun link interno verso pagine rimosse.
- Istruzioni di rollback e cosa controllare in GSC dopo 14 giorni.
- Descrizione PR in inglese + riassunto per me in italiano: cosa è cambiato, perché, cosa devo verificare io.

## 7. Fuori dal codice (lo fa Fatbardh — solo da ricordare nelle PR quando pertinente)
- Google Business Profile: link prenotazione → `https://mirdita.ch/kontakt?utm_source=gbp&utm_medium=booking`; link sito → `https://mirdita.ch/?utm_source=gbp&utm_medium=organic`; categorie, servizi (senza prezzi), area servita solo Oberwallis, orari reali, 1 post/settimana, foto dei lavori, richiesta recensioni con QR/WhatsApp.
- Dati aziendali: registro di commercio e search.ch/local.ch con Belalpstrasse 2 (eliminare FO-Strasse 4 e il numero 076 278 25 94), homehilfe.ch (3904 Naters, non 3900 Brig), Bing Places, Apple Business Connect.
- Link locali: Gewerbeverein Naters, pagina fornitori/partner di Volken e Bosch se possibile, media locali.

## 8. Target da misurare in Search Console (dopo 3–6 mesi)
| Query | Pagina | Oggi | Obiettivo |
|---|---|---|---|
| reinigungsfirma oberwallis | `/` | ~4 | 1–2 |
| reinigung naters | `/reinigung-naters` | ~4,5 | 1 |
| reinigungsfirma brig | `/reinigung-brig-glis` | ~2,8 | 1–2 |
| reinigung brig | `/reinigung-brig-glis` | ~5,5 | 2–3 |
| reinigung visp | `/reinigung-visp` | ~4,9 | 2–3 |
| büroreinigung oberwallis | `/bueroreinigung` | ~12,6 | 1–3 |
| unterhaltsreinigung oberwallis | `/unterhaltsreinigung` | ~16 | 1–3 |
| praxisreinigung oberwallis | `/praxisreinigung` | ~22 | 1–3 |
| umzugsreinigung brig / visp | `/umzugsreinigung` | ~27 | 3–5 |
