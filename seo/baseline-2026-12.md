# SEO baseline — December 2026

Snapshot taken on 2026-12-06 from `main` at commit 522c53b, **before** any SEO-PLAN.md task.
Use it to compare after each wave and to restore titles/H1/meta if a wave is reverted.

Sources:
- Title / H1 / meta description: extracted from the production build (`npm run build`, prerendered HTML).
- Google Search Console (property `sc-domain:mirdita.ch`, web search): 28 days = 2026-11-07 → 2026-12-04; 90 days = 2026-09-05 → 2026-12-03. Position = average position across all queries of the page.
- GA4 (property 513392251): 2026-11-08 → 2026-12-05. Leads = `generate_lead` event count.

## 1. Summary (28 days)

- GA4 `generate_lead` events, whole site: **24** (page_view 742, session_start 481, cta_click 121).
- GSC clicks on current site URLs: **102**, impressions: **4278**.
- `https://www.mirdita.ch/kontakt` (404 today): 38 impressions at avg. position 1,8, plus ~25 single-impression `?rwg_token=…` variants from the "Reserve with Google" button. 90 days: 188 impressions, 5 clicks — all landing on a 404.
- `/teppichreinigung` (already 301 → `/#leistungen`): still 48 impressions / 1 click in 28 days.
- No GSC data at all in 90 days for: `/reinigung-lalden`, `/reinigung-baltschieder`, `/reinigung-ried-brig`, `/reinigung-steg` → below the exception threshold of SEO-PLAN.md section 2 (0 impressions, 0 clicks).

## 2. Target queries (SEO-PLAN.md section 8), 28 days

| Query | Page | Clicks | Impressions | Avg. position |
|---|---|---|---|---|
| reinigungsfirma oberwallis | `/` | 3 | 18 | 3,8 |
| reinigung naters | `/reinigung-naters` | – | – | no data in period |
| reinigungsfirma brig | `/reinigung-brig-glis` | 0 | 1 | 9,0 |
| reinigung brig | `/reinigung-brig-glis` | 1 | 37 | 7,0 |
| reinigung visp | `/reinigung-visp` | 1 | 26 | 4,1 |
| büroreinigung oberwallis | `/bueroreinigung` | – | – | no data in period |
| unterhaltsreinigung oberwallis | `/unterhaltsreinigung` | – | – | no data in period |
| praxisreinigung oberwallis | `/praxisreinigung` | – | – | no data in period |
| umzugsreinigung brig | `/umzugsreinigung` | – | – | no data in period |
| umzugsreinigung visp | `/umzugsreinigung` | – | – | no data in period |

"no data in period" = GSC returned no row for this query/page pair in the 28 days (checked with a direct query filter; too few impressions to be reported). The "Oggi" values in SEO-PLAN.md section 8 come from a longer period (Sep–Dec 2026).

Cannibalisation to watch: "reinigungsfirma oberwallis" also shows `/reinigung-visp` (18 impr., pos. 7,8); "reinigung brig" also shows `/` (11 impr., pos. 4,0).

## 3. Per page: performance

