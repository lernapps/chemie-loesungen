# Prüfung der Lernbarkeit (Regeln, Nachtrag 3)

Stand: `origin/work` bei `7f74066`, 2026-12-23. Prüfer: neuer Agent (Modell Fable 5.2), an der App nicht beteiligt.
Auftrag: `konzepte/epic/lernpruefung.md` (Branch `vorgaben`). Geprüft und berichtet, **nichts geändert**.
Der Auftrag nennt als Ablage `.vibe/lernpruefung.md`; die Session hat diesen Pfad vorgegeben.

Vorgehen: App mit `vp dev` gestartet, alle 8 Seiten in Chromium (Playwright) in der Reihenfolge des Inhalts gelesen
(1280 px, Deutsch; Englisch und 360 px als Textabzug). Jede Übung einmal richtig und einmal typisch falsch beantwortet,
erzeugte Aufgaben je dreimal mit zwei Fehlern, beide Versuche und alle Schrittfolgen durchgeklickt, die Titration zu
früh, genau und zu spät gestoppt. Erst danach die YAML-Dateien gelesen.

## Urteil

**Lernbar, mit zwei Auflagen vor dem Merge.** Texte, Teilchenbilder, Ablenker und Rückmeldungen sind durchweg gut:
Die Ablenker sind die Fehlvorstellungen aus Abschnitt 3 der Regeln, keine Rückmeldung verrät das Ergebnis, keine
Übung ist ohne die Seite lösbar. Schwach ist die Dramaturgie: Kapitel 1 hat keinen schwierigen Schluss, und vier von
sechs Lernseiten haben keine Aufgabe und keine Vorhersage vor der Erklärung.

| Kapitel | Urteil |
|---|---|
| 1 Salze lösen sich | Inhalt und Sprache gut. Übungen steigen nicht an: Die schwerste Aufgabe (`einwaage`) steht am Anfang der letzten Seite, das Kapitel endet mit leichten Auswahlaufgaben. **Auflage 1.** |
| 2 Säure trifft Lauge | Bestes Kapitel; die Titration trägt. Schwierige Aufgaben stehen am Ende, nur die allerletzte ist leicht. `neutralisation` erklärt vor dem Versuch. **Auflage 2.** |

## Tabelle 1: Lernziel, erklärt, geübt

iCan-Sätze aus `https://lernapps.net/apps/map/chemie.json` (heute gelesen).

