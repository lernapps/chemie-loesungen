# `KonzentrationAnzeige`

Block: `konzentration.yaml` (für `salze/konzentration`). Zeigt nur, keine Antwort. Regler n 0,02–0,10 mol, V 100–500 mL,
also c 0,04–1,0 mol/L; Start 0,04 mol in 200 mL. `data/salze.yaml` braucht sie nicht. Farbtiefe ist eine Näherung.

## Einstufung Kupfersulfat-Lösung (gelesen 2026-12-23)

Belegt:
- Stoff CuSO₄·5 H₂O (Index 029-023-00-4): H302, H318, H400, H410, M = 10 (akut), M = 1 (chronisch), GHS05, GHS07,
  GHS09. Verordnung (EG) 1272/2008, konsolidiert 01.09.2025: https://eur-lex.europa.eu/eli/reg/2008/1272/2025-09-01
  (gelesen über http://publications.europa.eu/resource/celex/02008R1272-20250901).
- Gemischgrenzen ebenda: Tabelle 3.3.3 Augenschaden Kategorie 1 ab 3 %, Kategorie 2 ab 1 %; Tabelle 4.1.2 für die
  Gewässergefährdung.
- Datenblätter Carl Roth: 0,1 mol/L (Stand 03.02.2017) H319, H411
  https://klueverundschulz.de/media/Datenblaetter/SDB_9948_DE_DE.pdf · 0,01 mol/L H411, ohne Signalwort
  https://klueverundschulz.de/media/Datenblaetter/SDB_1E30_DE_DE.pdf

Abgeleitet (eigene Rechnung, Massenanteil über eine angenommene Dichte):
- 3 % Pentahydrat sind etwa 0,12 mol/L; 1,0 mol/L sind etwa 22 %. Kein Datenblatt für 1 mol/L.
- Anzeige: GHS05 ab c = 0,12 mol/L (auf der vorsichtigen Seite gerundet), GHS09 an jeder Stellung. Unter etwa
  0,10 mol/L folgt GHS09 nicht aus der Rechnung (H412), sondern aus dem Datenblatt (H411).
- Offen: 3.3.3.3.4.3 derselben Verordnung nimmt anorganische Salze teils von der Addition aus (dann Augenschaden
  Kategorie 1 schon ab 1 %). Das Datenblatt für 0,1 mol/L stuft nicht so ein (H319).
- GHS07 (Reizung, unter 3 %) zeigt die Anzeige nicht; der Text nennt die Reizung.

## Piktogramme

`ghs05.svg`, `ghs09.svg` unverändert aus `origin/vorgaben:konzepte/daten/piktogramme/` (Pfade in die Komponente
eingebettet), gemeinfrei: https://commons.wikimedia.org/wiki/File:GHS-pictogram-acid.svg ·
https://commons.wikimedia.org/wiki/File:GHS-pictogram-pollu.svg