| Page | 28d clicks | 28d impr. | 28d pos. | 90d clicks | 90d impr. | 90d pos. | Organic sessions 28d | Leads on page 28d |
|---|---|---|---|---|---|---|---|---|
| `/` | 53 | 1149 | 9,8 | 165 | 3024 | 9,6 | 87 | 10 |
| `/agb` | 0 | 0 | – | 0 | 2 | 14,0 | 0 | 0 |
| `/baureinigung` | 0 | 17 | 15,8 | 0 | 32 | 25,1 | 0 | 2 |
| `/bueroreinigung` | 1 | 116 | 17,5 | 2 | 259 | 12,5 | 1 | 0 |
| `/datenschutz` | 0 | 10 | 7,7 | 2 | 24 | 7,8 | 0 | 0 |
| `/fensterreinigung` | 0 | 23 | 26,4 | 1 | 201 | 27,6 | 0 | 0 |
| `/fr` | 0 | 433 | 43,6 | 5 | 868 | 28,4 | 0 | 0 |
| `/fr/a-propos` | 0 | 6 | 4,5 | 0 | 12 | 4,2 | 0 | 0 |
| `/fr/cgv` | 0 | 0 | – | 0 | 0 | – | 0 | 0 |
| `/fr/conciergerie-valais` | 0 | 24 | 34,1 | 1 | 34 | 25,4 | 0 | 0 |
| `/fr/mentions-legales` | 0 | 1 | 9,0 | 0 | 3 | 8,7 | 0 | 0 |
| `/fr/nettoyage-appartement-valais` | 0 | 0 | – | 0 | 1 | 32,0 | 0 | 0 |
| `/fr/nettoyage-bureaux-valais` | 0 | 0 | – | 0 | 1 | 31,0 | 0 | 0 |
| `/fr/nettoyage-cabinets-medicaux-valais` | 0 | 0 | – | 0 | 3 | 21,7 | 0 | 0 |
| `/fr/nettoyage-en-profondeur-valais` | 0 | 120 | 73,0 | 0 | 110 | 72,1 | 0 | 0 |
| `/fr/nettoyage-fin-de-bail-valais` | 0 | 35 | 40,6 | 0 | 57 | 27,2 | 0 | 0 |
| `/fr/nettoyage-fin-de-chantier-valais` | 0 | 0 | – | 0 | 13 | 18,1 | 0 | 0 |
| `/fr/nettoyage-martigny` | 1 | 229 | 22,9 | 1 | 354 | 21,0 | 0 | 0 |
| `/fr/nettoyage-monthey` | 3 | 215 | 18,5 | 3 | 292 | 20,8 | 2 | 0 |
| `/fr/nettoyage-regulier-valais` | 0 | 0 | – | 0 | 1 | 30,0 | 0 | 0 |
| `/fr/nettoyage-sierre` | 0 | 82 | 17,5 | 1 | 124 | 22,4 | 0 | 0 |
| `/fr/nettoyage-sion` | 1 | 506 | 47,9 | 3 | 707 | 47,0 | 1 | 0 |
| `/fr/nettoyage-vitres-valais` | 0 | 0 | – | 0 | 11 | 13,0 | 0 | 0 |
| `/fr/protection-des-donnees` | 0 | 0 | – | 0 | 0 | – | 0 | 0 |
| `/grundreinigung` | 0 | 16 | 38,4 | 0 | 38 | 20,9 | 0 | 0 |
| `/hauswartung` | 3 | 81 | 19,9 | 10 | 245 | 11,9 | 3 | 0 |
| `/impressum` | 1 | 22 | 7,1 | 1 | 76 | 6,4 | 0 | 0 |
| `/praxisreinigung` | 1 | 124 | 27,1 | 1 | 273 | 22,1 | 0 | 0 |
| `/reinigung-baltschieder` | 0 | 0 | – | 0 | 0 | – | 0 | 0 |
| `/reinigung-brig-glis` | 5 | 192 | 8,0 | 18 | 625 | 7,7 | 5 | 0 |
| `/reinigung-fiesch` | 3 | 46 | 5,2 | 7 | 73 | 6,0 | 4 | 0 |
| `/reinigung-gampel` | 0 | 13 | 10,5 | 2 | 25 | 6,8 | 0 | 0 |
| `/reinigung-lalden` | 0 | 0 | – | 0 | 0 | – | 0 | 0 |
| `/reinigung-leuk` | 4 | 71 | 6,9 | 6 | 109 | 7,0 | 4 | 2 |
| `/reinigung-moerel` | 0 | 18 | 3,7 | 0 | 29 | 6,2 | 0 | 0 |
| `/reinigung-naters` | 3 | 105 | 4,6 | 16 | 349 | 4,5 | 1 | 1 |
| `/reinigung-raron` | 1 | 22 | 6,0 | 2 | 56 | 6,3 | 1 | 0 |
| `/reinigung-ried-brig` | 0 | 0 | – | 0 | 0 | – | 0 | 0 |
| `/reinigung-saas-fee` | 5 | 34 | 6,8 | 12 | 78 | 6,8 | 5 | 1 |
| `/reinigung-stalden` | 1 | 15 | 5,5 | 2 | 56 | 6,3 | 0 | 0 |
| `/reinigung-steg` | 0 | 0 | – | 0 | 0 | – | 0 | 0 |
| `/reinigung-visp` | 7 | 260 | 6,2 | 37 | 906 | 6,0 | 7 | 0 |
| `/reinigung-zermatt` | 5 | 63 | 8,2 | 7 | 115 | 8,2 | 6 | 1 |
| `/ueber-uns` | 3 | 90 | 5,9 | 6 | 184 | 5,6 | 2 | 1 |
| `/umzugsreinigung` | 0 | 40 | 36,4 | 0 | 70 | 25,8 | 0 | 3 |
| `/unterhaltsreinigung` | 0 | 13 | 24,4 | 0 | 33 | 13,7 | 0 | 0 |
| `/wohnungsreinigung` | 1 | 87 | 21,3 | 3 | 218 | 12,1 | 0 | 3 |

