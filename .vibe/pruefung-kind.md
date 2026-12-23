# Lernenden-Prüfung: ganze App als Kind Jg. 9–10 (2026-12-23)

Stand: origin/work 11ade0f, gebaut und mit `vp preview` ausgeliefert, Chromium (Playwright), 360×800 und 1280 px,
de und en. Alle Seiten beider Kapitel samt Wiederholungen, Selbsteinschätzung (leer durchgeklickt) und Glossar.
Während der Prüfung kam 361bb70 dazu: Auf diesem Stand nur die richtigen Lösungen der Zuordnungen und Mehrfachwahlen
geklickt (alle „Richtig!“) und den Diff gelesen; geänderte Texte und Bilder (Lampe Schritt 2, GHS-Zeichen, `laugen-bedarf`)
sind nicht neu angesehen. Funde 1–13 betreffen dort unveränderte Stellen.
Kein horizontales Scrollen, keine JS-Fehler; eine 404 auf der Startseite (bekannt: favicon). Kein Code geändert.

## Schwer
1. **Formel als roher LaTeX-Text** (nur de), `src/salze/das-brauchst-du.yaml`, „Stoffmenge und molare Masse“:
   sichtbar ist `$M = 2 \cdot 1{,}008 + 16{,}00 \approx 18{,}02\ \text{g/mol}`, danach „DieMasseistdann“ kursiv ohne
   Leerzeichen. Ursache: Das erste `$…$` bricht über zwei Zeilen. Vorschlag: Formel in eine Zeile setzen.

## Mittel
2. **Richtig gelöst, trotzdem rotes ×** (alle drei `ordering`; Laufzeit der Vorlage): erst falsch prüfen, dann richtig
   ordnen und prüfen → „Richtig!“, aber ein Eintrag behält roten Rahmen, × und „(am falschen Platz)“.
   Vorschlag: an die Vorlage melden (`.vibe/funde-pr.md`).
3. **Teilchenbild Hydroxid/Oxonium** (`protonen.yaml`, `neutralisation.yaml`, `TeilchenAnzeige`): Die Ladung „−“/„+“ ist
   ein eigener Kreis in Atomgröße. OH⁻ sieht wie drei Teilchen aus, die Legende zeigt nur zwei Kreise. Nach dem Mischen
   kleben die Wasser-Moleküle an Na⁺ und Cl⁻ und wirken wie neue Verbindungen („die an den Ionen liegen“: Wieso?).
   Vorschlag: Ladung klein und hochgestellt ohne Kreis; Wasser mit Abstand zeichnen.
4. **Titration ohne Entscheidung** (`titration.yaml`): Sechsmal „+ 2,00 mL“ trifft genau 12,00 mL und Grün. „Wann genau
   hörst du auf?“ braucht weder Tropfen noch Hinsehen. Vorschlag: Umschlag z. B. bei 12,40 mL (Probe, Lupe, Aufgabe
   `probe` mitziehen).
5. **Aufgaben ohne die Seite oder durch Abschreiben lösbar:**
   - `titration#teilchen-verlauf`: „noch gar kein / schon / noch … weniger / gleich viele / mehr“ ordnet sich sprachlich.
     Vorschlag: Zustände ohne Signalwörter (Teilchenbilder oder Anzahlen als Text).
   - `neutralisation#salz-zuordnen`: Kalium→KNO₃, Natrium→Na₂SO₄, Calcium+Salz/Salpeter am „Cl“/„NO₃“ ablesbar.
     Vorschlag: Ablenker mit gleichen Elementen (K₂NO₃, CaNO₃, NaSO₄, CaCl).
   - `neutralisation#was-reagiert`: Die richtige Gleichung steht wortgleich darüber („was wirklich reagiert“).
     Vorschlag: anderes Paar (Schwefelsäure + Calciumhydroxid) oder Teilchen, die bleiben, erfragen.
   - `loesung-herstellen#verduennen-schritte`: „berechnen → … → umdrehen“ ist Alltagswissen.
     Vorschlag: Schritte mit Fallen (Wasser zuerst, bis zum Strich vor/nach dem Mischen).
   - `aufloesen#masse`: 3,0 + 50,0; `aufloesen#ion-wasser`: steht fast wörtlich in Bild und Definition.
6. **Rückmeldung verrät fast das Ergebnis:** `aufloesen#masse`, falsch „zwischen 50 und 53 g“: „jedes Ion behält seine
   ganze Masse“; „weniger“: „kein Teilchen wird verbraucht“. Danach bleibt nur 53,0 g. Vorschlag: als Frage nach dem
   Weg („Welche Teilchen sind am Ende im Glas?“). Ähnlich, schwächer: `protonen#schwefel-rest` bei HSO₄⁺.

## Leicht
7. Zahlenfelder: „0,12 mol/l“, „0,12 M“, „2,34 G“, „50 mmol“ werden nicht gelesen; die Meldung („ohne Bruchstrich“)
   nennt den Fehler nicht (Vorlage, schon in `funde-pr.md`). Komma, Punkt, „+0,12“, „0,12mol/L“ gehen.
8. Fast-richtig oder gerundet (z. B. 10 % daneben) bei Generatoren: nur „Lies dazu noch einmal auf dieser Seite nach“.
   Vorschlag: allgemeiner Weg-Hinweis oder `mistakes` für falsches Runden.
9. „Gib zwei Nachkommastellen an“, die Lösung zeigt „0,1 mol/L“ / „0,4 mol“ (Vorlage).
10. Die pH-Skala (`PhSkalaAnzeige`) trägt keine Marke Stoff/Teilchen/Formel (Regel 3).
11. Glossar ohne Ion, Ionengitter, Dipol, Indikator (nur in „Titration“), Oxonium-, Hydroxid-Ion, Salz, Bürette
    (Regel 2: jedes Fachwort einmal ins Glossar).
12. `neutralisation.yaml`, Einstieg: „Eine Lauge ist eine alkalische Lösung.“ steht als Nachsatz hinter der Frage,
    nachdem „Lauge“ schon zweimal vorkam. Vorschlag: beim ersten Vorkommen erklären.
13. Titrations-Lupe: „H₃O⁺ 1 angebrochene“ / „5 und 1 angebrochene“: ohne „Kugel“ schwer zu lesen.
14. Kupfersulfat-Hinweis (Stand 11ade0f) war unverständlich; in 361bb70 neu formuliert, nicht angesehen.

## Gut
Versuch vor Modell auf den Einstiegsseiten; Regler, Schrittbilder, Übergabe, pH-Regler und Titration funktionieren an
beiden Enden; richtig/falsch/leer/Buchstaben werden sinnvoll beantwortet; typische Rechenfehler bekommen passende
Hinweise; en vollständig.

## Ungeprüft
Externe Links zur Lernlandkarte, KI-Tutor, Vorlesen, Feedback-Modus, Medienübersicht, ohne JavaScript, Tastatur und
Screenreader, Dunkelmodus, echte Mobilgeräte. Selbsteinschätzung nur leer ausgewertet, nicht mit richtigen Antworten.
Generatoren je nur mit wenigen Seeds; der 67-Seed-Test (`naiv`) wurde nicht ausgeführt. Zuordnungen und Mehrfachwahlen
falsch auf 11ade0f, richtig auf 361bb70 geklickt. Fachliche Richtigkeit und Bildrechte: nicht Teil.
