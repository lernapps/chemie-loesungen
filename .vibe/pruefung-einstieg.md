# Prüfung der Einstiege (Neuling, `einstieg.md` samt „Satzbau“, Nachtrag 4)

Stand b511c6b, gebaut und bei 360 px im Browser angesehen (Intro, Übersichten, alle 8 Seiten, de und en). Kein seitliches Scrollen.
Vorschläge sind Entwürfe; Fachinhalt nicht neu geprüft.

## Muss

1. **`src/salze/aufloesen.yaml` mit `src/app.yaml` (`intro`): zwei Einstiege übereinander.** Die erste Lernseite zeigt oben
   offen „Worum geht es?“ (App-Intro) und direkt darunter den Seiteneinstieg. Man liest zweimal „Salz kennst du …“. „Labor“
   steht im Intro, erklärt wird es erst darunter („So ein Raum heißt Labor.“).
   Vorschlag: Intro erklärt selbst: „Chemie findet oft im Labor statt. Das ist ein Raum für Versuche. Dort findest du es heraus
   und mischst Salzwasser nach Rezept.“ Seite ohne Wiederholung: „Stell dir vor, du arbeitest in so einem Labor. Du rührst Salz
   in Wasser. Bald siehst du nichts mehr. **Ist das Salz weg, oder steckt es noch darin?**“
   en: “Chemistry often happens in a laboratory. That is a room for experiments. …” / “Imagine you work in such a laboratory.
   You stir salt into water. Soon you see nothing. **Is the salt gone, or is it still in there?**”
2. **`src/saeure-base/protonen.yaml`, erster Textblock: keine Rolle, „Gegenspieler“ ist ein Rätsel.** Wer über einen Link
   kommt, weiß nicht, was er hier tut. en „its opponent“ ist zudem unklar bezogen.
   Vorschlag: „Essig schmeckt sauer, weil er eine Säure enthält. Im Labor gibst du zu einer Säure ihr Gegenstück. **Was
   passiert dann?**“ / “Vinegar tastes sour because it contains an acid. In the laboratory you add an acid's counterpart to it.
   **What happens then?**”
3. **`src/saeure-base/neutralisation.yaml`, erster Textblock: „Lauge“ benutzt, bevor es eingeführt ist** (Erklärung erst im
   Abschnitt darunter); keine Rolle.
   Vorschlag: „Im Labor gibst du eine Lauge zu einer Säure. Die Lauge ist das Gegenstück: Sie hebt die Säure auf. **Ist die
   Mischung dann nur noch Wasser?**“ / “In the laboratory you add an alkali to an acid. The alkali is the counterpart: it cancels
   out the acid. **Is the mixture then just water?**”
4. **`src/saeure-base/titration.yaml`, erster Textblock: „Natronlauge“ wird nicht eingeführt.** Ein Neuling weiß nicht, warum
   er sie dazugibt.
   Vorschlag: „Im Labor steht Salzsäure. Niemand weiß, wie viel Säure darin steckt. Natronlauge hebt Säure auf. Du gibst sie
   nach und nach dazu. **Wann genau hörst du auf?**“ / “In the laboratory there is hydrochloric acid. Nobody knows how much acid
   is in it. Sodium hydroxide solution cancels out acid. You add it little by little. **When exactly do you stop?**”
5. **`src/salze/loesung-herstellen.yaml`, erster Textblock: „mol“ ohne Einführung**, dazu zwei Zahlen mit Einheiten im
   ersten Satz.
   Vorschlag: „Im Labor brauchst du eine Salzlösung. Sie soll eine genau festgelegte Konzentration haben. **Wie viel Gramm Salz
   wiegst du dafür ab?**“ / “In the laboratory you need a salt solution. It must have an exact concentration. **How many grams
   of salt do you weigh out?**” Dann im Abschnitt `masse` die Zahlen setzen: „Du brauchst 250 mL. Jeder Liter soll 0,20 mol Salz
   enthalten.“ (mol dort kurz erklären).

## Seitenbeschreibungen in der Übersicht

`einstieg.md` verlangt dazu **nichts**: „Der Einstieg verrät kein Ergebnis einer Vermutung“ und Nachtrag 4 („jede Lernseite“)
meinen den Einstieg. Die Beschreibungen stehen nur in den Übersichten, nicht auf der Seite. Sie nehmen aber das Ergebnis vorweg,
also **Soll**:

| Datei (`description`) | Verrät | Vorschlag de / en |
|---|---|---|
| `src/salze/aufloesen.yaml` | „Wasser-Moleküle holen die Ionen einzeln aus dem Kristall.“ | „Wohin verschwindet Salz im Wasser? Du untersuchst es mit einem Versuch.“ / “Where does salt go in water? You find out with an experiment.” |
| `src/saeure-base/protonen.yaml` | „wandert ein Proton …“ | „Was passiert, wenn eine Säure auf ihr Gegenstück trifft?“ / “What happens when an acid meets its counterpart?” |
| `src/saeure-base/neutralisation.yaml` | „welches Salz entsteht“ (Antwort auf „nur noch Wasser?“) | „Säure und Lauge heben sich auf. Was bleibt dabei übrig?“ / “Acid and alkali cancel out. What is left?” |

Ebenso, schwächer: `src/saeure-base/chapter.yaml` `summary` („Wie Protonen … wandern“).

## Ok

- `salze/konzentration`: Ort, Tun und Frage sind klar.
- `salze/das-brauchst-du`, `saeure-base/das-brauchst-du`: Wiederholungen ohne Welt und Rolle, wie verlangt.
- „Stell dir vor“ steht in den Einstiegen nur auf der ersten Lernseite.
- Kann: „Probe“ im App-Intro ist für Neulinge unklar (auch „Test“); „in einer unbekannten Flüssigkeit“ wäre leichter.