Leads on page = `generate_lead` events by `pagePath` (page where the form was submitted, all channels). Organic sessions = GA4 sessions with landing page = this page and channel group "Organic Search".

## 4. Per page: title, H1, meta description (as of today)

### `/`
- **Title:** Mirdita Reinigung — Glanz & Sauberkeit im Wallis
- **H1:** Ihre Profis für Glanz & Sauberkeit im Wallis.
- **Meta description (112 chars):** Mirdita Reinigung: Umzugs-, Wohnungs- und Büroreinigungen im Wallis. Schnell, gründlich und mit Abnahmegarantie.
- **Top queries 28d:** mirdita (1 cl., 75 impr., pos. 4,0); miranit (0 cl., 31 impr., pos. 63,3); mirdita reinigung (9 cl., 27 impr., pos. 1,3); reinigung (0 cl., 26 impr., pos. 2,0); reinigungsfirma oberwallis (3 cl., 18 impr., pos. 3,8)

### `/agb`
- **Title:** AGB | Mirdita Reinigung Berisha
- **H1:** Allgemeine Geschäftsbedingungen
- **Meta description (103 chars):** Allgemeine Geschäftsbedingungen der Mirdita Reinigung Berisha für Reinigungsdienstleistungen im Wallis.

### `/baureinigung`
- **Title:** Baureinigung & Bauendreinigung Oberwallis | Mirdita
- **H1:** Baureinigung & Bauendreinigung im Oberwallis.
- **Meta description (152 chars):** Baureinigung im Oberwallis: Grob- und Feinreinigung nach Neubau, Umbau oder Renovation in Brig, Visp und Naters. Verbindliche Offerte innert 24 Stunden.

### `/bueroreinigung`
- **Title:** Büroreinigung im Wallis – diskret & zuverlässig | Mirdita
- **H1:** Professionelle Büroreinigung im Wallis.
- **Meta description (134 chars):** Diskrete Büroreinigung im Wallis ausserhalb Ihrer Geschäftszeiten — zuverlässig, nach Schweizer Standard und mit fixem Reinigungsplan.
- **Top queries 28d:** reinigungsfirma büro (0 cl., 29 impr., pos. 12,7); büro reinigen (0 cl., 14 impr., pos. 23,6); reinigung von büros (0 cl., 12 impr., pos. 17,4); grundreinigung büro (0 cl., 10 impr., pos. 38,2)

### `/datenschutz`
- **Title:** Datenschutz | Mirdita Reinigung Berisha
- **H1:** Datenschutzerklärung
- **Meta description (128 chars):** Datenschutzerklärung der Mirdita Reinigung Berisha: welche Daten wir über das Kontaktformular erheben und wie wir sie verwenden.

### `/fensterreinigung`
- **Title:** Fenster-, Glas- & Storenreinigung im Wallis | Mirdita
- **H1:** Fenster-, Glas- & Storenreinigung im Wallis.
- **Meta description (152 chars):** Streifenfreie Fensterreinigung im Wallis für Privat & Gewerbe: Fenster, Rahmen, Storen, Fassaden und grosse Glasflächen — auf Wunsch im festen Rhythmus.

