---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 5
failedChecks: { checks-pass: 9 }
---

# Plan: chemie-loesungen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende erklären, wie sich ein Salz in Wasser löst, berechnen und stellen Konzentrationen her und beschreiben
Säure-Base-Reaktion und Neutralisation als Protonenübergang (lernapps/apps#426).

## Key decisions

- Archetyp `explainer`, Format 2, `strand: chemie/chemische-reaktion`, `languages: [de, en]`: so gibt es das Issue vor.
- Maßgeblich: `git show origin/vorgaben:konzepte/epic/regeln.md` (vor dem Issue), dann `konzepte/epic/issues/426.md`,
  `konzepte/README.md`, `konzepte/C-0*.md`, `konzepte/daten/` (Branch `vorgaben`, nie mergen).
- 2 Kapitel, 6 Lernseiten, je Kapitel 1 `recap` (guess): „Konzentration“ und „Neutralisation“ brauchen je zwei Seiten.
- Musterseite `saeure-base/titration` (guess): unsere erste Komponente, die Titration, kommt zuerst.
- Eigene Komponenten: `TitrationAnzeige` (zuerst), dann `AufloesenAnzeige` (Ionen aus dem Kristall), dann
  `KonzentrationAnzeige` (guess: Regler n und V aus dem Issue; kein Block und kein C-0x kann das).
- Gefärbte Lösung nur am Regler: Kupfersulfat, weil Kochsalzlösung farblos bleibt (guess). Dort stehen GHS05, GHS09
  und „nicht zu Hause, nicht in den Abfluss“ (Auflage 3). Angesetzt wird mit Kochsalz: 0,20 mol/L, 250 mL, 2,92 g.
- Titration: Das Bild zeigt die Schutzbrille; die Seite bietet den Versuch nicht für zu Hause an (Auflage 4).
- „Neutralisation macht immer pH 7“ widerlegen wir nur mit ungleichen Stoffmengen; schwache Säuren kommen nicht vor
  (Auflage 5).
- Regler: n 0,02–0,10 mol, V 100–500 mL, also c ≤ 1,0 mol/L; Kupfersulfat löst sich nur bis etwa 1,27 mol/L (guess).
- Indikator: Bromthymolblau (gelb, grün, blau), kein Phenolphthalein: Karz. 1B; RiSU 2023 erlaubt es nur als
  Ausnahme in Tabelle 1 (Stoffe, die Lehrkräfte verwenden dürfen). Bromthymolblau ist nicht eingestuft (guess: Wahl).
- Titration: 10,00 mL Salzsäure unbekannter Konzentration, Natronlauge 0,10 mol/L, Umschlag bei 12,00 mL
  (c = 0,12 mol/L); 1 Kugel = 0,2 mmol. Die Lupe selbst ist C-01 (Platz bleibt leer), die Teilchenzahlen zeigt
  `TitrationAnzeige` selbst (guess).
- Hydrathülle: im Bild 4 Wasser-Moleküle je Ion, der Text nennt keine feste Zahl, weil die Quellen 4 bis 6 nennen (guess).
- Keine erfundenen Figuren; je Kapitel ein Anliegen: eine Lösung ansetzen; eine unbekannte Säure bestimmen (guess).
- Kein `scope`: Die App hat weder `open-task` noch Material eines Creators (`structure.md`, „`scope`“).

## Notes

### Freigaben und Auflagen

Genehmiger ist der **Orchestrator** (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen, nicht ein „Creator“
(Nachtrag 1 der `regeln.md`). Worte des Menschen an ihn: „Ja, guck dir die Pläne an und genehmige sie, wenn sie zum
Gesamtplan passen. Ansonsten frag mich“. Seine Antwort zu Commit 0aa13ee, wörtlich: „#426 (0aa13ee): A (Recherche) ja,
B (Plan, Methode, Skizzen) ja, vom Orchestrator im Auftrag des Menschen, mit diesen Auflagen. Arbeite sie ein und bau
weiter, ohne neue Rückfrage:
1. Aus „Commit“ streichen: Veröffentlichen, Pages, Listing, Push auf `main`. Ende ist der PR `work` → `main` (Regeln
   §6). Genehmiger ist der Orchestrator, nicht „Creator“. Die Musterseite prüft ein frischer Agent als Lernender, dann
   geht es ohne Halt weiter.
2. Zwei Schlussprüfungen eintragen: je ein neuer Agent, einer als Kind der Zielstufe (de und en), einer für Chemie,
   Sicherheit und Bildrechte.
3. `loesung-herstellen`: mit Kochsalz ansetzen (0,20 mol/L, 250 mL: 2,92 g). Kupfersulfat nur am Regler zeigen, mit
   GHS05 und GHS09 und dem Hinweis „nicht zu Hause, nicht in den Abfluss“. Die Einstufung an einer Quelle belegen.
4. Titration: Schutzbrille zeigen, nicht für zu Hause anbieten. Die Einstufung von NaOH 0,10 mol/L und HCl 0,12 mol/L
   gilt als Vermutung, bis du sie belegst.
5. „Neutralisation ergibt immer pH 7“ nur mit ungleichen Stoffmengen widerlegen; schwache Säuren kommen nicht vor.
Was unbelegt bleibt, nennst du im PR.“

**Zum Abhaken:** `lernapps plan` schreibt „Creator:“ vor jede Antwort. Beide Antworten stammen vom Orchestrator, von
keinem Creator. Die Interview-Aufgabe „every other topic“ ist in Explore abgehakt, obwohl niemand befragt wurde
(versehentlich „done“ statt „skip“); „Answers“ enthält keine Antworten, die Annahmen stehen unter „Interviewthemen“.

**Gestrichen aus „Commit“** (Auflage 1). Die Aufgabenliste ändert nur `lernapps plan`; deshalb steht die Streichung
hier und gilt vor der Liste:
- „Set up the repository and Pages“: keine Pages; das Repo gibt es.
- „Push `work`, open the preview pull request“: stattdessen ein PR `work` → `main`, dann Ende. Kein Merge.
- Checkpoint „publish“, „Publish … confirm at the address“, „listing“, „Entry draft“, „Commit this plan on `main`“,
  Checkpoint „list“, „push again“: entfallen. Nie auf `main` pushen.
- Was `plan skip` erlaubt, wird dort mit „Auflage 1“ übersprungen. Die Checkpoints „publish“ und „list“ kann das
  Werkzeug nicht überspringen: Sie bleiben offen.
- Es bleiben: Selbsteinschätzung, Retrospektive.

**Musterseite:** Ein frischer Agent prüft sie als Lernender. Der Checkpoint „pattern page“ wird mit der Antwort oben
abgehakt („bau weiter, ohne neue Rückfrage“), ohne Halt.

**Im PR nennen (unbelegt):** Einstufung der Kupfersulfat-Lösung (nur abgeleitet) und der Salzsäure 0,12 mol/L, dazu
alles unter „Ungeprüft“ in „Recherche“.

### Dateien, die jeder Subagent liest

Alle relativ zu `/home/user/chemie-loesungen`; immer zuerst `AGENTS.md`, dieser Plan, `.agents/skills/app-content/SKILL.md`.

| Aufgabe | Skill-Dateien unter `.agents/skills/` |
|---|---|
| Seiten | `lernapps-explainer/SKILL.md`, darin `references/{structure,blocks,exercises,rules}.md`; `lernapps-explainer-design/SKILL.md`, `references/{rules,map-rules}.md`; `lernapps-content-questions/SKILL.md`, `references/question-types.md`; `lernapps-exercise-patterns/SKILL.md`, `references/{chemistry,figures,page-structures}.md` |
| Komponenten | `lernapps-explainer/references/{components,runtime}.md`; `lernapps-cli/SKILL.md`, `references/code-rules.md` |
| Prüfung | `lernapps-learner-check/SKILL.md`, `references/{page,whole-app,subject}.md`; `lernapps-content-research/SKILL.md`, `references/sources.md` |
| Commit/PR | `lernapps-commit`, `lernapps-github`, `lernapps-explainer-self-assessment` (je `SKILL.md`) |

Vorbild-App: `node_modules/@lernapps/app-templates/explainer/` (README, `src/`, Komponente `ProzentFeld`).

### Befehle (im Repo-Wurzelverzeichnis)

Werkzeug: `@lernapps/tooling` 0.27.0 (npm; das Paket `lernapps` ist nur ein Platzhalter). Frisch: `npm ci`.
Die App ist **noch nicht erzeugt** (`lernapps create` fehlt), deshalb laufen Bauen und Testen noch nicht.

| Zweck | Befehl |
|---|---|
| Erzeugen (einmal) | `npx --no -- lernapps create --archetype explainer && npm install` (README, LICENSE dürfen liegen bleiben) |
| Entwickeln | `npm run dev` |
| Schnell bauen (nach jeder Seite) | `npx vp build` |
| Format/Lint (vor jedem Commit) | `npx vp check --fix` |
| Unit-Tests | `npx vp test` |
| Typen der Komponenten | `npx vue-tsc --noEmit` |
| Alles (vor Push und PR) | `npx --no -- lernapps check` (Bericht: `node_modules/.cache/lernapps/validation-report.yaml`) |
| Katalogbau | `npm run build` (nach `_site/`) |
| Bilder ansehen | `npx --no -- lernapps screenshots --desktop` (nach `screenshots/`, nicht committen) |

### Verzeichnisse

- `src/app.yaml` (Titel, `intro`, `languages: [de, en]`, `strand`, `chapters`), `src/<kapitel>/chapter.yaml`,
  `src/<kapitel>/<seite>.yaml`, `src/data/<name>.yaml`, `src/images/`.
- Eigene Komponenten: nur `src/components/<Name>.vue`, `<Name>.ts`, `<Name>.test.ts` (PascalCase, keine Unterordner),
  max. 20 kB gzip, `nojs` de+en, Farben nur aus den `--page-*`-Variablen. Anzeige-Komponenten heißen `…Anzeige` und
  haben kein `answer`; geübt wird mit Blöcken.
- Kopierte Komponenten (C-01, C-02 …): gleiche Ablage, Herkunft (Repo, Pfad, Commit) im Dateikopf.
- Glossar: Block `definition` auf der Seite, wo der Begriff erstmals vorkommt, jeder Begriff einmal; `/glossar/` entsteht
  von selbst.
- Sprachen: jeder Lerntext als `{ de: …, en: … }`; Deutsch an der Wurzel, Englisch unter `/en/`. „du“ / „you“.
- Daten: aus `origin/vorgaben:konzepte/daten/` nur benutzte Einträge nach `src/data/` (Atommassen aus `elemente.yaml`;
  Stoffwerte und Gefahren an Quelle/GESTIS prüfen).

### Bausteine (Lernlandkarte `https://lernapps.net/apps/map/chemie.json`, gelesen 2026-12-23)

| Baustein | Ich kann … | setzt voraus (wo) |
|---|---|---|
| `salze-loesen` | das Lösen eines Salzes in Wasser als Vorgang mit Ionen beschreiben | `ionengitter`, `partialladungen-und-dipole` (#422), `loeslichkeit` (#418) |
| `konzentration-von-loesungen` | die Konzentration berechnen und eine Lösung bestimmter Konzentration herstellen | `stoffmenge-und-molare-masse` (#421), `loeslichkeit` (#418) |
| `saeure-base-reaktion` | eine Säure-Base-Reaktion als Übertragung von Protonen beschreiben | `ionen-in-sauren-und-alkalischen-loesungen` (#424), `reaktionsgleichung-aufstellen` (#421; heute in `chemie-reaktionen`) |
| `neutralisation` | eine Neutralisation mit einer Reaktionsgleichung beschreiben | `saeure-base-reaktion` (diese App) |

Alle vier: Richtstufe 9-10, noch von keiner App geübt.

### Seitenschnitt

| Seite (`src/…`) | Baustein / `recap` | Inhalt |
|---|---|---|
| `salze/das-brauchst-du` | recap: `chemie/ionengitter`, `chemie/partialladungen-und-dipole`, `chemie/loeslichkeit`, `chemie/stoffmenge-und-molare-masse` | Selbstcheck, höchstens 2 Übungen |
| `salze/aufloesen` | `salze-loesen` | Versuch, dann Dipole lösen Ionen heraus und umhüllen sie |
| `salze/konzentration` | `konzentration-von-loesungen` | c = n / V, Regler, Farbe (Kupfersulfat mit GHS05, GHS09) |
| `salze/loesung-herstellen` | `konzentration-von-loesungen` | Kochsalz, m = c · V · M, Messkolben, Verdünnen |
| `saeure-base/das-brauchst-du` | recap: `chemie/ionen-in-sauren-und-alkalischen-loesungen`, `chemie/reaktionsgleichung-aufstellen` | Selbstcheck |
| `saeure-base/protonen` | `saeure-base-reaktion` | Versuch, Protonenübergang (H₃O⁺ an OH⁻) |
| `saeure-base/neutralisation` | `neutralisation` | Gleichung, Salz bleibt gelöst |
| `saeure-base/titration` (**Musterseite**) | `neutralisation` | Lauge tropfenweise, Umschlag, c berechnen |

`konzentration-von-loesungen` und `neutralisation` auf je zwei Seiten sind erlaubt (mehrere Seiten je Baustein).

### Bilder

| Seite | Bild | Art | Stand |
|---|---|---|---|
| `titration` | Bürette, Becherglas, Tropfen, Indikatorfarbe | **eigene** `TitrationAnzeige` | zu bauen, zuerst |
| `titration` | pH-Skala am Glas | fremd C-05 (#424) | offen |
| `aufloesen` | Ionen lösen sich aus dem Kristall | **eigene** `AufloesenAnzeige` (erweitert C-01 `ion`, sobald da) | zu bauen, als zweite |
| `aufloesen` | Kristall fällt ins Wasser | fremd C-02 (#418) | offen |
| `aufloesen` | Becherglas mit Teilchen-Lupe | fremd C-01 (#418), Modell `ion` (#420) | offen |
| `konzentration` | Becherglas, Regler n und V | **eigene** `KonzentrationAnzeige` | zu bauen, als dritte |
| `loesung-herstellen` | Messkolben in Schritten | eigene Zeichnung `src/images/*.svg` | zu zeichnen |
| `protonen` | Versuch mit Indikator | fremd C-02 | offen |
| `protonen` | Protonenübergabe | fremd C-06 (#425) | offen |
| `protonen`, `neutralisation` | Teilchen vorher/nachher | fremd C-01 `ion` | offen |
| `neutralisation` | Versuch, Salz beim Eindampfen | fremd C-02 | offen |
| `neutralisation` | pH-Skala | fremd C-05 | offen |

Jedes Bild trägt die Ebenen-Marke Stoff, Teilchen oder Formel. Jedes Kapitel beginnt mit dem Versuch.

### Erledigt außer der Reihe (2026-12-23)

Selbsteinschätzung in beiden Kapiteln, je ein Durchlauf im Browser (auch `?via=tutor`); Leitfaden auf den Stand;
`lernapps check` ohne Fund, Unit-Tests 66/66, Build; Seiten bei 360 px angesehen. Ganz-App- und Fachprüfung macht die
Schlussprüfung.

**Fehler in der Aufgabenliste:** Beim Abhaken habe ich `plan skip` eine Aufgabe zu früh aufgerufen. Die
Lernenden-Prüfung der Musterseite steht deshalb als „skipped“ mit dem Grund der Fachprüfung da. Richtig ist: Sie wurde
gemacht (`.vibe/pruefung-musterseite.md`, Funde behoben in 638b44c). Die Fachprüfung allein der Musterseite ist nicht
belegt. Die übrigen erledigten Aufgaben sind noch nicht abgehakt.

### Offene Stellen (fremde Komponenten; nicht nachbauen)

Auf der Seite bleibt die Stelle leer (kein Ersatzbild); hier abhaken, wenn kopiert. `konzepte/komponenten/` ist noch leer.

- [x] C-01 `TeilchenAnzeige` kopiert, Modell `ion` (#420) fehlt: Stellen in `aufloesen`, `protonen`, `neutralisation` bleiben leer
- [x] C-02 `VersuchAnzeige` (#418): kopiert, mit `vp fmt` formatiert, siehe `.vibe/komponenten-stand.md`
- [x] C-05 `PhSkalaAnzeige` (#424): `neutralisation`, `titration`
- [x] C-06 `UebergabeAnzeige` (#425): `protonen`

### Übungen

Je Lernseite mindestens 4, gemischt, letzter Abschnitt `uebung`; vom Wiedererkennen zum Anwenden; Ablenker sind die
Fehlvorstellungen; Rückmeldung nennt Fehler und Weg, nie das Ergebnis.

| Seite | Übungen | Fehlvorstellung / Fehler |
|---|---|---|
| `aufloesen` | `single-choice`, `multiple-choice`, `matching` (Ion ↔ Seite des Wasser-Moleküls), `ordering` (Ablauf) | Salz verschwindet; Salz schmilzt; NaCl-Moleküle |
| `konzentration` | `generated` (c; n), `true-false` (Verdünnen), `matching` (Änderung ↔ Wirkung auf c) | mehr Stoff = höhere c ohne V; mL nicht in L |
| `loesung-herstellen` | `generated` (m; V beim Verdünnen), `ordering` (Schritte, ohne Zahlen), `single-choice` | mit M geteilt statt mal; auf V Wasser zugegeben statt aufgefüllt |
| `protonen` | `single-choice`, `matching` (Teilchen ↔ Rolle), `multiple-choice`, `true-false` | H⁺ frei im Wasser; Elektron statt Proton |
| `neutralisation` | `generated` (Koeffizient), `matching` (Säure + Lauge ↔ Salz), `single-choice`, `multiple-choice` | Salz verschwindet; immer pH 7 |
| `titration` | `generated` (c der Säure; V der Lauge), `multiple-choice` (Umschlag deuten), `ordering` (Ablauf) | Volumenverhältnis statt Stoffmengen; 1:1 auch bei H₂SO₄ |

- Regel des Epics: Generatoren liefern `naiv(task)`; ein Test über 67 Seeds: naiver Löser in ≥ 70 % falsch, keine
  feste Antwort in > 30 % richtig. Komponenten: in `<Name>.ts`/`.test.ts`. `generated`-Blöcke: `tests/naiv.test.ts` (guess).
- Zahlenfelder lesen Komma, „+6“, „−2“ und Einheit; beim ersten Test prüfen.

### Umfang und Abgrenzung

Nicht hier: pH-Wert als Zustand (#424), Ionengitter und Dipole selbst (#422), Lösungswärme (#427), Stoffmenge und molare
Masse selbst (#421). Keine Klassenstufe in Texten, Titel, README, Katalog.

### Offen

- C-01 schaltet laut Steckbrief Szenen selbst. Ob es an `TitrationAnzeige` mitlaufen kann, ist offen (Erweiterung
  oder eigene Szenen darunter); klären, wenn C-01 da ist.

### Recherche (2026-12-23)

Strang `chemie/chemische-reaktion` (Vorgabe Issue). Lernlandkarte `chemie.json`: 4 Bausteine, Richtstufe 9-10,
`practisedBy` leer; Status der Karte: `draft`. Kapitel 1: `salze-loesen`, `konzentration-von-loesungen`; Kapitel 2:
`saeure-base-reaktion`, `neutralisation`.

Lehrpläne (nur Orientierung, die Karte gibt die Reihenfolge):
- Geprüft, KMK Bildungsstandards Chemie MSA, i. d. F. 13.06.2024: S 2.8 Donator-Akzeptor-Vorgänge auf Teilchenebene,
  S 3.2 stöchiometrisch korrekt. https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/2024/2024_06_13-WeBiS_Chemie_MSA.pdf
- Geprüft, Bayern LehrplanPLUS Gymnasium NTG: 9: Hydratation und Energie beim Lösen; 10: Protonenübergang,
  Neutralisation als Übergang zwischen Oxonium- und Hydroxid-Ionen, Stoffmengenkonzentration berechnen und Lösungen
  herstellen, Titration (auch mehrprotonige Säuren, ohne Titrationskurven), Indikatoren.
  https://www.lehrplanplus.bayern.de/fachlehrplan/gymnasium/9/chemie/ch-ntg und …/10/chemie/ch-ntg
- Geprüft, Hessen Kerncurriculum Gymnasium: nur allgemein (Säuren, Laugen, Salze, Neutralisation,
  Donator-Akzeptor). https://kultus.hessen.de/sites/kultus.hessen.de/files/2021-06/kerncurriculum_chemie_gymnasium-1.pdf
- Heute nicht geprüft, NRW Kernlehrplan 2019 (Server brach ab). Frühere Lektüre: lernapps/apps
  `.vibe/research-chemie.md` (Kartenrecherche). https://lehrplannavigator.nrw.de/system/files/media/document/file/g9_ch_klp_3415_2019_06_23.pdf

Fehlvorstellungen (Fachliteratur):
- Gelesen (Kurzbericht RSC Education über Raviolo u. a., CERP 2021, 22, 486): etwa die Hälfte von 303
  Studienanfängern ohne klaren Begriff von Konzentration; n und M verwechselt; umgekehrte Proportion schwer.
  https://strathprints.strath.ac.uk/78801/7/Scott_EC_2021_What_is_difficult_about_concentration.pdf
- Nur Titeldaten (Crossref) und Suchauszug, Volltext gesperrt (403), also ungeprüft:
  Naah & Sanger, CERP 2012, 13, 186 (beim Lösen: neutrale Atome/Moleküle statt Ionen; „Wasser reagiert mit dem Salz“)
  https://doi.org/10.1039/c2rp00015f · Sheppard, CERP 2006, 7, 32 (Neutralisation und Titration nicht mit der
  Lösung verbunden) https://doi.org/10.1039/b5rp90014j · de Berg, CERP 2012, 13, 8 (Konzentration im Teilchenbild
  schwerer als in Worten) https://doi.org/10.1039/c1rp90056k
- Nur Suchauszug, ungeprüft: NRW-Fortbildung Ionenkonzept (Salz „verschwindet“; löst sich ohne Ionen oder ohne
  Aufbrechen des Gitters) https://www.schulentwicklung.nrw.de/f/upload/fortbildung/Chemie/IonenSalze/Einfuehrung_Ionenkonzept.pdf
- Aus `regeln.md` §3: Salz verschwindet beim Lösen.
- Nicht geöffnet: Barke, Chemiedidaktik (Springer 2006); Kind, Beyond Appearances (RSC).

Sicherheit (Versuche zeigt nur C-02, keine Anleitung zum Nachmachen):
- Versuche mit Säure und Lauge: Schutzbrille im Bild, kein Angebot für zu Hause.
- Geprüft, RiSU (KMK, Stand 21.09.2023): Phenolphthalein Karz. 1B, Tabelle 1 (Lehrkräfte).
  https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/1994/1994_09_09-Sicherheit-im-Unterricht.pdf
- GESTIS selbst nicht lesbar (Seite braucht Skript). Über de.wikipedia, die GESTIS zitiert: Natriumhydroxid fest
  H290 H314; Kupfersulfat-Pentahydrat H302 H318 H410; Bromthymolblau und Natriumchlorid ohne Einstufung.
  https://de.wikipedia.org/wiki/Natriumhydroxid · https://de.wikipedia.org/wiki/Kupfersulfat ·
  https://de.wikipedia.org/wiki/Bromthymolblau · GESTIS: https://gestis.dguv.de/data?name=001270 (NaOH)
- Geprüft, Kupfersulfat-Pentahydrat (Feststoff): H302, H318, H410, also GHS05, GHS07, GHS09; M-Faktor 10.
  https://www.itwreagents.com/download_file/sds/131270/de/sds_131270_de.pdf · harmonisiert (Index 029-023-00-4) laut
  https://pubchem.ncbi.nlm.nih.gov/compound/24463
- Vermutung, Kupfersulfat-**Lösung**: Bei 0,20 mol/L (etwa 5 %) folgen aus den CLP-Gemischregeln H318 (ab 3 %) und
  H410 (M = 10), also GHS05 und GHS09; die Grenzen sind nicht an der Verordnung nachgelesen. Ein Datenblatt für
  0,5 mol/L nennt für das Gemisch nur H411 (GHS09), obwohl sein Bestandteil H318 trägt:
  https://www.lobachemie.com/lab-chemical-msds/MSDS-copper-ii-sulphate-05m05n-standardized-solution-traceable-to-R120B-DE.aspx
  Die Seite zeigt vorsichtshalber GHS05 und GHS09 an jedem Stand des Reglers.
- Geprüft, Natronlauge 0,10 mol/L und Salzsäure 0,10 mol/L: keine Haut- oder Augengefahr im Gemisch. Merck-Datenblätter
  (2015/2016): „nicht als gefährlich eingestuft“
  https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Stabsstellen/ZLCHEM/zl4125-sdb.pdf · …/zl4126-sdb.pdf;
  Winlab: nur H290 (metallkorrosiv, GHS05) https://www.winlab.de/media/pdf/32/2d/47/Natronlauge-0-1N.pdf ·
  https://www.winlab.de/media/pdf/d5/08/22/Salzs-ure-0-1Mol-je-L.pdf
- Vermutung, Salzsäure **0,12** mol/L: wie 0,10 mol/L (etwa 0,44 %); kein Datenblatt für genau diese Konzentration.

Zahlen (nachgerechnet, Atommassen aus `daten/elemente.yaml`):
- M(NaCl) = 58,44 g/mol; M(CuSO₄·5 H₂O) = 249,68 g/mol.
- Ansetzen: 0,20 mol/L · 0,250 L · 58,44 g/mol = 2,922 g ≈ 2,92 g Kochsalz.
- Verdünnen: 100 mL mit 0,50 mol/L auf 0,10 mol/L: auffüllen auf 500 mL.
- Titration: 12,00 mL · 0,10 mol/L = 1,2 mmol; in 10,00 mL Säure: 0,12 mol/L. 1 Tropfen davor/danach (11,95/12,05 mL)
  pH etwa 3,6 / 10,4, also gelb / blau. Salz am Ende: 1,2 mmol · 58,44 = 70 mg NaCl.
- Ladung in der Lupe: H₃O⁺ + Na⁺ = Cl⁻ + OH⁻ in jedem Stand (6/0/6/0, 3/3/6/0, 0/6/6/0, 0/7/6/1).

### Vorwissen, Weg und Umfang

Je Seite nicht geübtes Vorwissen: `aufloesen`: Ionengitter, Dipole, Löslichkeit (recap); `konzentration`,
`loesung-herstellen`: Stoffmenge, molare Masse (recap), L ↔ mL (im Beispiel); `protonen`: Ionen in sauren und
alkalischen Lösungen, Reaktionsgleichung (recap); `neutralisation`, `titration`: nur Seiten dieser App und die recaps.

Weg je Baustein (selbst herleiten, nicht ablesen):
- `salze-loesen`: Ladungen ordnen die Wasser-Moleküle zu, Formel aus dem Bild; fängt „verschwindet“, „schmilzt“,
  „NaCl-Molekül“.
- `konzentration-von-loesungen`: am Regler vergleichen, dann c = n / V; fängt „mehr Stoff = stärker“, mL statt L,
  M mit n verwechselt, Wasser zugeben statt auffüllen.
- `saeure-base-reaktion`: H zählen vorher/nachher (wer gibt, wer nimmt); fängt Elektron statt Proton, H⁺ frei.
- `neutralisation`: Zuschauer-Ionen streichen, Gleichung bauen; fängt „Salz verschwindet“, „1 : 1 auch bei H₂SO₄“
  und „immer neutral“ (nur mit ungleichen Stoffmengen; keine schwachen Säuren).

Umfang: 2 Kapitel, 6 Lernseiten, 2 Wiederholungen; Deutsch und Englisch. Drin: Kochsalz und wenige weitere Salze in
Übungen; starke einprotonige Säuren, H₂SO₄ nur in der Gleichung und Rechnung (Bayern 10 nennt mehrprotonige).
Draußen: pH als Zahl und Zustand (#424), starke/schwache Säuren, Titrationskurven, Lösungswärme (#427),
Gitter und Dipole selbst (#422), Stoffmenge selbst (#421), Fällung.

### Interviewthemen (nichts davon hat der Mensch hier beantwortet; „Answers“ bleibt leer)

| Thema | Stand |
|---|---|
| Ziel, Sprachen | Issue #426, `regeln.md` §2 |
| Lernende | Richtstufe 9-10 laut Issue; Vorwissen aus den `requires` der Karte |
| Vorbild, Schwerpunkt | Didaktik des Issues: Becherglas mit Teilchen-Lupe, virtuelle Titration |
| Hürden | `regeln.md` §3, Literatur oben |
| Inhalt, Umfang | alles aus Quellen von uns; alle 4 Bausteine in Fassung 1 (`regeln.md` §1) |
| Aussehen | vom Archetyp fest |
| Begriffe | `regeln.md` §2 Schreibweisen |
| Finden | Lösen von Salzen, Konzentration mol/L, Neutralisation, Titration (guess) |

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] (skipped: Kein Creator in dieser Session: Auftrag aus Issue #426 und regeln.md, Genehmiger ist der Orchestrator) Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] (skipped: Ziel und Lernende stehen im Issue #426; niemand hat hier interviewt, Answers bleibt dazu leer) Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen, zu Commit 0aa13ee: A (Recherche) ja

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode. fixed by the archetype
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator (session_016NmpwdL7mBYogdz19MLRMM) im Auftrag des Menschen, zu Commit 0aa13ee: B (Plan, Methode, Skizzen) ja, mit den Auflagen 1-5 (Notes: Freigaben und Auflagen)

### Content method

Lernende sehen in jedem Kapitel zuerst den Versuch (C-02), dann die Teilchen, dann die Formel. Jedes Bild trägt die
Marke Stoff, Teilchen oder Formel. Geübt wird nur mit Blöcken; die Komponenten zeigen. Skizzen: `.vibe/sketches/`
(`titration.svg`, `aufloesen.svg`, `konzentration.svg`, `loesung-herstellen.svg`, `seiten.svg`).

Bilder und was Lernende damit tun:
- `TitrationAnzeige`: Du gibst Lauge zu, erst in Schritten von 2 mL, nahe am Ziel tropfenweise. Du beobachtest Farbe
  und Teilchenzahlen und merkst: Bei jeder Kugel Lauge verschwindet ein H₃O⁺, Na⁺ und Cl⁻ bleiben. Am Umschlag liest
  du das Volumen ab und rechnest danach die Konzentration. Das Bild zeigt die Schutzbrille.
- `AufloesenAnzeige`: Du gehst 4 Schritte durch und vergleichst, welche Seite des Wasser-Moleküls zu welchem Ion
  zeigt. Die Zahl der Ionen bleibt gleich: Nichts verschwindet.
- `KonzentrationAnzeige`: Du änderst n und V einzeln und sagst voraus, ob die Farbe dunkler wird. Dabei stehen GHS05,
  GHS09 und „nicht zu Hause, nicht in den Abfluss“.
- Messkolben-Zeichnung (Kochsalz, 2,92 g): Die vier Schritte sind die Vorlage für die Reihenfolge-Übung mit anderen Werten.
- C-01, C-02, C-05, C-06: nur Platz, bis sie kopiert sind.

Muster je Baustein (Kompetenzart, was fest ist, was wechselt, Beispiel, Daten):
- Lösen: „Ion und Wasser zuordnen“ (erklären/zuordnen). Fest: Ion ↔ Seite des Moleküls; wechselt: Salz (KCl, MgCl₂,
  CaCl₂). Beispiel: „Zu K⁺ zeigt …“. Daten: `src/data/salze.yaml`.
- Konzentration: „Rechnen mit Fehlerdiagnose“. Fest: c = n / V, m = c · V · M, Rundung auf 2 Stellen; wechselt: Salz,
  n, V, c. Meldungen: mL nicht umgerechnet, mal statt geteilt, n mit m verwechselt. Daten: `salze.yaml`.
- Säure-Base: „Wer gibt, wer nimmt“. Fest: vor/nach der Übergabe; wechselt: Paar (HCl/H₂O, H₃O⁺/OH⁻, H₂O/NH₃).
- Neutralisation: „Gleichung bauen“. Fest: Säure + Lauge → Salz + Wasser; wechselt: Säure, Lauge, Koeffizient.
  Daten: `src/data/reaktionen.yaml`.
- Titration: „Auswerten“. Fest: n(Säure) = n(Lauge) · Faktor; wechselt: Volumina, c, ein- oder zweiprotonig; `naiv`
  rechnet mit dem Volumenverhältnis und immer 1 : 1.

Je Seite (Einstieg · Wechsel · Belohnung · Anliegen):
- `salze/das-brauchst-du`: „Was liegt im Salzkristall?“ · lesen, prüfen · bereit fürs Lösen · Lösung ansetzen.
- `salze/aufloesen`: „Wo ist das Salz hin?“ · Versuch, Bild, zuordnen · du erklärst es mit Ionen · Was schwimmt in
  unserer Lösung?
- `salze/konzentration`: „Welche blaue Lösung enthält mehr in jedem Liter?“ · regeln, rechnen, zuordnen · du liest
  Farbe und Zahl · Wie stark soll unsere Lösung sein?
- `salze/loesung-herstellen`: „Wie viel wiegst du ab?“ · Zeichnung, rechnen, ordnen · deine Ansetz-Anleitung;
  Rückblick · Die Lösung steht im Regal.
- `saeure-base/das-brauchst-du`: „Welches Ion macht eine Lösung sauer?“ · wie oben · bereit · unbekannte Säure.
- `saeure-base/protonen`: „Wer gibt etwas ab?“ · Versuch, Übergabe, zuordnen · du erkennst Geber und Nehmer · Was
  passiert, wenn Lauge dazukommt?
- `saeure-base/neutralisation`: „Was bleibt nach dem Eindampfen?“ · Versuch, Gleichung, Übung · du schreibst die
  Gleichung · Wie viel Lauge braucht unsere Säure?
- `saeure-base/titration`: „Wann genau hörst du auf?“ · zugeben, ablesen, rechnen · du bestimmst die Konzentration;
  Rückblick · Anliegen gelöst.

Was die App nicht kann: kein echtes Experimentieren, kein freies Schreiben von Gleichungen oder Erklärungen (nur
Auswahl, Zuordnen, Zahlen); Teilchenbilder sind Modelle ohne Maßstab; die vielen Wasser-Moleküle fehlen in der
Titration; vier Bilder bleiben leer, bis die fremden Komponenten da sind.

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Pattern page `saeure-base/titration` with `TitrationAnzeige` (component, logic, test, nojs), app.yaml, chapter saeure-base and 4 exercises: shows burette, indicator colour, particle counts, slots C-01 and C-05 (sketch titration.svg).
<!-- tasks: pattern (1 added): the one page or screen that is the pattern for the others -->
- [x] (skipped: Fachprüfung allein der Musterseite nicht belegt; Schlussprüfung 2 prüft alle Seiten fachlich) Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [ ] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] Chapter salze: page `salze/aufloesen` with `AufloesenAnzeige` and 4 exercises: shows how water pulls ions out of the crystal, slots C-02 and C-01.
- [ ] Page `salze/konzentration` with `KonzentrationAnzeige` and 4 exercises: shows colour and c = n / V for sliders n and V.
- [ ] Page `salze/loesung-herstellen` with the volumetric flask drawing and 4 exercises: shows making and diluting a solution; chapter look back.
- [ ] Page `saeure-base/protonen` with 4 exercises: shows proton donor and acceptor, slots C-02, C-06 and C-01.
- [ ] Page `saeure-base/neutralisation` with 4 exercises: shows the equation and the dissolved salt, slots C-02 and C-05.
- [ ] Both recap pages `das-brauchst-du` with at most 2 exercises each: repeats the prerequisites of each chapter.
- [ ] Test `tests/naiv.test.ts` over 67 seeds for all generators: shows that the naive solver fails in at least 70 %.
- [ ] Schlussprüfung 1 vor dem PR (nach allen anderen Prüfungen): ein neuer Agent ohne Vorwissen als Kind der Zielstufe, alle Seiten auf Deutsch und Englisch; Funde beheben, Ergebnis unter Notes und im PR.
- [ ] Schlussprüfung 2 vor dem PR: ein neuer Agent ohne Vorwissen prüft Chemie, Sicherheit und Bildrechte; Funde beheben, Unbelegtes im PR nennen.
<!-- tasks: pages (9 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

Code gebaut, Explore und Plan vom Orchestrator genehmigt. Offen: zwei Schlussprüfungen, PR. Nicht veröffentlicht.

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

Keine; es gab keinen Creator, nur den Orchestrator.

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

Mit „(guess)“ markiert unter „Key decisions“ und „Recherche“. Die Aufgabenliste kann gestrichene und später fällige
Aufgaben nicht überspringen: Nach den Schlussprüfungen stehen Leitfaden, `check`, Ansehen der Seiten und
Selbsteinschätzung noch offen, obwohl sie erledigt sind (Stand 2026-12-23).

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
