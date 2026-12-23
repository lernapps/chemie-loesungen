# `KonzentrationAnzeige`

Block: `konzentration.yaml` (für `salze/konzentration`). Zeigt nur, keine Antwort. Regler n 0,02–0,10 mol, V 100–500 mL,
also c 0,04–1,0 mol/L; Start 0,04 mol in 200 mL. `data/salze.yaml` braucht sie nicht. Farbtiefe ist eine Näherung.

## Einstufung Kupfersulfat-Lösung (gelesen 2026-12-23)

Belegt:
- Stoff CuSO₄·5 H₂O (Index 029-023-00-4): Eye Dam. 1 H318, Aquatic Chronic 1 H410, M = 10, GHS05, GHS07, GHS09.
  Verordnung (EU) 2016/1179: https://eur-lex.europa.eu/eli/reg/2016/1179/oj (gelesen über
  http://publications.europa.eu/resource/celex/32016R1179). Spätere Änderungen nicht gesucht.
- Gemischgrenzen, Verordnung (EG) 1272/2008, Ursprungsfassung
  (http://publications.europa.eu/resource/celex/32008R1272): Tabelle 3.3.3 Augenschaden Kategorie 1 ab 3 %, Kategorie 2
  ab 1 %; Tabelle 4.1.2 chronisch Kategorie 1 ab M × Anteil ≥ 25 %. Spätere Fassungen nicht gelesen.
- Datenblatt Carl Roth, 0,1 mol/L (Stand 03.02.2017): H319, H411
  https://klueverundschulz.de/media/Datenblaetter/SDB_9948_DE_DE.pdf · 0,01 mol/L: H411
  https://klueverundschulz.de/media/Datenblaetter/SDB_1E30_DE_DE.pdf

Abgeleitet, nicht belegt (eigene Rechnung, Massenanteil über eine angenommene Dichte):
- 1,0 mol/L sind etwa 22 % Pentahydrat: H318 und H410, also GHS05 und GHS09. Kein Datenblatt für 1 mol/L gefunden.
- GHS05 gilt ab etwa 3 %, also etwa 0,12 mol/L. **Darunter trifft GHS05 nicht zu** (H319, GHS07). Die Anzeige zeigt
  GHS05 und GHS09 wie in der Auflage an jedem Stand; der Text sagt „stärkere Lösungen“.
- Ungeklärt: 3.3.3.3.4 derselben Verordnung nimmt anorganische Salze teils von der Addition aus (dann Kategorie 1 schon
  ab 1 %). Ob das hier gilt, ist offen; die Roth-Datenblätter stufen so nicht ein.
- Bei etwa 0,1 mol/L weichen Rechnung (H410) und Datenblatt (H411) ab; GHS09 gilt nach beiden.

## Piktogramme

`ghs05.svg`, `ghs09.svg` unverändert aus `origin/vorgaben:konzepte/daten/piktogramme/` (Pfade in die Komponente
eingebettet), gemeinfrei: https://commons.wikimedia.org/wiki/File:GHS-pictogram-acid.svg ·
https://commons.wikimedia.org/wiki/File:GHS-pictogram-pollu.svg