### `/fr`
- **Title:** Mirdita Reinigung — Entreprise de nettoyage dans le Valais
- **H1:** Vos pros de la propreté dans le Valais.
- **Meta description (191 chars):** Entreprise de nettoyage professionnelle basée à Naters, active dans tout le Canton du Valais. Nettoyage fin de bail avec garantie de remise, appartements, bureaux et immeubles. Devis gratuit.
- **Top queries 28d:** entreprise de nettoyage valais (0 cl., 65 impr., pos. 42,3); entreprise de nettoyage martigny (0 cl., 56 impr., pos. 66,7); entreprise nettoyage valais (0 cl., 45 impr., pos. 42,4); nettoyage bureau valais (0 cl., 24 impr., pos. 39,2); entreprise ménage valais (0 cl., 23 impr., pos. 42,3)

### `/fr/a-propos`
- **Title:** À propos — Mirdita Reinigung, entreprise de nettoyage à Naters
- **H1:** La propreté, avec un visage.
- **Meta description (166 chars):** Découvrez Mirdita Reinigung : entreprise de nettoyage basée à Naters, dirigée par Mergim Berisha. Prix fixe, garantie de remise, assurée et joignable personnellement.

### `/fr/cgv`
- **Title:** CGV | Mirdita Reinigung Berisha
- **H1:** Conditions générales de vente
- **Meta description (103 chars):** Conditions générales de vente de Mirdita Reinigung Berisha pour les prestations de nettoyage en Valais.

### `/fr/conciergerie-valais`
- **Title:** Conciergerie et entretien d’immeubles dans le Valais | Mirdita
- **H1:** Conciergerie et entretien d’immeubles dans le Valais.
- **Meta description (187 chars):** Conciergerie et entretien d’immeubles dans le Valais pour PPE, régies et copropriétés : escaliers, entrées, couloirs, parties communes et caves. Service régulier et fiable. Devis gratuit.

### `/fr/mentions-legales`
- **Title:** Mentions légales | Mirdita Reinigung Berisha
- **H1:** Mentions légales
- **Meta description (90 chars):** Mentions légales et informations juridiques de Mirdita Reinigung Berisha à Naters, Valais.

### `/fr/nettoyage-appartement-valais`
- **Title:** Nettoyage d’appartement dans le Valais | Mirdita Reinigung
- **H1:** Nettoyage d’appartement dans le Valais.
- **Meta description (160 chars):** Nettoyage d’appartement professionnel dans le Valais, ponctuel ou régulier : cuisine, salle de bains, chambres, sols et surfaces. Devis gratuit, réponse rapide.

### `/fr/nettoyage-bureaux-valais`
- **Title:** Nettoyage de bureaux dans le Valais | Mirdita Reinigung
- **H1:** Nettoyage de bureaux discret et régulier dans le Valais.
- **Meta description (192 chars):** Nettoyage de bureaux fiable, discret et régulier dans le Canton du Valais : postes de travail, sanitaires, salles de réunion et entrées. Horaires flexibles, contrats récurrents. Devis gratuit.

### `/fr/nettoyage-cabinets-medicaux-valais`
- **Title:** Nettoyage de cabinet médical en Valais | Mirdita
- **H1:** Nettoyage de cabinets médicaux en Valais.
- **Meta description (154 chars):** Nettoyage de cabinets médicaux, dentaires et de physiothérapie en Valais : hygiène, désinfection des surfaces de contact, hors des heures de consultation.

### `/fr/nettoyage-en-profondeur-valais`
- **Title:** Nettoyage en profondeur dans le Valais | Mirdita Reinigung
- **H1:** Nettoyage en profondeur dans le Valais.
- **Meta description (197 chars):** Nettoyage en profondeur dans le Valais pour remettre vos espaces en état : nettoyage intensif des surfaces, angles, sols, cuisine et salle de bains. Pour particuliers et entreprises. Devis gratuit.
- **Top queries 28d:** entreprise nettoyage valais (0 cl., 27 impr., pos. 82,2); entreprise de nettoyage valais (0 cl., 25 impr., pos. 83,8); entreprise ménage valais (0 cl., 10 impr., pos. 85,5); nettoyage valais (0 cl., 10 impr., pos. 66,1); entreprise nettoyage terrasse valais (0 cl., 9 impr., pos. 66,7)