| Lernziel (iCan) | wo erklärt | wo geübt | Lücke |
|---|---|---|---|
| `salze-loesen`: Lösen eines Salzes als Vorgang mit Ionen beschreiben | `salze/aufloesen`: Versuch Leitfähigkeit, Teilchenbild in 4 Schritten, MgCl₂, Lösungsgleichung | `ion-wasser`, `calciumchlorid`, `masse`, `benzin`, `eindampfen` | keine |
| `konzentration-von-loesungen`: Konzentration berechnen | `salze/konzentration`: Definition, Regler, Beispiel | `welches-glas`, `abgiessen`, `aenderung-wirkung`, `konzentration-berechnen`, `stoffmenge-berechnen` | Umkehrung nach V wird nirgends geübt |
| … und eine Lösung bestimmter Konzentration herstellen | `salze/loesung-herstellen`: Einwaage, Messkolben, Verdünnen | `einwaage`, `ueber-den-strich`, `teilprobe`, `verduennen-volumen`, `verduennen-schritte` | M wird erklärt (Addieren), in `einwaage` aber vorgegeben: erklärt, nicht geübt (vertretbar, gehört zu #421) |
| `saeure-base-reaktion`: als Übertragung von Protonen beschreiben | `saeure-base/protonen`: Versuch, Übergabe HCl → H₂O und H₃O⁺ → OH⁻ | `brom-base`, `ammoniak-rollen`, `schwefel-rest`, `uebergang-erkennen`, `freies-proton` | `uebergang-erkennen` verlangt „e⁻“, das die App nie erklärt |
| `neutralisation`: mit einer Reaktionsgleichung beschreiben | `saeure-base/neutralisation`: Versuch, Teilchen, Gleichung, Tabelle, pH-Regler | `salz-zuordnen`, `was-reagiert`, `laugen-bedarf`, `eindampfen`, `ungleiche-mengen` | Gleichung wird nur ausgewählt oder um einen Koeffizienten ergänzt, nie selbst aufgestellt. Dass H₂SO₄ zwei Protonen abgibt, steht erst auf der Folgeseite, wird hier aber verlangt (`laugen-bedarf`, `salz-zuordnen`). „Kalilauge“ (`ungleiche-mengen`) steht nur in der überspringbaren Wiederholung |
| (dasselbe, Anwendung) | `saeure-base/titration`: Titration, Rechnung in drei Schritten, Schwefelsäure | `ionen-verlauf`, `teilchen-verlauf`, `umschlag`, `probe`, `saeure-konzentration`, `schwefelsaeure-volumen`, `immer-neutral` | Die Seite lehrt mehr als der iCan-Satz (Konzentration bestimmen); das Issue verlangt es so |

Erklärt, aber nicht gebraucht: die Zeile „Rotkohlsaft“ der pH-Skala auf `neutralisation`.

## Tabelle 2: Schwierigkeit in der Reihenfolge der App

| # | Übung | Stufe | Begründung |
|---|---|---|---|
| | **Kapitel 1** | | |
| 1 | `aufloesen#ion-wasser` | leicht | Regel O → Kation, H → Anion auf zwei neue Salze anwenden; die Ladung steht in der Option |
| 2 | `aufloesen#calciumchlorid` | leicht | vier Aussagen prüfen, zwei davon Fehlvorstellungen (Moleküle, Schmelzen) |
| 3 | `aufloesen#masse` | mittel | Begründung wählen, Ergebnis ist gegeben; alle Ablenker glaubhaft |
| 4 | `aufloesen#benzin` | mittel | neue Lage (anderes Lösungsmittel), Erklärung übertragen |
| 5 | `aufloesen#eindampfen` | leicht | Anfang und Ende ergeben sich aus dem Alltag, offen bleiben nur zwei fast gleiche Schritte |
| 6 | `konzentration#welches-glas` | leicht | Einstieg vor der Erklärung, Vergleich über Hochrechnen |
| 7 | `konzentration#abgiessen` | leicht | wahr/falsch, ein Gedanke |
| 8 | `konzentration#aenderung-wirkung` | mittel | vier Fälle proportional durchdenken; vier verschiedene Antworten, die letzte ergibt sich durch Ausschluss |
| 9 | `konzentration#konzentration-berechnen` | mittel | ein Schritt mit Umrechnung mL → L |
| 10 | `konzentration#stoffmenge-berechnen` | mittel | Umkehrung, ein Schritt mit Umrechnung |
| 11 | `loesung-herstellen#einwaage` | **schwer** | zwei Schritte, drei Größen, Rundung: die schwerste Aufgabe des Kapitels |
| 12 | `loesung-herstellen#ueber-den-strich` | mittel | Entscheiden mit Begründung |
| 13 | `loesung-herstellen#teilprobe` | leicht | wahr/falsch, derselbe Gedanke wie Nr. 7 |
| 14 | `loesung-herstellen#verduennen-volumen` | mittel | ein Schritt nach der Formel aus dem Beispiel |
| 15 | `loesung-herstellen#verduennen-schritte` | leicht bis mittel | Vorgehen wählen; zwei Ablenker fallen durch Nachzählen sofort weg |
| | **Kapitel 2** | | |
| 16 | `protonen#brom-base` | leicht | das Beispiel HCl mit Br statt Cl, drei Optionen |
| 17 | `protonen#ammoniak-rollen` | mittel | neue Lage ohne Wasser, vier Rollen |
| 18 | `protonen#schwefel-rest` | mittel | Atom- und Ladungsbilanz selbst führen |
| 19 | `protonen#uebergang-erkennen` | mittel | vier Vorgänge unterscheiden, darunter Lösen und Elektronenabgabe |
| 20 | `protonen#freies-proton` | leicht (Merken) | der Satz steht fast wörtlich in der Definition „Proton“ |
| 21 | `neutralisation#salz-zuordnen` | mittel | vier Salzformeln über Ladungen prüfen |
| 22 | `neutralisation#was-reagiert` | mittel | Gleichung mit Ca(OH)₂ ausgleichen und prüfen |
| 23 | `neutralisation#laugen-bedarf` | mittel | Protonen und OH⁻ zählen, wechselnde Stoffe |
| 24 | `neutralisation#eindampfen` | leicht bis mittel | Weg der Ionen verfolgen, neues Salz |
| 25 | `neutralisation#ungleiche-mengen` | mittel | Stoffmengen vergleichen, Farbe vorhersagen |
| 26 | `titration#ionen-verlauf` | leicht (Ablesen) | die Lupe zeigt die Antwort, der Tipp schickt dorthin |
| 27 | `titration#teilchen-verlauf` | mittel | vier Zustände in eine Folge bringen |
| 28 | `titration#umschlag` | mittel bis schwer | zwei Gläser vergleichen, Schluss von der Lauge auf Säure und Salz |
| 29 | `titration#probe` | mittel | selbst messen, dann zwei Schritte |
| 30 | `titration#saeure-konzentration` | mittel | zwei Schritte, neue Werte |
| 31 | `titration#schwefelsaeure-volumen` | **schwer** | Umkehrfrage, Faktor 2 aus der Gleichung, drei Schritte |
| 32 | `titration#immer-neutral` | leicht | wahr/falsch, derselbe Gedanke wie Nr. 25 |

Trivial: keine. Über der Zielstufe: keine. Sprünge: Nr. 10 → 11 (leichte Seite, dann sofort die schwerste Aufgabe).
Ohne schwierigen Schluss: Kapitel 1.

## Funde

### Muss vor dem Merge

**M1 · Kapitel 1 endet ohne schwierige Aufgabe** (Nachtrag 3; `explainer-exercise-progression`)
- Datei: `src/salze/loesung-herstellen.yaml`, Abschnitt `uebung`.
- Beleg: Reihenfolge schwer, mittel, leicht, mittel, leicht bis mittel (Tabelle 2, Nr. 11 bis 15). Die letzte Übung
  des Kapitels ist eine Auswahl, bei der „100 mL Wasser … dann 20 mL dazu“ und „20 mL … 100 mL Wasser dazu“ durch
  Addieren wegfallen. Keine Aufgabe verbindet Einwaage und Verdünnen oder kehrt eine Frage um.
- Vorschlag: `einwaage` hinter `ueber-den-strich` und `teilprobe` stellen. Als Schluss eine Aufgabe mit mehreren
  Schritten ergänzen, zum Beispiel `generated`: „Du löst m g {{Salz}} (M gegeben) und füllst auf V mL auf. Davon
  verdünnst du v₁ mL auf v₂ mL. Welche Konzentration hat die verdünnte Lösung?“ mit den Fehlern „ohne Verdünnen“,
  „mL statt L“, „mit M multipliziert“. Oder die Umkehrfrage „Wie viele mL der Lösung mit 1,0 mol/L brauchst du für
  250 mL mit 0,20 mol/L?“ mit Begründung. Neuer Generator braucht `naiv(task)` in `test/naiv.test.ts`.

**M2 · `neutralisation` erklärt vor dem Versuch** (Regeln, Abschnitt 3 „Beobachten vor Erklären“)
- Datei: `src/saeure-base/neutralisation.yaml`, Block `definition` „Neutralisation“ direkt unter der Einleitung.
- Beleg: Die Einleitung fragt „Doch ist es dann nur noch Wasser?“, und der nächste Block antwortet auf Teilchenebene:
  „Bei einer Neutralisation geben Oxonium-Ionen H₃O⁺ je ein Proton an Hydroxid-Ionen OH⁻. Aus beiden wird Wasser.“
  Erst danach kommt der Versuch. Das Modell steht vor der Beobachtung, und die Frage ist beantwortet, bevor jemand
  etwas gesehen hat.
- Vorschlag: den Block in den Abschnitt `teilchen` verschieben, hinter das Vorher-Nachher-Bild.

### Kann später

1. **Keine Vorhersage vor Versuch oder Erklärung** auf `aufloesen`, `loesung-herstellen`, `protonen`, `neutralisation`
   (`app-content`: „Einstiegsaufgabe vor der Erklärung“; Skill Design, „Opening“). Nur `konzentration`
   (`welches-glas`, „Sage vorher“) und `titration` (selbst stoppen) lassen vorher handeln. Die Versuche sind
   Klickfolgen; die Fragen der Einleitung („Ist es weg?“) bleiben rhetorisch. Vorschlag je Seite eine kurze
   Auswahl vor dem Versuch: „Leuchtet die Lampe, wenn das Salz gelöst ist?“, „Was liegt nach dem Eindampfen im
   Glas?“, „Gibst du 250 mL Wasser zum Salz?“. Auf `aufloesen` nimmt zudem die Definition „Lösung“ („in so kleinen
   Teilchen … verteilt“) die Antwort auf die Einstiegsfrage vorweg.
2. **Letzte Übung leichter als die davor.** `titration#immer-neutral` (nach `schwefelsaeure-volumen`) und
   `protonen#freies-proton` (Satz steht in der Definition: „Allein schwimmt es nicht im Wasser“). Vorschlag:
   `immer-neutral` vor `probe` stellen; `freies-proton` an den Anfang oder als Begründungsauswahl umbauen.
3. **Derselbe Gedanke zweimal in derselben Form** (`explainer-repetition`): `konzentration#abgiessen` und
   `loesung-herstellen#teilprobe` (Teilprobe ändert c nicht, beide wahr/falsch, beide „stimmt nicht“);
   `neutralisation#ungleiche-mengen` und `titration#immer-neutral`. Vorschlag: `teilprobe` durch die Umkehrung nach V
   ersetzen („In wie viel mL stecken 0,05 mol?“), die bisher fehlt.
4. `titration#ionen-verlauf`: Die Lupe zählt die Ionen mit, der Tipp lautet „Schau in die Teilchen-Lupe“. Das ist
   Ablesen (`app-content`, „Keine Aufgabe, deren Antwort im Bild oder Simulationstext steht“). Als Einstieg tragbar;
   besser eine Vorhersage: „Du hast 6,00 mL zugegeben. Was zeigt die Lupe bei 12,00 mL?“
5. `aufloesen#eindampfen`: erster und letzter Eintrag sind ohne Seite klar, „Die Ionen rücken näher“ und „Na⁺ und Cl⁻
   lagern sich an“ unterscheiden sich kaum. Vorschlag: einen Schritt „Die Hydrathüllen werden kleiner“ aufnehmen.
6. `aufloesen#ion-wasser`: „Vier Teilchenbilder zeigen …“, es gibt aber keine Bilder, nur Text
   (`explainer-text-figure-agree`). Vorschlag: „Vier Beschreibungen …“.
7. Begriffe: `aufloesen#benzin` sagt „Teilladungen“, die Seite „ein wenig negativ (δ−)“, die Wiederholung
   „Partialladungen“. `neutralisation`: „Stärkere Salzsäure“ / „Stronger hydrochloric acid“ meint „konzentriertere“
   und legt die Verwechslung stark/konzentriert an; ebenso „Wie stark ist eine Lösung?“ auf `konzentration`.
   `konzentration`: „Dünne Lösungen“ / „Thin solutions“ besser „verdünnte“ / „dilute“.
8. `aufloesen`: „Ion“, „Ionengitter“ und „Dipol“ stehen fett im Text, die drei Definitionen folgen erst danach als
   Block; drei Kästen hintereinander vor dem Bild.
9. `protonen#uebergang-erkennen`: Option „Na → Na⁺ + e⁻“ nutzt „e⁻“, das hier nie erklärt wird (Stoff von #425).
10. `neutralisation`: Dass H₂SO₄ zwei Protonen abgibt, sagt erst `titration`. Vorschlag: ein Satz bei der Tabelle.
    „Kalilauge“ in `ungleiche-mengen` beim ersten Vorkommen erklären („Kalilauge (Kaliumhydroxid-Lösung)“).
11. `neutralisation`, pH-Skala: Zeile „Rotkohlsaft“ wird weder im Text noch in einer Übung gebraucht (Regeln,
    Abschnitt 4 „Nichts Ungenutztes“).
12. Lösungsschritte der Generatoren nennen das Zwischenergebnis nicht („0,15 mol durch dieses Volumen“, „mit
    0,2 mol/L und 100 mL in Liter“): `explainer-steps-explain` verlangt die Zahlen der Aufgabe.
13. `loesung-herstellen`, Versuch: drei Schritte „Salz, Wasser, klar“ zeigen nichts Neues gegenüber `aufloesen`.
14. Englisch: vollständig, verständlich, Dezimalpunkte richtig, kein deutscher Rest. Holprig: „sit in turns“
    (besser „alternate“), „formed by taking up“ / „left after giving“, „glass“ neben „beaker“ für dasselbe Gefäß.
15. An kopierter Komponente C-06 (nicht hier beheben, in den PR): Im Zustand „nachher“ bleiben die Marken „gibt ab“
    über Cl⁻ und „nimmt auf“ über H₃O⁺ stehen; das liest sich, als gäbe Cl⁻ etwas ab.

## Was gut ist (bleibt so)

- Jede falsche Antwort bekommt einen Hinweis auf den Gedanken oder den Weg; die Lösung erscheint erst über „Lösung“.
- Rechenaufgaben erkennen die typischen Fehler (mL statt L, vertauschte Volumina, Faktor 2 vergessen, nur das
  zugegebene Wasser).
- Die Titration lässt wirklich entscheiden: zu früh, getroffen und zu viel werden unterschieden, `probe` ist ohne
  eigenes Messen nicht lösbar.
- Abschnitt 2 der Regeln ist eingehalten: keine Klassenstufe, Oxonium-Ion, alkalisch, Ausgangsstoffe, Kochsalz
  (Natriumchlorid) beim ersten Mal. Kein Überlauf bei 360 px, kein roher Formeltext.

## Nicht geprüft

- Die Selbsteinschätzung (`/einschaetzung/`, je Kapitel) nur bis zur Startseite, kein Durchlauf.
- Seiten ohne JavaScript (`nojs`-Texte nur gelesen), Tastatur und Screenreader.
- Bilder bei 360 px nur als Textabzug und Überlaufmessung, nicht als Bild angesehen; bei 1280 px nur `aufloesen`.
- Die Regler von `konzentration` und der pH-Skala nicht bis an die Enden bewegt.
- Englisch nur gelesen, Übungen dort nicht bedient.
- Fachliche Richtigkeit, Gefahrenangaben, Bildrechte: Sache der Fachprüfung (`.vibe/pruefung-fach.md`).
- `lernapps check` nicht ausgeführt; `vp test` läuft (67 Tests bestanden).
- Die Lernlandkarte nur für die vier iCan-Sätze und `requires` gelesen.

## Nachprüfung der behobenen Stellen

Stand: `origin/work` bei `5adc59a`, 2026-12-23. Prüfer: neuer Agent (Modell Fable 5.2), an der App und an der
Behebung nicht beteiligt. Eng: nur `git diff 3310dcb 5adc59a` (M1, M2 und die umgesetzten kleinen Punkte), keine
zweite Gesamtprüfung. Geprüft und berichtet, **nichts am Inhalt geändert**.

Vorgehen: Diff gelesen; App mit `vp dev` gestartet, in Chromium (Playwright, 1280 px) die beiden neuen Aufgaben auf
Deutsch und Englisch je dreimal gelöst, jeden hinterlegten Fehler und einen freien Fehler eingegeben, Tipp und Lösung
geöffnet; die verschobenen Aufgaben `freies-proton` und `immer-neutral` je falsch und richtig beantwortet; die
Reihenfolge der Aufgaben und der Blöcke auf allen geänderten Seiten im gerenderten Dokument abgelesen. Alle
Wertekombinationen der beiden neuen Generatoren nachgerechnet (1727 und 18). `vp test`: 72 bestanden.
`lernapps check`: keine Fehler, keine Warnungen, 5 Hinweise `explainer-text-load`.

### Urteil

**Beide Auflagen sind erfüllt. Kein Muss-Fund mehr.**

| Fund | Stand | Beleg |
|---|---|---|
| M1 Kapitel 1 ohne schwierigen Schluss | behoben | `loesung-herstellen`: `ueber-den-strich` (mittel) > `verduennen-schritte` (leicht bis mittel) > `entnahme-volumen` (mittel, Umkehrung nach V, neu) > `verduennen-volumen` (mittel) > `einwaage` (schwer) > `ansetzen-und-verduennen` (schwer, drei Schritte, verbindet Einwaage und Verdünnen, neu). Steigt ohne Sprung, das Kapitel endet mit der schwersten Aufgabe. `teilprobe` ist entfallen. |
| M2 `neutralisation` erklärt vor dem Versuch | behoben | Reihenfolge im Dokument: Einleitung mit offener Frage, Versuch, „Was passiert mit den Ionen?“ mit Bild, Definition „Salz“, dann erst Definition „Neutralisation“. |

Die neuen Aufgaben im Einzelnen:

- `entnahme-volumen`: 18 Wertekombinationen, alle Ergebnisse ganze mL (20 bis 500). Die drei Fehler (Liter statt
  mL, malgenommen, als wären es 1 mol/L) fallen nie mit dem Ergebnis oder untereinander zusammen; jede Meldung
  nennt den Gedanken und verrät das Ergebnis nicht. Schließt die Lücke „Umkehrung nach V“ aus Tabelle 1.
- `ansetzen-und-verduennen`: 1727 Wertekombinationen, Ergebnisse 0,010 bis 0,225 mol/L, erste Lösung höchstens
  1 mol/L. Kein hinterlegter Fehler liegt innerhalb der Toleranz des Ergebnisses. Vier Fehler mit eigener Meldung
  (vor dem Verdünnen, mL statt L, mit Gramm weitergerechnet, Volumina vertauscht). `naiv` für beide neuen
  Generatoren steht in `test/naiv.test.ts`. Die Selbsteinschätzung von Kapitel 1 nennt die neue Aufgabe.
- Englisch: beide Aufgaben vollständig, Dezimalpunkt, Meldungen gleichwertig.
- 360 px: kein Überlauf auf `loesung-herstellen`. Keine Fehler in der Konsole.

Kleine Punkte aus „Kann später“:

| Nr. | Stand |
|---|---|
| 2 letzte Übung leichter | behoben: `freies-proton` steht am Anfang von `protonen`, `immer-neutral` vor `probe`; `titration` endet mit `schwefelsaeure-volumen` |
| 3 derselbe Gedanke zweimal | zur Hälfte: `teilprobe` ersetzt durch `entnahme-volumen`; `ungleiche-mengen` und `immer-neutral` bleiben beide (vertretbar, andere Form und Seite) |
| 6 „Teilchenbilder“ ohne Bilder | behoben („Vier Beschreibungen …“) |
| 7 Begriffe | behoben: „Partialladungen“ eingeführt und einheitlich, „konzentriert“ / „verdünnt“ statt „stark“ / „dünn“ in beiden Sprachen |
| 9 „e⁻“ unerklärt | behoben (Klammer in der Aufgabe) |
| 10 zwei Protonen von H₂SO₄, „Kalilauge“ | behoben (Satz bei der Tabelle, Klammer beim ersten Vorkommen) |
| 11 „Rotkohlsaft“ ungenutzt | behoben (Auftrag, die Indikatoren zu vergleichen) |
| 14 Englisch holprig | behoben („alternate“, „formed when a proton is taken up“); „glass“ neben „beaker“ nicht geprüft |
| 1, 4, 5, 8, 12, 13, 15 | nicht angefasst, bleiben „kann später“ |

### Neu, kann später

1. `ansetzen-und-verduennen`, Lösung: Die Schritte nennen weder $n$ noch $c_1$ als Zahl („Erste Lösung: c₁ = n/V mit
   100 mL in Liter“). Bei drei Schritten kann niemand prüfen, in welchem Schritt der eigene Fehler liegt
   (verschärft Nr. 12). Vorschlag: Zwischenwerte als `given`-Ausdruck in die Schritte aufnehmen.
2. `ansetzen-und-verduennen`: Die Seite zeigt nur $m = n \cdot M$; die Umkehrung $n = m / M$ steht erst im Tipp und
   in der Lösung. Als Schlussaufgabe tragbar. Vorschlag: ein Halbsatz im Abschnitt `masse`.
3. `ansetzen-und-verduennen`: Der Fehler „mL statt L“ ergibt gerundet immer 0,000 und greift nur bei der Eingabe 0;
   wer so rechnet, gibt eher 0,001 oder die ungerundete Zahl ein und bekommt die allgemeine Meldung. Die Lösung
   zeigt „0,09 mol/L“, obwohl drei Nachkommastellen verlangt sind (Anzeige des Runtimes).
4. `entnahme-volumen`: Das Salz im Aufgabentext ist für die Rechnung ohne Belang; das ist als Ablenkung in Ordnung,
   der Satz „eine Lösung mit … mol/L“ sagt aber nicht ausdrücklich, dass es eine Lösung dieses Salzes ist.

### Nicht geprüft

Alles außerhalb des Diffs; die Änderung an `.agents/skills/app-content/SKILL.md` (Anleitung, kein Lerninhalt);
der Durchlauf der Selbsteinschätzung (nur Startseite: 7 Aufgaben, lädt ohne Fehler); Regler der pH-Skala mit dem
neuen Vergleichsauftrag nicht bedient; Tastatur, Screenreader, ohne JavaScript.
