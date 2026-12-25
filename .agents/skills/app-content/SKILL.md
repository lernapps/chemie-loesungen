---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Stand: alle 6 Lernseiten und 2 Wiederholungen gebaut, je Kapitel eine Selbsteinschätzung. Plan mit Recherche und
Auflagen: `.vibe/plans/01-chemie-loesungen.md`. Vorgaben: `git show origin/vorgaben:konzepte/epic/regeln.md` (samt
Nachträgen) und `…:konzepte/epic/issues/426.md` (Branch nie mergen).

## Curriculum

Lernlandkarte Chemie, Strang `chemie/chemische-reaktion`, Richtstufe 9-10; keine Klassenstufe in Texten, Titel, README.
Orientierung: KMK Bildungsstandards Chemie MSA (13.06.2024), LehrplanPLUS Bayern Gymnasium 9/10, Kerncurriculum
Hessen (Adressen im Plan). NRW ungeprüft. Kein Material eines Creators.

## Competencies

- Kapitel `salze` („Salze lösen sich“):
  - `salze-loesen`: Ich kann das Lösen eines Salzes in Wasser als Vorgang mit Ionen beschreiben. `salze/aufloesen`:
    `ion-wasser`, `calciumchlorid`, `masse`, `benzin`, `eindampfen`.
  - `konzentration-von-loesungen`: Ich kann die Konzentration berechnen und eine Lösung bestimmter Konzentration
    herstellen. `salze/konzentration`: `welches-glas` (Einstieg), `abgiessen`, `aenderung-wirkung`,
    `konzentration-berechnen`, `stoffmenge-berechnen`. `salze/loesung-herstellen`: `ueber-den-strich`,
    `verduennen-schritte`, `entnahme-volumen` (Umkehrung nach V), `verduennen-volumen`, `einwaage`,
    `ansetzen-und-verduennen` (schwerer Schluss des Kapitels).
- Kapitel `saeure-base` („Säure trifft Lauge“):
  - `saeure-base-reaktion`: Ich kann eine Säure-Base-Reaktion als Übertragung von Protonen beschreiben.
    `saeure-base/protonen`: `freies-proton`, `brom-base`, `ammoniak-rollen`, `schwefel-rest`, `uebergang-erkennen`.
  - `neutralisation`: Ich kann eine Neutralisation mit einer Reaktionsgleichung beschreiben.
    `saeure-base/neutralisation`: `salz-zuordnen`, `was-reagiert`, `laugen-bedarf`, `eindampfen`, `ungleiche-mengen`.
    `saeure-base/titration` (Musterseite): `ionen-verlauf`, `teilchen-verlauf`, `umschlag`, `immer-neutral`,
    `probe`, `saeure-konzentration`, `schwefelsaeure-volumen`.
- Wiederholungen (`recap`, nur ein `self-test`, keine Übungs-IDs, keine Glossarblöcke): `salze/das-brauchst-du`
  (`ionengitter`, `partialladungen-und-dipole`, `loeslichkeit`, `stoffmenge-und-molare-masse`),
  `saeure-base/das-brauchst-du` (`ionen-in-sauren-und-alkalischen-loesungen`, `reaktionsgleichung-aufstellen`).
- Selbsteinschätzung (`selfAssessment` in `chapter.yaml`): je Kapitel 2 Schritte, je Lernseite 2 Übungen, `loesung-herstellen` 3.

## Content structure

- Jedes Kapitel beginnt mit einem Versuch (Beobachten vor Erklären), dann Teilchen, dann Formel.
- Lernseite: Einstiegsaufgabe vor der Erklärung, Abschnitte mit gleichen IDs, letzter Abschnitt `uebung` mit
  mindestens 4 gemischten Übungen, vom Wiedererkennen zum Anwenden. Jedes Kapitel und jede Seite beginnt einfach (nicht
  trivial) und endet schwieriger; die letzte Übung des Kapitels hat mehrere Schritte.
