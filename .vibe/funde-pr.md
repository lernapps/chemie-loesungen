## Titration (Prüfung der Musterseite, 2026-12-23): an Vorlage und Werkzeug

- Kein `favicon`: `index.html` der Vorlage hat kein `<link rel="icon">`, der Browser meldet 404 für `/favicon.ico`.
- `parseNumber` liest die Einheit nur genau wie angegeben: „0,12mol/l“ (kleines l) wird nicht gelesen.
- Falsche Einheit („120 mmol/L“, „0,12 g“) meldet „Schreibe nur die Zahl … ohne Bruchstrich“ und nennt den Fehler nicht.
- `ordering` bei 360 px: schmale Textspalte, Umbruch mitten im Wort.
- `vp test` sammelt `test/**`, `tsconfig.json` schließt nur `src` ein.
- Unbelegt: H290 (metallkorrosiv) für Salzsäure 0,12 mol/L, kein Datenblatt für diese Konzentration. Haut, Augen und
  Atemwege sind belegt (`docs/quellen.md`). Die Seite nennt keine Einstufung.
- Die Angaben im Plan, die GESTIS nur über Wikipedia zitieren, gelten im PR nicht; dafür `docs/quellen.md`, Abschnitt
  „Gefahrenangaben“.

## Fachprüfung 2026-12-23 (`.vibe/pruefung-fach.md`): unbelegt oder offen

- Leitfähigkeit: Dass die Lampe schon beim Einstreuen des Salzes leuchtet, ist eigenes Fachurteil, nicht extern belegt.
- Kupfersulfat: ob CLP 3.3.3.3.4.3 H318 schon ab 1 % verlangt; die Anzeige zeigt GHS05 ab 0,12 mol/L. Kein Datenblatt
  für 1 mol/L. Dichte der Lösung angenommen.
- Bromthymolblau: Datenblatt nur für 0,04 %. Universalindikator: kein Blatt für ein bestimmtes Schulprodukt.
- Natriumchlorid „ohne Einstufung“: kein Datenblatt geprüft.
- Umschlagbereich Bromthymolblau (6,0 bis 7,6) und Indikator-Farbwörter nicht neu belegt.
- Eindampfen von Calciumchlorid-Lösung: „CaCl₂ bleibt zurück“ ist eine Vereinfachung (wasserhaltiges Salz).
- Lizenzseiten der Piktogramme auf Wikimedia Commons nicht selbst geöffnet.

## Prüfung als Kind (2026-12-23): an Vorlage und kopierten Komponenten

- `ordering`: nach falschem und dann richtigem Prüfen bleibt an einem Eintrag × und „(am falschen Platz)“, obwohl
  „Richtig!“ erscheint.
- `number`: „Gib zwei Nachkommastellen an“, die Lösung zeigt „0,1 mol/L“ bzw. „0,4 mol“.
- `number`/`generated`: fast richtige oder falsch gerundete Eingaben bekommen nur den allgemeinen Verweis.
- C-01 `TeilchenAnzeige`: Die Ladung ist ein Kreis in Atomgröße (OH⁻ wirkt wie drei Teilchen, Legende zeigt zwei);
  Hydrat-Wasser klebt ohne Abstand an den Ionen. In der App nur im Begleittext erklärt.
- C-05 `PhSkalaAnzeige`: keine Ebenenmarke (Stoff/Teilchen). In der App nur im Begleittext genannt.
