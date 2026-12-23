## Titration (Prüfung der Musterseite, 2026-12-23): an Vorlage und Werkzeug

- Kein `favicon`: `index.html` der Vorlage hat kein `<link rel="icon">`, der Browser meldet 404 für `/favicon.ico`.
- `parseNumber` liest die Einheit nur genau wie angegeben: „0,12mol/l“ (kleines l) wird nicht gelesen.
- Falsche Einheit („120 mmol/L“, „0,12 g“) meldet „Schreibe nur die Zahl … ohne Bruchstrich“ und nennt den Fehler nicht.
- `ordering` bei 360 px: schmale Textspalte, Umbruch mitten im Wort.
- `vp test` sammelt `test/**`, `tsconfig.json` schließt nur `src` ein.
- Unbelegt: Einstufung der Salzsäure 0,12 mol/L (von 0,10 mol/L übertragen, kein Datenblatt für diese Konzentration).
  Die Seite nennt keine Einstufung.
- Die Angaben im Plan, die GESTIS nur über Wikipedia zitieren (u. a. Bromthymolblau ohne Einstufung), sind vor dem PR
  mit Sicherheitsdatenblatt oder ECHA zu belegen oder zu streichen.