### `/fr/nettoyage-fin-de-bail-valais`
- **Title:** Nettoyage fin de bail Valais avec garantie de remise | Mirdita
- **H1:** Nettoyage fin de bail dans le Valais , avec garantie de remise.
- **Meta description (190 chars):** Nettoyage fin de bail dans tout le Valais avec garantie de remise : cuisine, salle de bains, sols, vitres et stores. Appartements et maisons à Sion, Sierre, Martigny, Monthey. Devis gratuit.
- **Top queries 28d:** nettoyage fin de bail valais (0 cl., 13 impr., pos. 8,5); nettoyage fin de bail martigny (0 cl., 6 impr., pos. 45,3); entreprise nettoyage valais (0 cl., 5 impr., pos. 92,8)

### `/fr/nettoyage-fin-de-chantier-valais`
- **Title:** Nettoyage de fin de chantier en Valais | Mirdita
- **H1:** Nettoyage de fin de chantier en Valais.
- **Meta description (152 chars):** Nettoyage de fin de chantier en Valais : nettoyage grossier et fin après construction, transformation ou rénovation. Devis sous 24 h, prix fixe convenu.

### `/fr/nettoyage-martigny`
- **Title:** Entreprise de nettoyage à Martigny | Mirdita Reinigung
- **H1:** Entreprise de nettoyage à Martigny.
- **Meta description (167 chars):** Entreprise de nettoyage à Martigny : nettoyage fin de bail avec garantie de remise, appartements, bureaux, fin de chantier et vitres. Devis gratuit, réponse sous 24 h.
- **Top queries 28d:** entreprise de nettoyage martigny (1 cl., 52 impr., pos. 13,9); nettoyage fin de bail martigny (0 cl., 31 impr., pos. 10,2); nettoyage fin de chantier martigny (0 cl., 27 impr., pos. 27,1); nettoyage bureau martigny (0 cl., 23 impr., pos. 22,0); nettoyage de façade martigny (0 cl., 18 impr., pos. 53,5)

### `/fr/nettoyage-monthey`
- **Title:** Entreprise de nettoyage à Monthey | Mirdita Reinigung
- **H1:** Entreprise de nettoyage à Monthey.
- **Meta description (172 chars):** Entreprise de nettoyage à Monthey et dans le Chablais valaisan : nettoyage fin de bail avec garantie de remise, bureaux, locaux d’entreprise et appartements. Devis gratuit.
- **Top queries 28d:** entreprise de nettoyage monthey (1 cl., 52 impr., pos. 23,2); nettoyage fin de bail monthey (0 cl., 35 impr., pos. 24,7); entreprise nettoyage monthey (0 cl., 32 impr., pos. 14,2); entreprise nettoyage terrasse monthey (0 cl., 27 impr., pos. 28,3); nettoyage fin de chantier monthey (0 cl., 26 impr., pos. 11,2)

### `/fr/nettoyage-regulier-valais`
- **Title:** Nettoyage régulier dans le Valais | Mirdita Reinigung
- **H1:** Nettoyage régulier et fiable dans le Valais.
- **Meta description (158 chars):** Nettoyage régulier et fiable dans le Valais : hebdomadaire, mensuel ou entretien continu, avec une qualité constante et des horaires flexibles. Devis gratuit.

### `/fr/nettoyage-sierre`
- **Title:** Entreprise de nettoyage à Sierre | Mirdita Reinigung
- **H1:** Entreprise de nettoyage à Sierre.
- **Meta description (169 chars):** Entreprise de nettoyage à Sierre et environs : nettoyage fin de bail avec garantie de remise, appartements, villas et bureaux. Bilingue français-allemand. Devis gratuit.
- **Top queries 28d:** entreprise de nettoyage sierre (0 cl., 25 impr., pos. 20,4); entreprise nettoyage terrasse sierre (0 cl., 20 impr., pos. 29,1)

