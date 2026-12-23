# Lernenden-Prüfung Musterseite saeure-base/titration (2026-12-23)

Stand: origin/work 4ad76cc, gebaut und per `vp preview` ausgeliefert. Chromium (Playwright), 360×800 und 1280×800, de und en.
Geklickt: Titration bis 14 mL, pH-Regler (beide Enden), alle 6 Aufgaben (richtig, falsch, leer, Komma/Punkt, Einheit).
Kein horizontales Scrollen, keine JS-Fehler, de/en vollständig. Keine Änderung am Code.

## Eingaben (wichtig)
1. Generierte Rechenaufgaben lesen keine Einheit: „15 mL“, „0,064 mol/L“ → „Das lese ich nicht als Zahl“ (de+en). Regel 4 verlangt Einheit hinter der Zahl. Bei `probe` (mit `unit`) geht „0,12 mol/L“. Den generierten Feldern fehlt auch die Einheit neben dem Feld, die Lösung zeigt „15“ statt „15 mL“.
2. `saeure-konzentration` sagt nicht, wie gerundet wird: richtig ist 0,136, „0,14“ ist falsch mit nur „Lies … nach“ (Regel 4). Direkt davor verlangt `probe` zwei Nachkommastellen.
3. „0,12mol/l“ wird nicht gelesen. Falsche Einheit („120 mmol/L“, „0,12 g“) → „Schreibe nur die Zahl … ohne Bruchstrich“: Die Meldung nennt den Fehler nicht (Plattform).
4. Gut: „0,12“, „0.12“, „+0,12“ in de und en; die typischen Fehler (mmol, Volumina vertauscht, Protonen) bekommen passende Hinweise; leere Eingaben werden abgefangen.

## Verstehen und Didaktik
5. Die Leitfrage „Wann genau hörst du auf?“ entscheidet die Lernende nie: Der Knopf wählt die Schritte (2, 2, 2, 2, 2, 1, 0,9, Tropfen) und landet von selbst auf 12,00 mL. Man klickt nur denselben Knopf; die Frage „Welche Ionen werden weniger, welche mehr?“ wird nirgends abgefragt.
6. Aufgaben ohne die Seite bzw. ohne Rechnen lösbar:
   - `ablauf`: „Augen schützen … Säure berechnen“ ergibt sich aus Alltagswissen.
   - `umschlag`: richtige Optionen stehen fast wörtlich im Simulationstext („haben sich genau aufgebraucht. Gelöst bleiben Na⁺ und Cl⁻“); die falschen („Kochsalz ist verschwunden“) sind durchschaubar.
   - `immer-neutral`: 14,00 mL ist der Endzustand der Simulation (blau).
   - `probe`: dieselben Werte wie die Simulation; die Lupe verrät c schon vorher (6 Kugeln × 0,2 mmol in 10 mL), ebenso „pH etwa 0,9“.
7. „mmol“ wird nie erklärt, steht aber in Lupe, Beispiel und Rückmeldung („Was heißt das? Wie wird aus mol/L · mL ein mmol?“).
8. Lupe: „0 und ein Teil“, „Reaktionen bisher: 5 und ein Teil. Neue Wasser-Moleküle: 10 und ein Teil. Gezählt in Kugeln.“ Ich frage: Was heißt das? Moleküle, die in Kugeln gezählt werden, verwirren. Warum „2 H₂O“ aus einem OH⁻, wenn der Text sagt „reagiert mit einem davon zu Wasser“?
9. pH-Skala: zwei andere Indikatoren (Universal, Rotkohl), deren Farben nicht zur Simulation passen; der Seitentext entschuldigt das selbst. Die pH-Werte der Titration sind nicht markiert, keine Aufgabe braucht die Skala („Was hat das damit zu tun?“, Regel „nichts Ungenutztes“).
10. „Rückblick“ („Aus der unbekannten Säure ist eine bekannte geworden“) steht am Desktop schon unter Schritt 1, vor Rechnen und Aufgaben. „Dafür hast du Protonen gezählt“: gezählt hat man Volumen.
11. Doppelt gelesen: Unter den Knöpfen steht noch einmal „Zugegeben: … mL. Gelb = sauer.“ wie in der Stoff-Karte.
12. `ablauf` en weicht von de ab: „Measure the acid exactly, pour it …“ statt „Säure und Indikator ins Glas geben“; „Stop when the colour changes …“.

## Darstellung
13. 360 px, `ablauf`: Textspalte sehr schmal, Umbruch mitten im Wort („Farbwechs-el“) (Plattform).

## 404 in der de-Konsole
14. Die einzige 404 ist `/favicon.ico`: Die Seite hat kein `<link rel="icon">`, die App keine Datei. Nicht de-spezifisch: Der Browser fragt nur beim ersten Aufruf, deshalb sah man sie bei de (zuerst geladen); in einem neuen Browser auch auf en. Kein Seitenfehler; Fund an die Vorlage (PR).
