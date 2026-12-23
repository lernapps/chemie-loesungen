---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Stand: Gerüst steht, jede Seite ist noch ein Platzhalter. Beim Bauen ersetzt jede
Seite hier „geplant“ durch Datei und Übungs-IDs. Plan mit Recherche und Auflagen: `.vibe/plans/01-chemie-loesungen.md`.
Vorgaben: `git show origin/vorgaben:konzepte/epic/regeln.md` und `…:konzepte/epic/issues/426.md` (Branch nie mergen).

## Curriculum

Lernlandkarte Chemie, Strang `chemie/chemische-reaktion`, Richtstufe 9-10; keine Klassenstufe in Texten, Titel, README.
Orientierung: KMK Bildungsstandards Chemie MSA (13.06.2024), LehrplanPLUS Bayern Gymnasium 9/10, Kerncurriculum
Hessen (Adressen im Plan). NRW ungeprüft. Kein Material eines Creators.

## Competencies

- Kapitel `salze` („Salze lösen sich“):
  - `salze-loesen`: Ich kann das Lösen eines Salzes in Wasser als Vorgang mit Ionen beschreiben. `salze/aufloesen`
    (geplant).
  - `konzentration-von-loesungen`: Ich kann die Konzentration berechnen und eine Lösung bestimmter Konzentration
    herstellen. `salze/konzentration`, `salze/loesung-herstellen` (geplant).
- Kapitel `saeure-base` („Säure trifft Lauge“):
  - `saeure-base-reaktion`: Ich kann eine Säure-Base-Reaktion als Übertragung von Protonen beschreiben.
    `saeure-base/protonen` (geplant).
  - `neutralisation`: Ich kann eine Neutralisation mit einer Reaktionsgleichung beschreiben.
    `saeure-base/neutralisation` (geplant),
    `saeure-base/titration` (Musterseite: `ionen-verlauf`, `teilchen-verlauf`, `umschlag`, `probe`,
    `saeure-konzentration`, `schwefelsaeure-volumen`, `immer-neutral`).
- Wiederholungen (`recap`, höchstens 2 Übungen): `salze/das-brauchst-du` (`ionengitter`,
  `partialladungen-und-dipole`, `loeslichkeit`, `stoffmenge-und-molare-masse`), `saeure-base/das-brauchst-du`
  (`ionen-in-sauren-und-alkalischen-loesungen`, `reaktionsgleichung-aufstellen`).

## Content structure

- Jedes Kapitel beginnt mit einem Versuch (Beobachten vor Erklären), dann Teilchen, dann Formel.
- Lernseite: Einstiegsaufgabe vor der Erklärung, Abschnitte mit gleichen IDs, letzter Abschnitt `uebung` mit
  mindestens 4 gemischten Übungen, vom Wiedererkennen zum Anwenden.
- Anliegen: eine Lösung ansetzen; eine unbekannte Säure bestimmen. Keine erfundenen Figuren. Kapitelende: Rückblick.
- Deutsch ist Ausgangssprache, Englisch vollständig (`{ de: …, en: … }`).

## Terminology

- „du“ / „you“. Kurze Sätze, ein Gedanke je Absatz.
- Kochsalz (Natriumchlorid) beim ersten Mal, danach ein Name. Calcium, Oxid. Oxonium-Ion H₃O⁺ (nicht „H⁺“ als
  Teilchen in Wasser), Hydroxid-Ion OH⁻, alkalisch (Lösung), Base (Teilchen), Ausgangsstoffe und Produkte.
- Konzentration c in mol/L, molare Masse M in g/mol; nicht „Molarität“. „Wasser-Molekül“ für das Teilchen.
- Atommassen aus `daten/elemente.yaml` (Branch `vorgaben`), Rundung in der Aufgabe nennen. Zahlenfelder lesen Komma,
  „+6“, „−2“ und eine Einheit.
- Glossar: Block `definition`, jeder Begriff genau einmal, nur auf der Seite dieser Tabelle. Andere Seiten erklären den
  Begriff beim ersten Vorkommen kurz im Text, ohne Block. `/glossar/` entsteht von selbst.

| Seite | Begriffe im Glossar |
|---|---|
| `salze/das-brauchst-du` | Ion, Ionengitter, Dipol, Stoffmenge, molare Masse, Salz |
| `salze/aufloesen` | Lösung, Hydrathülle |
| `salze/konzentration` | Konzentration |
| `salze/loesung-herstellen` | Messkolben, Verdünnen |
| `saeure-base/das-brauchst-du` | Oxonium-Ion, Hydroxid-Ion, saure Lösung, alkalische Lösung, Ausgangsstoffe (Edukte), Produkte |
| `saeure-base/protonen` | Proton, Säure, Base, Säure-Base-Reaktion, Indikator |
| `saeure-base/neutralisation` | Neutralisation |
| `saeure-base/titration` | Titration |

- Gemeinsame Dateien (`app.yaml`, beide `chapter.yaml`, `src/data/salze.yaml`) ändern Seiten-Agenten nicht.
  `salze.yaml`: `name`, `formel`, `masse`, `kation`, `kationName`, `kationenJeFormel`, `anion`, `anionName`,
  `anionenJeFormel`. Die Platzhalter in `konzentration` (nutzt `salze`) und `neutralisation` (nutzt `indikatoren`)
  zeigen die Einbindung: Beide Datendateien müssen benutzt bleiben, sonst scheitert der Build.