### `/fr/nettoyage-sion`
- **Title:** Entreprise de nettoyage à Sion | Mirdita Reinigung
- **H1:** Entreprise de nettoyage à Sion.
- **Meta description (176 chars):** Entreprise de nettoyage active dans la région de Sion : nettoyage fin de bail avec garantie de remise, appartements, bureaux et immeubles dans le Valais central. Devis gratuit.
- **Top queries 28d:** nettoyage fin de bail sion (0 cl., 71 impr., pos. 43,1); entreprise de nettoyage sion (0 cl., 66 impr., pos. 36,9); entreprise de nettoyage valais (0 cl., 57 impr., pos. 68,5); entreprise nettoyage valais (0 cl., 37 impr., pos. 71,3); nettoyage fin de chantier sion (0 cl., 28 impr., pos. 40,3)

### `/fr/nettoyage-vitres-valais`
- **Title:** Nettoyage de vitres dans le Valais | Mirdita Reinigung
- **H1:** Nettoyage de vitres sans traces dans le Valais.
- **Meta description (177 chars):** Nettoyage professionnel de vitres, fenêtres, vitrines et surfaces vitrées dans le Valais, pour particuliers et entreprises. Intervention ponctuelle ou périodique. Devis gratuit.

### `/fr/protection-des-donnees`
- **Title:** Protection des données | Mirdita Reinigung Berisha
- **H1:** Déclaration de protection des données
- **Meta description (160 chars):** Déclaration de protection des données de Mirdita Reinigung Berisha : quelles données nous collectons via le formulaire de contact et comment nous les utilisons.

### `/grundreinigung`
- **Title:** Grundreinigung im Wallis | Mirdita
- **H1:** Grundreinigung im Wallis.
- **Meta description (147 chars):** Grundreinigung im Wallis für Renovationen, Verkauf oder lange ungenutzte Räume: Fassaden, Böden und hartnäckige Verschmutzungen gründlich entfernt.

### `/hauswartung`
- **Title:** Hauswartung & Liegenschaftsunterhalt im Wallis | Mirdita
- **H1:** Hauswartung & Liegenschaftsunterhalt im Wallis.
- **Meta description (135 chars):** Hauswartung im Wallis für Verwaltungen und Eigentümerschaften: Treppenhaus, Eingänge, Tiefgaragen und Umgebung im festen Reinigungsabo.
- **Top queries 28d:** mirdita reinigung (0 cl., 24 impr., pos. 1,5); unterhaltsreinigung landquart (0 cl., 11 impr., pos. 73,9)

### `/impressum`
- **Title:** Impressum | Mirdita Reinigung Berisha
- **H1:** Impressum
- **Meta description (81 chars):** Impressum und rechtliche Angaben der Mirdita Reinigung Berisha in Naters, Wallis.

### `/praxisreinigung`
- **Title:** Praxisreinigung Oberwallis – Arztpraxen | Mirdita
- **H1:** Praxisreinigung für Arztpraxen im Oberwallis.
- **Meta description (148 chars):** Praxisreinigung im Oberwallis: hygienische Reinigung für Arzt-, Zahnarzt- und Therapiepraxen in Brig, Visp und Naters – ausserhalb der Sprechzeiten.
- **Top queries 28d:** praxisreinigung (0 cl., 82 impr., pos. 31,6); arztpraxis reinigung (0 cl., 9 impr., pos. 25,8)

### `/reinigung-baltschieder`
- **Title:** Reinigungsfirma in Baltschieder — Mirdita Reinigung
- **H1:** Reinigungsfirma in Baltschieder.
- **Meta description (144 chars):** Reinigung in Baltschieder bei Visp: Wohnungs-, Fenster- und Umzugsreinigung mit Abnahmegarantie für Familien und Eigentümer. Kostenlose Offerte.

### `/reinigung-brig-glis`
- **Title:** Reinigungsfirma in Brig-Glis — Mirdita Reinigung
- **H1:** Reinigungsfirma in Brig-Glis.
- **Meta description (181 chars):** Reinigung in Brig-Glis und Umgebung: Umzugs-, Wohnungs- und Büroreinigung mit Abnahmegarantie. Direkt aus dem benachbarten Naters — kurze Wege, schnelle Termine. Kostenlose Offerte.
- **Top queries 28d:** reinigung brig (1 cl., 37 impr., pos. 7,0); mirdita reinigung (1 cl., 23 impr., pos. 1,5); femme ménage brigue-glis (0 cl., 9 impr., pos. 39,9)

