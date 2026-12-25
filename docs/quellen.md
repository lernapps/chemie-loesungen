# Quellen der pH-Skala (C-05)

Alle abgerufen am 2026-12-23. Die Farbwörter folgen den Quellen. Die Farbtöne (`0xrrggbb` in
`src/data/indikatoren.yaml`) sind von uns für den Bildschirm angenähert und nicht gemessen. Je nach Hersteller und
Zubereitung weichen Farben ab.

## Universalindikator

- <https://en.wikipedia.org/wiki/Universal_indicator> (Wikitext abgerufen), Tabelle: „≤ 3 Red; 4–6 Orange or Yellow;
  7 Green; 8–10 Blue; ≥ 11 Indigo or Violet“.
- <https://de.wikipedia.org/wiki/Universalindikator> (Wikitext abgerufen), Tabelle „für einen typischen
  Universalindikator“: „< 3 Rot; 3–6 Orange/Gelb; 7 Grün; 8–11 Türkis; > 11 Dunkelblau“.

Unsere Wahl, wo die Quellen Spannen nennen oder abweichen:

| pH | Farbwort | Grund |
|---|---|---|
| 0–3 | rot | bei pH 3 nennt de „Orange/Gelb“, en „Red“; wir folgen en |
| 4, 5, 6 | orange, gelborange, gelb | beide nennen nur „Orange/Gelb“; die Stufen sind unsere Aufteilung |
| 7 | grün | beide |
| 8–10 | blau | en; de nennt „Türkis“ |
| 11 | blauviolett | Übergang zwischen „Indigo or Violet“ und „Dunkelblau“ |
| 12–14 | violett | en |

## Rotkohlsaft

- <https://www.compoundchem.com/2017/05/18/red-cabbage/>, Grafik „Making an Indicator from Red Cabbage“ (Andy
  Brunning, CC BY-NC-ND). Sie zeigt je pH-Wert von 0 bis 14 einen Farbkreis. Wir übernehmen weder Bild noch Datei, nur
  die Beobachtung, welche Farbe bei welchem pH-Wert steht. Die Farbwörter sind unsere Benennung der Kreise. Die
  Bildunterschrift der Grafik ist gröber: „Red (pH <3), Violet (pH 4–7), Blue (pH 7–8), Yellow green (pH >8)“.
- Gegenprobe: <https://nanoscience.unibas.ch/fileadmin/user_upload/nanoscience/07_Outreach/Experimente_und_Basteleien/Anleitungen_PDF/anleitung_rotkohl_pro.pdf>
  (Universität Basel): „Bei einem pH-Wert von 6 bis 7 ist Cyanidin violett. Bei niedrigeren pH-Werten ist Cyanidin
  rot, bei höheren pH-Werten blau und schliesslich grün.“
- Gegenprobe: <https://de.wikipedia.org/wiki/Universalindikator>: im Sauren rot, im schwach Basischen blau und grün, im
  stark Basischen gelb.

Die Universität Bayreuth (Methodenbaustein 32) erhält mit Haushaltsstoffen nur Rot-, Violett- und Blautöne: Grün und
Gelb brauchen stark alkalische Lösungen. Seiten sollten sie nicht für Haushaltsversuche versprechen.

## Haushaltsstoffe

| Stoff | Wert | Quelle |
|---|---|---|
| Zitronensaft | 2,4 | <https://de.wikipedia.org/wiki/PH-Wert>, Beispieltabelle |
| Seifenlauge | 9 bis 10 | ebenda, Eintrag „Seife“ |
| Leitungswasser | 6,5 bis 9,5 | <https://www.gesetze-im-internet.de/trinkwv_2023/anlage_3.html>: „≥ 6,5 und ≤ 9,5“ (Grenzwerte, keine Messung) |

Die Seiten zu pH-Wert und Trinkwasserverordnung wurden über ein Abrufwerkzeug gelesen, das Auszüge zurückgibt.

## Abweichungen vom Mockup

- Universalindikator: pH 2 und 3 rot (Mockup orange), pH 6 gelb (gelbgrün), pH 8 und 9 blau (blaugrün), pH 11
  blauviolett (blau).
- Rotkohlsaft: pH 2 hellrot (rot), pH 3 rosa (rot), pH 4 rosaviolett (rosa), pH 5 violett (rosaviolett), pH 7 violett
  (violett, Farbton bläulicher), pH 12 gelb (gelbgrün).

# Gefahrenangaben

Abgerufen am 2026-12-23. Lösungs-Prozente sind eigene Umrechnung mit angenäherter Dichte.

- Verordnung (EG) 1272/2008, konsolidiert 01.09.2025, <https://eur-lex.europa.eu/eli/reg/2008/1272/2025-09-01>
  (gelesen über <http://publications.europa.eu/resource/celex/02008R1272-20250901>), Anhang VI: Kupfersulfat-Pentahydrat
  (029-023-00-4) H302 H318 H400 H410, M = 10 / 1; Salzsäure (017-002-01-X) Reizung erst ab 10 %, ätzend ab 25 %;
  Natronlauge (011-002-00-6) Reizung ab 0,5 %, ätzend ab 2 %.
- Kupfersulfat-Lösung, Carl Roth: 0,1 mol/L H319 H411
  <https://klueverundschulz.de/media/Datenblaetter/SDB_9948_DE_DE.pdf>; 0,01 mol/L H411
  <https://klueverundschulz.de/media/Datenblaetter/SDB_1E30_DE_DE.pdf>.
- Bromthymolblau-Lösung 0,04 % (ITW): kein Signalwort, keine H-Sätze, EUH210; 5 bis 20 % Ethanol.
  <https://www.itwreagents.com/download_file/sds/281168/de/sds_281168_de.pdf>
- Universalindikator-Lösung: je nach Rezept entzündbar (H225), teils H319, teils mit Methanol.
  <https://Lovibond.com/ix_pim_assets/Wasseranalytik/SDS/45177/45177_Universal_Indicator_(GB).pdf> ·
  <https://www.lobachemie.com/lab-chemical-msds/MSDS-UNIVERSAL-INDICATOR-SOLUTION-CASNO-06430-DE.aspx>
- Salzsäure 0,1 mol/L: Merck stuft nicht ein
  <https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Stabsstellen/ZLCHEM/zl4126-sdb.pdf>; Winlab: H290
  <https://www.winlab.de/media/pdf/d5/08/22/Salzs-ure-0-1Mol-je-L.pdf>.