- Fremde Komponenten: Einbindung und Lücken in `.vibe/komponenten-stand.md`.

## Exercise patterns

Gebaut ist nur „Auswerten“ (`src/saeure-base/titration.yaml`, Vorbild für Abschnitte `versuch`, `rechnen`, `uebung`);
die anderen sind geplant.

| Muster | Baustein | Form | fest / wechselt | Daten |
|---|---|---|---|---|
| Ion und Wasser zuordnen | `salze-loesen` | `matching`, `single-choice`, `multiple-choice`, `ordering` | Ion ↔ Seite des Moleküls / Salz | `src/data/salze.yaml` |
| Rechnen mit Fehlerdiagnose | `konzentration-von-loesungen` | `generated`, `true-false`, `matching` | c = n / V, m = c · V · M, 2 Stellen / Salz, n, V, c | `salze.yaml` |
| Wer gibt, wer nimmt | `saeure-base-reaktion` | `single-choice`, `matching`, `multiple-choice`, `true-false` | vor/nach der Übergabe / HCl+H₂O, H₃O⁺+OH⁻, HCl+NH₃ | keine |
| Gleichung bauen | `neutralisation` | `generated`, `matching`, `single-choice`, `multiple-choice` | Säure + Lauge → Salz + Wasser / Stoffe, Koeffizient | `src/data/reaktionen.yaml` |
| Auswerten (Titration) | `neutralisation` | `generated`, `multiple-choice`, `ordering` | n(Säure) = n(Lauge) · Faktor / Volumina, c, Wertigkeit | im Generator |

- Fehlvorstellungen sind die Ablenker; Rückmeldungen nennen Fehler und Weg, nie das Ergebnis.
- Generatoren exportieren `naiv(task)` (in `test/naiv.test.ts`, je Generator ein Eintrag); Test über 67 Seeds: naiver Löser in ≥ 70 % falsch, keine feste Antwort in
  > 30 % richtig. `ordering` ohne Zahlen; richtige Option an wechselnden Stellen.
- „Neutralisation ergibt immer pH 7“ nur mit ungleichen Stoffmengen widerlegen. Keine schwachen Säuren.

## Figures

- Jedes Bild trägt die Marke Stoff, Teilchen oder Formel; Modelle ohne Maßstab. Skizzen: `.vibe/sketches/`.
- Eigene Komponenten (geplant): `TitrationAnzeige`, `AufloesenAnzeige`, `KonzentrationAnzeige`; Zeichnung Messkolben
  (`src/images/`). Fremd, nie nachbauen, Platz bleibt leer: C-01, C-02, C-05, C-06.
- `titration`: 10,00 mL Salzsäure, Natronlauge 0,10 mol/L, Umschlag bei 12,00 mL, Bromthymolblau (kein
  Phenolphthalein), 1 Kugel = 0,2 mmol (die Seite nennt den Wert nicht, sonst verrät die Lupe `probe`). Schutzbrille zeigen (`daten/piktogramme/schutzbrille.svg`, Nachweis dort);
  nicht für zu Hause anbieten.
- `loesung-herstellen`: **Kochsalz**, 0,20 mol/L, 250 mL, 2,92 g.
- `konzentration`: Kupfersulfat **nur hier** am Regler, immer mit GHS05, GHS09 und „nicht zu Hause, nicht in den
  Abfluss“. n 0,02–0,10 mol, V 100–500 mL.
- Versuche für zu Hause nur, wenn harmlos; gefährliche ohne Mengen und Anleitung.
- Selbst gezeichnet (SVG) oder frei lizenziert mit Nachweis. Alt-Text und Unterschrift in de und en.

## Sources

Adressen im Plan unter „Recherche“. Stoffwerte aus `daten/stoffe.yaml` vor der Nutzung prüfen; Gefahren nach GESTIS
(hier nicht lesbar, deshalb Datenblätter).

- Belegt: Kupfersulfat-Pentahydrat als Feststoff H302, H318, H410. Natronlauge und Salzsäure je 0,10 mol/L: keine
  Haut- oder Augengefahr (Datenblätter; teils H290).
- Unbelegt, im PR nennen: Einstufung der Kupfersulfat-Lösung (nur aus CLP-Gemischregeln abgeleitet, ein Datenblatt
  für 0,5 mol/L weicht ab) und der Salzsäure 0,12 mol/L (von 0,10 mol/L übertragen).

## Adding a chapter or round

1. Baustein in der Lernlandkarte lesen (nicht ändern), Seite im Plan eintragen.
2. `src/<kapitel>/chapter.yaml` und `src/<kapitel>/<seite>.yaml`, Kapitel in `src/app.yaml`; Vorwissen als `recap`.
3. Übungen nach den Mustern oben, Daten in `src/data/`, Komponenten nur `src/components/<Name>.{vue,ts,test.ts}`.
4. Diesen Leitfaden ergänzen; `npx --no -- lernapps check`; Commit auf `work`.
5. Ende: PR `work` → `main`. Nie auf `main` pushen, nichts veröffentlichen, kein Katalogeintrag.

## Rules learned from mistakes

- Zahlen- und Generator-Felder brauchen `unit` (de, en), sonst wird „15 mL“ nicht gelesen (Prüfung der Musterseite).
- Keine Aufgabe, deren Antwort im Bild oder Simulationstext steht (Prüfung der Musterseite).