### `/reinigung-fiesch`
- **Title:** Reinigungsfirma in Fiesch — Mirdita Reinigung
- **H1:** Reinigungsfirma in Fiesch.
- **Meta description (152 chars):** Reinigung in Fiesch im Goms: Endreinigung von Ferienwohnungen und Chalets, Grund-, Fenster- und Umzugsreinigung mit Abnahmegarantie. Kostenlose Offerte.

### `/reinigung-gampel`
- **Title:** Reinigungsfirma in Gampel — Mirdita Reinigung
- **H1:** Reinigungsfirma in Gampel.
- **Meta description (159 chars):** Reinigung in Gampel-Bratsch am Eingang zum Lötschental: Umzugs-, Büro- und Baureinigung mit Abnahmegarantie. Zuverlässig und termingerecht. Kostenlose Offerte.

### `/reinigung-lalden`
- **Title:** Reinigungsfirma in Lalden — Mirdita Reinigung
- **H1:** Reinigungsfirma in Lalden.
- **Meta description (158 chars):** Reinigung in Lalden zwischen Brig und Visp: Wohnungs-, Umzugs- und Unterhaltsreinigung mit Abnahmegarantie. Nur wenige Minuten von Naters. Kostenlose Offerte.

### `/reinigung-leuk`
- **Title:** Reinigungsfirma in Leuk & Susten — Mirdita Reinigung
- **H1:** Reinigungsfirma in Leuk.
- **Meta description (156 chars):** Reinigung in Leuk-Stadt, Susten und Umgebung: Umzugs-, Büro- und Grundreinigung mit Abnahmegarantie. Erfahren mit Altbauten und Gewerbe. Kostenlose Offerte.

### `/reinigung-moerel`
- **Title:** Reinigungsfirma in Mörel-Filet — Mirdita Reinigung
- **H1:** Reinigungsfirma in Mörel.
- **Meta description (144 chars):** Reinigung in Mörel-Filet an der Talstation zur Riederalp: Ferienwohnungs-, Umzugs- und Fensterreinigung mit Abnahmegarantie. Kostenlose Offerte.

### `/reinigung-naters`
- **Title:** Reinigungsfirma in Naters — Mirdita Reinigung
- **H1:** Reinigungsfirma in Naters.
- **Meta description (178 chars):** Mirdita Reinigung hat ihren Sitz in Naters: lokaler Reinigungspartner für Umzugs-, Wohnungs- und Büroreinigung. Kurze Wege, schnelle Termine, Abnahmegarantie. Kostenlose Offerte.
- **Top queries 28d:** mirdita reinigung (0 cl., 13 impr., pos. 1,3)

### `/reinigung-raron`
- **Title:** Reinigungsfirma in Raron — Mirdita Reinigung
- **H1:** Reinigungsfirma in Raron.
- **Meta description (163 chars):** Reinigung in Raron und St. German: Umzugs-, Wohnungs- und Fensterreinigung mit Abnahmegarantie. Von Naters aus schnell vor Ort. Jetzt kostenlose Offerte anfordern.

### `/reinigung-ried-brig`
- **Title:** Reinigungsfirma in Ried-Brig — Mirdita Reinigung
- **H1:** Reinigungsfirma in Ried-Brig.
- **Meta description (154 chars):** Reinigung in Ried-Brig an der Simplonstrasse: Haus-, Fenster- und Grundreinigung, Hauswartung und Umzugsreinigung mit Abnahmegarantie. Kostenlose Offerte.

### `/reinigung-saas-fee`
- **Title:** Reinigungsfirma in Saas-Fee — Mirdita Reinigung
- **H1:** Reinigungsfirma in Saas-Fee.
- **Meta description (171 chars):** Reinigung in Saas-Fee: Endreinigung von Ferienwohnungen und Chalets, Saison-Grundreinigung, Hotel- und Umzugsreinigung. Zuverlässig im autofreien Dorf. Kostenlose Offerte.

