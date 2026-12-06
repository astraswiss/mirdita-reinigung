# CLAUDE.md — mirdita.ch

- Per qualsiasi lavoro su SEO, title, meta, testi, structured data, redirect o pagine: leggi e segui SEO-PLAN.md. Le "Decisioni prese" lì dentro sono definitive: non richiedere conferma su quelle.
- Parla con Fatbardh in italiano. Codice, commit e PR in inglese. Testi del sito in tedesco svizzero (ss, mai ß).
- Un task alla volta, un branch e una PR per task. Mai merge su main: lo fa Fatbardh.
- Prima di ogni PR: `npm run lint` e `npm run build` devono passare senza errori.
- Rollout a ondate come da sezione 3 di SEO-PLAN.md: non peggiorare mai quello che oggi funziona. Pagine che già rankano: aggiungere, non riscrivere.
- NAP (nome, indirizzo, telefono) solo da src/config/site.ts, mai hardcodato.
- Mai prezzi, mai claim non verificabili, mai dettagli inventati sui clienti.