- Anliegen: eine Lösung ansetzen; eine unbekannte Säure bestimmen. Keine erfundenen Figuren. Kapitelende: Rückblick.
- Einstiege holen ab (`git show origin/vorgaben:konzepte/epic/einstieg.md`): Welt, Rolle, Ding, Frage; kein
  Vermutungsergebnis, Gefahrenhinweise beim Versuch. Ein Gedanke je Satz, höchstens etwa 15 Wörter; neue Wörter im
  eigenen Satz erklären, höchstens zwei. Erste Lernseite (`salze/aufloesen`) 3 bis 5 Sätze, sonst 1 bis 2 und die Frage (mehr nur, um ein nötiges Wort einzuführen); `recap`
  ohne Welt und Rolle. „Stell dir vor“ nur auf der ersten Lernseite.
  Kein Kehrvers: jede Seite beginnt anders, mit ihrem Ding oder Vorgang; Alltagsdinge brauchen kein Labor. Ausnahme:
  die erste Lernseite beginnt mit dem Labor. App-`intro` und Seitenbeschreibungen: kurze Sätze, sagen, was man tut,
  verraten kein Ergebnis.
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
| `salze/aufloesen` | Lösung, Ion, Ionengitter, Dipol, Hydrathülle |
| `salze/konzentration` | Konzentration |
| `salze/loesung-herstellen` | Messkolben, Verdünnen |
| `saeure-base/protonen` | Indikator, Oxonium-Ion, Proton, Säure und Base, Säure-Base-Reaktion, Hydroxid-Ion |
| `saeure-base/neutralisation` | Neutralisation, Salz |
| `saeure-base/titration` | Titration, Bürette |

- Daten: `src/data/salze.yaml` (`konzentration`, `loesung-herstellen`; `name`, `formel`, `masse`, `kation`,
  `kationName`, `kationenJeFormel`, `anion`, `anionName`, `anionenJeFormel`), `saeuren.yaml` und `laugen.yaml`
  (`neutralisation`), `indikatoren.yaml` (pH-Skala, Quellen in `docs/quellen.md`). Jede Datei muss benutzt bleiben.
- Kopierte Komponenten (Herkunft im Dateikopf, nicht inhaltlich ändern): Einbindung in `.vibe/komponenten-stand.md`.

## Exercise patterns

Vorbild für den Aufbau: `src/saeure-base/titration.yaml` (Abschnitte `versuch`, `rechnen`, `uebung`).

| Muster | Baustein | Form | fest / wechselt | Beispiel, Daten |
|---|---|---|---|---|
| Ion und Wasser zuordnen | `salze-loesen` | `matching`, `multiple-choice`, `single-choice`, `ordering` | Ion ↔ Seite des Moleküls / Salz | `aufloesen#ion-wasser` |
| Rechnen mit Fehlerdiagnose | `konzentration-von-loesungen` | `generated`, `true-false`, `matching` | c = n / V, m = c · V · M / Salz, n, V, c | `loesung-herstellen#einwaage`, `salze.yaml` |
| Wer gibt, wer nimmt | `saeure-base-reaktion` | `single-choice`, `matching`, `multiple-choice`, `true-false` | Protonenabgabe / Teilchenpaar | `protonen#ammoniak-rollen` |
| Gleichung bauen | `neutralisation` | `generated`, `matching`, `single-choice`, `multiple-choice` | Säure + Lauge → Salz + Wasser / Stoffe, Koeffizient | `neutralisation#laugen-bedarf`, `saeuren.yaml`, `laugen.yaml` |
| Auswerten (Titration) | `neutralisation` | `generated`, `number`, `multiple-choice`, `ordering` | n(Säure) = n(Lauge) · Faktor / Volumina, c, Wertigkeit | `titration#saeure-konzentration` |

- Fehlvorstellungen sind die Ablenker; Rückmeldungen nennen Fehler und Weg, nie das Ergebnis.
- Je Generator ein `naiv(task)` in `test/naiv.test.ts`; Test über 67 Seeds: naiver Löser in ≥ 70 % falsch, keine feste Antwort in
  > 30 % richtig. `ordering` ohne Zahlen; richtige Option an wechselnden Stellen.
- „Neutralisation ergibt immer pH 7“ nur mit ungleichen Stoffmengen widerlegen. Keine schwachen Säuren.

