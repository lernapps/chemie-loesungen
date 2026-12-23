# Fremde Komponenten: Stand

Quelle: `origin/vorgaben:konzepte/komponenten/` (aed363b). Jedes Beispiel hier wurde in dieser App gebaut (`npx vp build`).
Ein Block steht in `blocks`; alle Texte brauchen de und en. Nichts an den Kopien ändern.

## C-01 `TeilchenAnzeige`: kopiert, für uns noch nicht nutzbar

Fehlt: Modell `ion` (baut #420). `aufloesen`, `protonen`, `neutralisation`: Platz bleibt leer, nichts nachbauen.
`modell: kugel` zeigt keine Ionen.

```yaml
- type: vue-component
  component: TeilchenAnzeige
  props:
    modell: kugel
    texte:
      ebene: { de: Teilchen, en: Particles }
      wahl: { de: Zustand, en: State }
      pause: { de: Pause, en: Pause }
      weiter: { de: Bewegen, en: Move }
    arten:
      - { id: wasser, name: { de: Wasser-Teilchen, en: water particles } }
    szenen:
      - id: fest
        name: { de: fest, en: solid }
        anordnung: fest
        satz: { de: "Die Teilchen liegen eng und geordnet.", en: "The particles are close together and in order." }
        teilchen: [{ art: wasser, anzahl: 24 }]
  nojs:
    de: "Bild: 24 Kugeln liegen eng und geordnet."
    en: "Picture: 24 balls lie close together and in order."
```

## C-02 `VersuchAnzeige`: **nicht im Repo** (Commit gesperrt)

Die Kopie baut, typprüft und besteht ihre Tests, entspricht aber nicht der Formatierung dieser App. Der pre-commit-Haken
(`lernapps check --pre-commit`, Regel `checks-pass`) meldet für `VersuchAnzeige.vue`, `VersuchAnzeige.test.ts`,
`VersuchZeichen.ts`: „Found formatting issues … error: Formatting issues found“. Beheben hieße die Kopie ändern
(nur Zeilenumbrüche, `vp check --fix`). Entscheidung offen (Koordinator: formatieren oder #418 formatiert an der Quelle).
Bis dahin: Platz bleibt leer. Danach:
`for f in VersuchAnzeige.vue VersuchAnzeige.ts VersuchAnzeige.test.ts VersuchZeichen.ts; do git show origin/vorgaben:konzepte/komponenten/C-02/$f > src/components/$f; done`

Fehlt laut README: Waage, Ballon (brauchen wir nicht); GESTIS-Abgleich offen.

```yaml
- type: vue-component
  component: VersuchAnzeige
  props:
    gefaess: becherglas
    geraete: [leitfaehigkeit]
    sicherheit: [schutzbrille]
    texte:
      bild: { de: "Aufbau des Versuchs. Was man sieht, steht im Satz darunter.", en: "Set-up of the experiment. The sentence below says what you see." }
      ebene: { de: Stoff, en: Substance }
      schritt: { de: "Schritt {n} von {m}:", en: "Step {n} of {m}:" }
      zurueck: { de: Zurück, en: Back }
      weiter: { de: Nächster Schritt, en: Next step }
      sicherheit: { schutzbrille: { de: Schutzbrille tragen, en: Wear safety goggles } }
      lampeAn: { de: Lampe an, en: Lamp on }
      lampeAus: { de: Lampe aus, en: Lamp off }
    schritte:
      - satz: { de: "Beide Stäbe stecken in reinem Wasser. Die Lampe bleibt aus.", en: "Both rods are in pure water. The lamp stays off." }
        inhalt: { fluessig: 0.8, farbe: wasser }
        stand: { lampe: false }
      - satz: { de: "Die Lampe leuchtet.", en: "The lamp lights up." }
        inhalt: { fluessig: 0.8, farbe: wasser }
        stand: { lampe: true }
  nojs:
    de: "Bild: Zwei Stäbe stecken in einem Becherglas mit Wasser, daran eine Lampe. In reinem Wasser bleibt sie aus, dann leuchtet sie."
    en: "Picture: two rods in a beaker of water, connected to a lamp. In pure water it stays off, then it lights up."
```

## C-05 `PhSkalaAnzeige`: kopiert (mit `src/data/indikatoren.yaml`, `docs/quellen.md`)

`saeure-base/neutralisation` bindet sie im Platzhalter ein; diesen Block beim Schreiben der Seite behalten, sonst
scheitert der Build (`explainer-unused-data`).

Fehlt für uns:
- `wert` ist nur der Startwert: Die Skala folgt der `TitrationAnzeige` nicht („pH-Skala am Glas wandert mit“ geht nicht).
- Nur ganze pH-Werte; Indikatoren in der Datei: Universalindikator, Rotkohlsaft, **kein Bromthymolblau**.
- Regler immer da. Farbtöne laut README angenähert.

```yaml
- type: vue-component
  component: PhSkalaAnzeige
  props:
    indikatoren: { data: indikatoren }
    wert: 7
    texte:
      regler: { de: pH-Wert, en: pH value }
      sauer: { de: sauer, en: acidic }
      neutral: { de: neutral, en: neutral }
      alkalisch: { de: alkalisch, en: alkaline }
      satz: { de: "pH {ph}: Die Lösung ist {bereich}.", en: "pH {ph}: the solution is {bereich}." }
      ionenNeutral: { de: "Gleich viele Oxonium- und Hydroxid-Ionen.", en: "Equal numbers of oxonium and hydroxide ions." }
      ionenSauer: { de: "Mehr Oxonium- als Hydroxid-Ionen.", en: "More oxonium than hydroxide ions." }
      ionenAlkalisch: { de: "Mehr Hydroxid- als Oxonium-Ionen.", en: "More hydroxide than oxonium ions." }
      stoffe: { de: Stoffe, en: Substances }
      punkt: { de: "pH {von}", en: "pH {von}" }
      spanne: { de: "pH {von} bis {bis}", en: "pH {von} to {bis}" }
      quelle: { de: Quelle, en: Source }
      dezimal: { de: ",", en: "." }
  nojs:
    de: "Bild: pH-Skala von 0 bis 14. Universalindikator ist bei pH 7 grün, darunter gelb bis rot, darüber blau bis violett."
    en: "Picture: pH scale from 0 to 14. Universal indicator is green at pH 7, yellow to red below, blue to violet above."
```

## C-06 `UebergabeAnzeige`: kopiert

Für `protonen`. Je Datei eine Kopfzeile zur Herkunft ergänzt (verlangt die README). Links gibt immer ab; genau drei
`saetze`; Formeln als Unicode. Der Test prüft Atome und Ladung jedes Blocks. Fehlt für uns: nichts bekannt.

```yaml
- type: vue-component
  component: UebergabeAnzeige
  props:
    geber:
      vorher: H₃O⁺
      nachher: H₂O
      nameVorher: { de: Oxonium-Ion, en: Oxonium ion }
      nameNachher: { de: Wasser-Molekül, en: Water molecule }
    nehmer:
      vorher: OH⁻
      nachher: H₂O
      nameVorher: { de: Hydroxid-Ion, en: Hydroxide ion }
      nameNachher: { de: Wasser-Molekül, en: Water molecule }
    was: H⁺
    saetze:
      - { de: "Das Oxonium-Ion hat ein Proton mehr als Wasser.", en: "The oxonium ion has one proton more than water." }
      - { de: "Das Oxonium-Ion gibt ein Proton ab. Das Hydroxid-Ion nimmt es auf.", en: "The oxonium ion gives a proton. The hydroxide ion takes it." }
      - { de: "Es sind zwei Wasser-Moleküle entstanden.", en: "Two water molecules have formed." }
    gleichung: H₃O⁺ + OH⁻ → 2 H₂O
    worte:
      geber: { de: gibt ab, en: gives }
      nehmer: { de: nimmt auf, en: takes }
      vorher: { de: vorher, en: before }
      uebergabe: { de: Übergabe, en: handover }
      nachher: { de: nachher, en: after }
      zeitpunkt: { de: Zeitpunkt, en: Moment }
      teilchen: { de: Teilchen, en: Particles }
      formel: { de: Formel, en: Formula }
  nojs:
    de: "Links gibt ein Oxonium-Ion (H₃O⁺) ein Proton ab, rechts nimmt ein Hydroxid-Ion (OH⁻) es auf: H₃O⁺ + OH⁻ → 2 H₂O."
    en: "On the left an oxonium ion (H₃O⁺) gives a proton, on the right a hydroxide ion (OH⁻) takes it: H₃O⁺ + OH⁻ → 2 H₂O."
```