### `/reinigung-stalden`
- **Title:** Reinigungsfirma in Stalden — Mirdita Reinigung
- **H1:** Reinigungsfirma in Stalden.
- **Meta description (141 chars):** Reinigung in Stalden am Eingang von Matter- und Saastal: Umzugs-, Wohnungs- und Treppenhausreinigung mit Abnahmegarantie. Kostenlose Offerte.

### `/reinigung-steg`
- **Title:** Reinigungsfirma in Steg & Hohtenn — Mirdita Reinigung
- **H1:** Reinigungsfirma in Steg.
- **Meta description (148 chars):** Reinigung in Steg-Hohtenn: Bau-, Gewerbe-, Fenster- und Umzugsreinigung mit Abnahmegarantie. Von Naters aus zuverlässig vor Ort. Kostenlose Offerte.

### `/reinigung-visp`
- **Title:** Reinigungsfirma in Visp — Mirdita Reinigung
- **H1:** Reinigungsfirma in Visp.
- **Meta description (176 chars):** Reinigung in Visp: Umzugs-, Wohnungs- und Büroreinigung mit Abnahmegarantie. Für Privathaushalte und Betriebe im Oberwallis — zuverlässig und termingerecht. Kostenlose Offerte.
- **Top queries 28d:** reinigung visp (1 cl., 26 impr., pos. 4,1); mirdita reinigung (1 cl., 24 impr., pos. 1,5); reinigungsfirma oberwallis (0 cl., 18 impr., pos. 7,8); wäscherei visp (0 cl., 15 impr., pos. 10,3); chemische reinigung visp (0 cl., 5 impr., pos. 16,2)

### `/reinigung-zermatt`
- **Title:** Reinigungsfirma in Zermatt — Mirdita Reinigung
- **H1:** Reinigungsfirma in Zermatt.
- **Meta description (157 chars):** Reinigung in Zermatt: Endreinigung von Ferienwohnungen und Chalets, Saison-Grundreinigung, Büro- und Umzugsreinigung mit Abnahmegarantie. Kostenlose Offerte.

### `/ueber-uns`
- **Title:** Über uns — Mirdita Reinigung aus Naters
- **H1:** Sauberkeit mit Gesicht.
- **Meta description (175 chars):** Lernen Sie Mirdita Reinigung kennen: Reinigungsunternehmen mit Sitz in Naters, geführt von Mergim Berisha. Fester Preis, Abnahmegarantie, versichert und persönlich erreichbar.
- **Top queries 28d:** mirdita reinigung (2 cl., 18 impr., pos. 1,5); mirdita (0 cl., 6 impr., pos. 9,3)

### `/umzugsreinigung`
- **Title:** Umzugsreinigung mit Abnahmegarantie im Wallis | Mirdita
- **H1:** Umzugsreinigung mit Abnahmegarantie im Wallis.
- **Meta description (151 chars):** Professionelle Umzugsreinigung im Wallis mit Abnahmegarantie: Küche, Bad, Böden und Fenster bezugsfertig — bei Beanstandung bessern wir kostenlos nach.
- **Top queries 28d:** umzugsreinigung igis (0 cl., 21 impr., pos. 36,2); wohnungsreinigung mit abnahme männedorf (0 cl., 5 impr., pos. 42,8)

### `/unterhaltsreinigung`
- **Title:** Unterhalts- & Frühlingsreinigung im Wallis | Mirdita
- **H1:** Unterhalts- & Frühlingsreinigung im Wallis.
- **Meta description (129 chars):** Regelmässige Unterhaltsreinigung und gründliche Frühlingsreinigung im Wallis — für ein dauerhaft frisches und gepflegtes Zuhause.

### `/wohnungsreinigung`
- **Title:** Wohnungs- & Hausreinigung im Wallis | Mirdita
- **H1:** Wohnungs- & Hausreinigung im Wallis.
- **Meta description (115 chars):** Regelmässige oder einmalige Wohnungs- und Hausreinigung im Wallis — gründlich, zuverlässig und nach Ihrem Rhythmus.
- **Top queries 28d:** mirdita reinigung (1 cl., 25 impr., pos. 1,5); hausreinigung (0 cl., 19 impr., pos. 69,5)

