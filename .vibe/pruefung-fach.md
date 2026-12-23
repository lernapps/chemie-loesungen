# Fachprüfung Chemie, Sicherheit, Bildrechte (origin/work 11ade0f, 2026-12-23)

Geprüft durch Lesen von Seiten (de/en), Komponenten-Logik und -Vorlagen, Generatoren, Daten. Zahlen von Hand
nachgerechnet. Nicht im Browser geklickt, Tests nicht ausgeführt. Kein Code geändert.

CLP = konsolidierte VO (EG) 1272/2008, Stand 01.09.2025:
<https://eur-lex.europa.eu/eli/reg/2008/1272> (gelesen über die offizielle Schnittstelle
<http://publications.europa.eu/resource/celex/02008R1272-20250901>; die EUR-Lex-Seite selbst lieferte leer, HTTP 202).
Lösungs-Prozente sind eigene Umrechnung: c × M / (10 × Dichte), Dichte angenähert.

## Ergebnis

Kein schwerer Fund: kein Rechen- oder Gleichungsfehler, keine Gefahr, die zu harmlos dargestellt wird.

## Mittel

1. **Kupfersulfat-Lösung: Zeichen und Text passen nicht zu jeder Reglerstellung.**
   `src/components/KonzentrationAnzeige.vue` (zeigt immer GHS05 und GHS09), `src/salze/konzentration.yaml` (`gefahr`,
   `quelle`, `nojs`), `.vibe/bloecke/konzentration.md`.
   CLP Index 029-023-00-4 (CuSO₄·5 H₂O): H302, H318, H400, H410, **M akut = 10, M chronisch = 1** (M chronisch kam mit
   VO (EU) 2020/1182; die verlinkte VO 2016/1179 ist überholt). Gemischgrenzen Tab. 3.3.3 und 4.1.2 ergeben für den
   Regler (0,04 bis 1,0 mol/L):
   | c in mol/L | Anteil | Einstufung | Zeichen |
   |---|---|---|---|
   | 0,04 bis unter ca. 0,10 | 1 bis 2,5 % | H319 (bei 0,04 an der 1-%-Grenze), H412 | GHS07, **kein GHS05, kein GHS09** |
   | ca. 0,10 bis 0,12 | 2,5 bis 3 % | H319, H400, H411 | GHS07, GHS09 |
   | ab ca. 0,12 | ab 3 % | H318, H400, H411 (bis 1,0 mol/L, ca. 22 %) | GHS05, GHS09 |
   Hersteller sind strenger: Roth stuft 0,1 und 0,01 mol/L als H411 ein (rechnet mit M chronisch = 10, Stand 2017):
   <https://klueverundschulz.de/media/Datenblaetter/SDB_9948_DE_DE.pdf>,
   <https://klueverundschulz.de/media/Datenblaetter/SDB_1E30_DE_DE.pdf>.
   Die Anzeige überzeichnet also (sicher, aber nicht belegt für jede Stellung). Vorschlag: Zeichen nach c schalten
   (GHS05 ab 0,12, GHS09 ab 0,10, oder GHS09 immer mit Hinweis „Herstellerangabe“) oder dazuschreiben „Zeichen der
   stärksten Lösung am Regler“. „dünne reizen sie“ → „dünnere können sie reizen“. Link und Text auf die konsolidierte
   CLP-Verordnung umstellen. Quelle: <https://eur-lex.europa.eu/eli/reg/2008/1272>.

2. **Leitfähigkeitsversuch zeigt eine falsche Beobachtung.** `src/salze/aufloesen.yaml`, Schritt 2: Salz liegt im
   Wasser, „Die Lampe bleibt aus“. Kochsalz beginnt sofort, sich zu lösen, und das Wasser leitet dann schon ohne Rühren.
   Vorschlag: Schritt 2 mit `lampe: true` und „Die Lampe beginnt zu leuchten“, oder das Salz im Bild noch neben das Glas
   legen (Satz und `nojs` mitändern). Quelle: eigenes Fachurteil, nicht extern belegt.

## Gering

