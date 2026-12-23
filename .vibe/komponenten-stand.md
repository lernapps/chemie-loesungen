# Fremde Komponenten: Stand

Quelle: `origin/vorgaben:konzepte/komponenten/` (aed363b). Jedes Beispiel hier wurde in dieser App gebaut (`npx vp build`).
Ein Block steht in `blocks`; alle Texte brauchen de und en. Nichts an den Kopien ändern.

## C-01 `TeilchenAnzeige`: kopiert, Modelle `kugel`, `atom`, `ion`

Stand der Quelle: 7766c0c (Herkunft anorganische-chemie d16f97a), unverändert. Gitter und in Wasser gelöst gehen mit `ion`.

Fehlt für uns (laut README):
- Herauslösen der Ionen aus dem Kristall (#426): C-01 wechselt nur zwischen fertigen Szenen.
- Kein `regler` (#419). `protonen`, `neutralisation`: nichts davon da, nichts nachbauen.
- Nur einfache Lösungen (höchstens 40 Teilchen je Szene). Zahl je Art in allen Szenen gleich halten; Wasser darf dazukommen.

```yaml
- type: vue-component
  component: TeilchenAnzeige
  props:
    modell: ion
    texte:
      ebene: { de: Teilchen, en: Particles }
      wahl: { de: Zustand, en: State }
      pause: { de: Pause, en: Pause }
      weiter: { de: Bewegen, en: Move }
    arten:
      - id: na
        name: { de: Natrium-Ion, en: sodium ion }
        ladung: 1
        kugeln: [{ symbol: { de: Na, en: Na }, x: 0, y: 0 }]
      - id: cl
        name: { de: Chlorid-Ion, en: chloride ion }
        ladung: -1
        kugeln: [{ symbol: { de: Cl, en: Cl }, x: 0, y: 0 }]
      - id: wasser
        name: { de: Wasser-Molekül, en: water molecule }
        kugeln:
          - { symbol: { de: H, en: H }, x: -18, y: 13 }
          - { symbol: { de: H, en: H }, x: 18, y: 13 }
          - { symbol: { de: O, en: O }, x: 0, y: 0 }
    szenen:
      - id: gitter
        name: { de: Kristall, en: crystal }
        anordnung: gitter
        satz: { de: "Im Gitter wechseln sich die Ionen ab.", en: "In the lattice the ions take turns." }
        teilchen: [{ art: na, anzahl: 6 }, { art: cl, anzahl: 6 }]
      - id: geloest
        name: { de: in Wasser gelöst, en: dissolved in water }
        anordnung: geloest
        satz: { de: "Wasser-Moleküle umhüllen jedes Ion.", en: "Water molecules surround each ion." }
        teilchen: [{ art: na, anzahl: 6 }, { art: cl, anzahl: 6 }, { art: wasser, anzahl: 24 }]
  nojs:
    de: "Bild: Natrium-Ionen (Na⁺) und Chlorid-Ionen (Cl⁻) wechseln sich im Gitter ab. Gelöst umhüllen Wasser-Moleküle jedes Ion."
    en: "Picture: sodium ions (Na⁺) and chloride ions (Cl⁻) take turns in a lattice. Dissolved, water molecules surround each ion."
```

## C-02 `VersuchAnzeige`: kopiert, mit `vp fmt` formatiert

Stand der Quelle: d63e769 (Gefahrzeichen schrumpfen nicht mehr, `ghs08` neu; Props gleich), alle vier Dateien neu kopiert.
Die vorige Kopie wich nur durch `vp fmt` von ihrer Quelle ab.

**Fund fürs PR (an #418):** Die Kopie baut, typprüft und besteht ihre Tests, entspricht aber nicht der Formatierung dieser
App; `lernapps check --pre-commit` (Regel `checks-pass`) sperrte den Commit für `VersuchAnzeige.vue`,
`VersuchAnzeige.test.ts`, `VersuchZeichen.ts`. Entscheidung: nur mit dem Formatierer des Projekts formatiert
(`npx vp fmt`: Umbrüche und abschließende Kommas, keine inhaltliche Änderung; auch `VersuchAnzeige.ts`). Bitte an der
Quelle formatieren.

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