## Figures

- Jedes Bild trägt die Marke Stoff, Teilchen oder Formel; Modelle ohne Maßstab. Skizzen: `.vibe/sketches/`.
- Eigene Komponenten: `TitrationAnzeige`, `AufloesenAnzeige`, `KonzentrationAnzeige`; Zeichnung
  `src/images/messkolben.svg`. Kopiert, nie nachbauen: C-01 `TeilchenAnzeige`, C-02 `VersuchAnzeige`, C-05
  `PhSkalaAnzeige`, C-06 `UebergabeAnzeige`.
- `titration`: 10,00 mL Salzsäure, Natronlauge 0,10 mol/L, Umschlag bei 12,40 mL (nur mit Tropfen erreichbar; Säure 0,124 mol/L), Bromthymolblau (kein
  Phenolphthalein), 1 Kugel = 0,2 mmol (die Seite nennt den Wert nicht, sonst verrät die Lupe `probe`). Schutzbrille zeigen (`daten/piktogramme/schutzbrille.svg`, Nachweis dort);
  nicht für zu Hause anbieten.
- `loesung-herstellen`: **Kochsalz**, 0,20 mol/L, 250 mL, 2,92 g.
- `konzentration`: Kupfersulfat **nur hier** am Regler, immer mit GHS05, GHS09 und „nicht zu Hause, nicht in den
  Abfluss“. n 0,02–0,10 mol, V 100–500 mL.
  Die Formelzeile ist zugeklappt, die Definition steht hinter dem Regler: erst vermuten, dann Formel.
- Versuche für zu Hause nur, wenn harmlos; gefährliche ohne Mengen und Anleitung.
- Selbst gezeichnet (SVG) oder frei lizenziert mit Nachweis. Alt-Text und Unterschrift in de und en.

## Sources

Adressen im Plan unter „Recherche“. Stoffwerte aus `daten/stoffe.yaml` vor der Nutzung prüfen; Gefahren nach GESTIS
(hier nicht lesbar, deshalb Datenblätter).

- Belegt: Kupfersulfat-Pentahydrat als Feststoff H302, H318, H410. Natronlauge und Salzsäure je 0,10 mol/L: keine
  Haut- oder Augengefahr (Datenblätter; teils H290).
- Unbelegt, im PR nennen: Einstufung der Kupfersulfat-Lösung (nur aus CLP-Gemischregeln abgeleitet, ein Datenblatt
  für 0,5 mol/L weicht ab) und der Salzsäure 0,124 mol/L (von 0,10 mol/L übertragen).

## Adding a chapter or round

1. Baustein in der Lernlandkarte lesen (nicht ändern), Seite im Plan eintragen.
2. `src/<kapitel>/chapter.yaml` und `src/<kapitel>/<seite>.yaml`, Kapitel in `src/app.yaml`; Vorwissen als `recap`.
3. Übungen nach den Mustern oben, Daten in `src/data/`, Komponenten nur `src/components/<Name>.{vue,ts,test.ts}`.
   Neuer Generator: Eintrag in `test/naiv.test.ts`.
4. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
5. Diesen Leitfaden ergänzen; `npx --no -- lernapps check`; Commit auf `work`.
6. Ende: PR `work` → `main`. Nie auf `main` pushen, nichts veröffentlichen, kein Katalogeintrag.

## Rules learned from mistakes

- Zahlen- und Generator-Felder brauchen `unit` (de, en), sonst wird „15 mL“ nicht gelesen (Prüfung der Musterseite).
- Keine Aufgabe, deren Antwort im Bild oder Simulationstext steht (Prüfung der Musterseite).
- `explainer-text-load`: Erklärungen richtiger Antworten auf einen Satz, nichts wiederholen, was das Bild sagt.
- Zuordnungen und Reihenfolgen dürfen nicht über Signalwörter oder gleiche Elementzeichen lösbar sein; Rechenaufgaben
  nicht durch reines Addieren der genannten Zahlen (Prüfung als Kind).
- Inline-Formeln `$…$` nie über zwei Zeilen: sonst steht roher LaTeX-Text auf der Seite (Prüfung als Kind).