3. `.vibe/funde-pr.md`, Kommentar in `src/components/TitrationAnzeige.ts`: „Salzsäure 0,12 mol/L unbelegt“ lässt sich
   für Haut, Augen und Atemwege belegen. CLP Index 017-002-01-X: Skin/Eye Irrit. erst ab 10 %, STOT SE 3 ab 10 %,
   Skin Corr. ab 25 %; 0,12 mol/L sind ca. 0,44 %. Offen bleibt nur H290 (metallkorrosiv): Merck stuft 0,1 mol/L gar
   nicht ein (<https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Stabsstellen/ZLCHEM/zl4126-sdb.pdf>), Winlab
   mit H290 (<https://www.winlab.de/media/pdf/d5/08/22/Salzs-ure-0-1Mol-je-L.pdf>). Die Seite nennt keine Einstufung,
   so kann es bleiben. Natronlauge 0,10 mol/L (ca. 0,40 %): unter der Grenze 0,5 % (Index 011-002-00-6).
4. `.vibe/plans/01-chemie-loesungen.md` und PR: Wikipedia-Angaben ersetzen.
   - Bromthymolblau-Lösung 0,04 % (ITW, 07.07.2025): kein Signalwort, keine H-Sätze, nur EUH210; enthält 5 bis 20 %
     Ethanol. <https://www.itwreagents.com/download_file/sds/281168/de/sds_281168_de.pdf>. Für 0,1 % oder andere
     Rezepturen nicht belegt.
   - Universalindikator-Lösungen sind meist **entzündbar** (H225), teils H319, je nach Rezept mit Methanol:
     <https://Lovibond.com/ix_pim_assets/Wasseranalytik/SDS/45177/45177_Universal_Indicator_(GB).pdf>,
     <https://www.lobachemie.com/lab-chemical-msds/MSDS-UNIVERSAL-INDICATOR-SOLUTION-CASNO-06430-DE.aspx> (dieses Blatt
     wirkt in sich widersprüchlich: 40 bis 50 % Methanol, aber nur H225). Die Seite behauptet nichts und erhitzt die
     Mischung „ohne Farbstoff“; so lassen. Kein Blatt für ein bestimmtes Schulprodukt geprüft.
5. `src/saeure-base/protonen.yaml`, Beispiele HBr, NH₃ + HCl, H₂SO₄: Chemie und Ladungen stimmen. Es sind reine
   Gleichungsaufgaben ohne Versuch und ohne Gefahrenaussage, nichts zu ändern. Falls der PR sie belegen soll (CLP
   Anhang VI): HBr-Gas H314, H335 (035-002-00-0); HCl-Gas H314, H331 (017-002-00-2); NH₃-Gas H221, H314, H331, H400
   (007-001-00-5); H₂SO₄ H314 ab 15 %, Reizung ab 5 % (016-020-00-8). Die Übungswerte bis 0,2 mol/L liegen darunter.
6. `src/saeure-base/neutralisation.yaml`, Einstieg: „Salzsäure ist ätzend, wenn sie konzentriert ist, Natronlauge
   auch“. Natronlauge ist schon ab 2 % ätzend (CLP 011-002-00-6). Vorschlag: „Stärkere Salzsäure und Natronlauge sind
   ätzend.“
7. `src/saeure-base/neutralisation.yaml`, `laugen-bedarf`: „Teilchen HCl“, obwohl `protonen` erklärt, dass in
   Salzsäure keine HCl-Moleküle sind. Vorschlag: „für {{k}} Formeleinheiten {{s.formel}}“ / „formula units“.
8. `neutralisation.yaml`, `eindampfen`: Aus Calciumchlorid-Lösung bleibt beim einfachen Eindampfen ein wasserhaltiges
   Salz. „Zurück bleibt CaCl₂“ ist eine zulässige Vereinfachung (nicht extern belegt), kein Änderungsbedarf.

## Nachgerechnet, stimmt

Molare Massen in `salze.yaml`; 0,050 mol → 2,92 g; Beispiele 0,20 mol/L, 500 mL, 0,15 mol/L; 9,01 g; 64 g; Antworten
und typische Fehler aller Generatoren; `probe` 0,12 (Fehler 1,2 und 0,083); Titrationsfarben bei 11,95 / 12,00 /
12,05 mL; Reihenfolge in `teilchen-verlauf`; Atom- und Ladungsbilanz der Teilchenbilder und Gleichungen.

## Bildrechte

- GHS05, GHS09, Schutzbrille: alle Pfade gleich den Dateien in `origin/vorgaben:konzepte/daten/piktogramme/`; dort als
  gemeinfrei (Wikimedia Commons) nachgewiesen. Die Lizenzseiten auf Commons **nicht** selbst geprüft (HTTP 429).
- `src/images/messkolben.svg`: als eigene Zeichnung, CC0-1.0, ausgewiesen.
- Rotkohl-Grafik (CC BY-NC-ND): laut `docs/quellen.md` nur die Fakten übernommen, kein Bild im Repo.
- `LICENSE`: MIT, „Copyright (c) 2026 Oliver Jägle“.

## Unbelegt bzw. nicht geprüft

- H290 für Salzsäure 0,12 mol/L; kein Datenblatt für genau diese Konzentration.
- Kupfersulfat: ob die Sonderregel für anorganische Salze (CLP 3.3.3.3.4) H318 schon ab 1 % verlangt.
- Umschlagbereich Bromthymolblau (6,0 bis 7,6) und Indikator-Farbwörter: nicht neu belegt (keine Gefahren; Farben laut
  `docs/quellen.md` teils nur Wikipedia).
- Natriumchlorid „ohne Einstufung“: kein Datenblatt geprüft.
- Zwei Fundstellen antworteten mit 403 (rudi0211.lima-city.de, morphisto.de) und wurden nicht weiter versucht.
  `gestis-api.dguv.de` und fremde Zugangsdaten wurden nicht benutzt.
