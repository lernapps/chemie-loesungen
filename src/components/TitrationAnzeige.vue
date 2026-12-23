<script setup lang="ts">
// Virtual titration: beaker on the "Stoff" level, counted ions in the magnifier ("Teilchen"), equation ("Formel").
// Shows only, no answer. Chemistry in TitrationAnzeige.ts. Level marks and balls in the style of C-01, indicator
// colours as in C-05 (lernapps/apps#428). Goggles: ISO 7010 M004, public domain,
// https://commons.wikimedia.org/wiki/File:ISO_7010_M004.svg
import { computed, ref, useId } from "vue";
import { ARTEN, TROPFEN, ZUGABEN, type Menge, fuelle, ml, stand, zugeben } from "./TitrationAnzeige.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  texte: {
    sicherheit: string;
    stoff: string;
    teilchen: string;
    formel: string;
    buerette: string;
    probe: string;
    /** "Zugegeben: {v} mL" */
    zugegeben: string;
    /** "{v} mL Lauge zugeben" */
    zugeben: string;
    /** "1 Tropfen zugeben ({v} mL)" */
    tropfen: string;
    stopp: string;
    zurueck: string;
    neu: string;
    gelb: string;
    gruen: string;
    blau: string;
    lupe: string;
    /** After whole balls, e.g. "{n} und 1 angebrochene" */
    teil: string;
    /** Less than one ball, e.g. "1 angebrochene" */
    nurTeil: string;
    start: string;
    sauer: string;
    knapp: string;
    neutral: string;
    ueber: string;
    /** What closing the tap tells, by the colour at that moment; never a volume. */
    stoppGelb: string;
    stoppGruen: string;
    stoppBlau: string;
    dezimal: string;
  };
}>();

/** The volumes so far, for "Zurück"; the last one is what is in the beaker. */
const verlauf = ref([0]);
const gestoppt = ref(false);
const s = computed(() => stand(verlauf.value[verlauf.value.length - 1]!));
const bildId = useId();

const NAMEN = { h3o: "H₃O⁺", cl: "Cl⁻", na: "Na⁺", oh: "OH⁻" } as const;

const zahl = (m: Menge) => {
  if (!m.teil) return String(m.voll);
  return m.voll ? fuelle(props.texte.teil, { n: m.voll }) : props.texte.nurTeil;
};
const knopf = (zugabe: number) =>
  fuelle(zugabe === TROPFEN ? props.texte.tropfen : props.texte.zugeben, { v: ml(zugabe, props.texte.dezimal) });
const zugegeben = computed(() => fuelle(props.texte.zugegeben, { v: ml(s.value.v, props.texte.dezimal) }));
const urteil = computed(
  () => ({ gelb: props.texte.stoppGelb, gruen: props.texte.stoppGruen, blau: props.texte.stoppBlau })[s.value.farbe],
);
/** Height of the lye left in the burette (16 mL full) and of the liquid in the beaker. */
const buerette = computed(() => 110 * (1 - s.value.v / 1600));
const pegel = computed(() => 30 + s.value.v / 40);

function gib(zugabe: number): void {
  const v = zugeben(s.value.v, zugabe);
  if (v === s.value.v) return;
  verlauf.value.push(v);
  gestoppt.value = false;
}
function zurueck(): void {
  if (verlauf.value.length > 1) verlauf.value.pop();
  gestoppt.value = false;
}
function neu(): void {
  verlauf.value = [0];
  gestoppt.value = false;
}
</script>

<template>
  <div class="titration">
    <p class="titration-sicher">
      <svg viewBox="0 0 265 265" aria-hidden="true">
        <path
          d="M0 132.46C0 59.514 59.525 0 132.501 0 205.469 0 265 59.513 265 132.459 265 205.417 205.469 265 132.501 265 59.537 265 0 205.417 0 132.46"
          fill="#005387"
        />
        <path
          d="M132.509 235.575c-30.16.13-50.638-19.989-61.406-60.356-10.177 0-15.469-5.546-21.475-19.222-9.758-22.201-7.971-38.874 7.162-39.606-4.879-50.031 34.927-87.4 75.719-87.4 40.774 0 80.586 37.37 75.701 87.4 15.139.732 16.915 17.405 7.162 39.606-6.018 13.676-11.31 19.222-21.475 19.222-10.767 40.367-31.246 60.485-61.388 60.356m-7.882-8.401c-21.08-3.056-36.715-19.517-45.919-53.984l-1.563-5.853c-.867-3.493-5.859-3.186-6.909-.484-.761 2.024-7.688-1.044-13.393-14.024-4.649-10.561-5.953-18.614-5.186-23.446.584-3.676 4.018-6.395 6.301-5.168 1.215 5.994 8.602 3.522 7.865-.979l-.897-5.687 12.891 8.219-.059-6.826-13.458-8.219c-1.345-39.517 28.219-69.099 60.326-73.335 5.192-.69 10.484-.69 15.877 0 32.078 4.23 61.636 33.777 60.326 73.258l-13.593 8.295-.053 6.826 13.027-8.313-.903 5.782c-.737 4.502 6.643 6.974 7.853.979 2.289-1.227 5.735 1.493 6.307 5.168.773 4.832-.537 12.885-5.18 23.446-5.699 12.98-12.632 16.048-13.387 14.024-1.068-2.702-6.047-3.009-6.921.484l-1.563 5.853c-9.21 34.467-24.838 50.928-45.913 53.984a60.1 60.1 0 0 1-15.877 0m16.537-109.796c14.112-.808 28.614-.472 43.511 1.021l-.218 27.086c-.083 10.077-9.988 17.115-19.045 16.986l-3.965-.047c-11.67-.165-20.762-7.422-20.626-18.531zm38.591 5.469l-.183 22.591c-.059 6.661-6.956 12.26-14.089 12.154l-3.965-.053c-9.788-.142-15.9-5.912-15.818-13.587l.283-21.918c11.021-.437 22.272-.165 33.771.814m-3.015 22.567c-.035 4.726-5.257 9.44-11.222 9.351l-3.965-.053c-8.637-.124-13.086-4.997-13.015-10.72l.242-19.228c9.21-.266 18.585-.035 28.125.69zm19.835-34.721l-9.363 5.375-2.277-.23c-6.702-.667-13.31-1.109-19.841-1.316 9.794-1.681 22.496-3.328 31.482-3.829m-9.422 17.806l7.735-4.92c-.614 6.342-1.858 13.758-3.752 21.67l-4.413 3.381c.195-1.009.283-2.053.307-3.127zm-63.317-11.121c-14.107-.808-28.614-.472-43.511 1.021l.23 27.086c.083 10.077 9.971 17.115 19.033 16.986l3.965-.047c11.67-.165 20.762-7.422 20.626-18.531zm-38.597 5.469l.201 22.591c.053 6.661 6.95 12.26 14.077 12.154l3.971-.053c9.77-.142 15.906-5.912 15.8-13.587l-.277-21.918c-11.015-.437-22.272-.165-33.771.814m3.021 22.567c.035 4.726 5.257 9.44 11.222 9.351l3.959-.053c8.637-.124 13.104-4.997 13.027-10.72l-.248-19.228c-9.21-.266-18.585-.035-28.125.69zm-19.829-34.721l9.357 5.375 2.277-.23c6.69-.667 13.31-1.109 19.847-1.316-9.806-1.681-22.514-3.328-31.482-3.829m9.41 17.806l-7.723-4.92c.619 6.342 1.864 13.758 3.752 21.67l4.407 3.381a18.67 18.67 0 0 1-.295-3.127zm48.986-6.59c3.516-3.475 7.292-3.475 11.334 0v2.95h-11.334zm0 7.251c3.516-3.475 7.292-3.475 11.334 0v2.95h-11.334z"
          fill="#ffffff"
          fill-rule="evenodd"
        />
      </svg>
      <strong>{{ texte.sicherheit }}</strong>
    </p>

    <div class="titration-felder">
      <section>
        <p>
          <span class="titration-marke stoff">{{ texte.stoff }}</span>
        </p>
        <svg class="titration-bild" viewBox="0 0 160 260" role="img" :aria-labelledby="bildId">
          <title :id="bildId">{{ texte.buerette }} {{ zugegeben }}. {{ texte[s.farbe] }}.</title>
          <rect class="glas" x="70" y="4" width="20" height="114" rx="2" />
          <rect class="lauge" x="72" :y="116 - buerette" width="16" :height="buerette" />
          <path class="glas" d="M76 118v14h8v-14M70 125h20" />
          <path :key="s.v" :class="['tropfen', { faellt: s.v > 0 }]" d="M80 134q7 10 0 13q-7-3 0-13z" />
          <rect :class="['loesung', s.farbe]" x="34" :y="250 - pegel" width="92" :height="pegel" rx="4" />
          <path class="glas" d="M32 150v92q0 10 10 10h76q10 0 10-10v-92" />
        </svg>
        <p class="titration-mitte" aria-live="polite">
          {{ texte.buerette }}<br />
          <strong>{{ zugegeben }}</strong
          ><br />
          {{ texte.probe }}<br />
          <strong>{{ texte[s.farbe] }}</strong>
        </p>
      </section>

      <section>
        <p>
          <span class="titration-marke teilchen">{{ texte.teilchen }}</span>
        </p>
        <div class="titration-lupe">
          <p>{{ texte.lupe }}</p>
          <ul>
            <li v-for="a in ARTEN" :key="a">
              <span class="titration-zahl"
                ><strong>{{ NAMEN[a] }}</strong> {{ zahl(s.kugeln[a]) }}</span
              >
              <span class="titration-kugeln" aria-hidden="true">
                <svg v-for="n in s.kugeln[a].voll + Number(s.kugeln[a].teil)" :key="n" viewBox="-12 -12 24 24">
                  <circle :class="['kugel', a, { teil: n > s.kugeln[a].voll }]" r="10" />
                  <path class="zeichen" :d="a === 'h3o' || a === 'na' ? 'M-5 0H5M0-5V5' : 'M-5 0H5'" />
                </svg>
              </span>
            </li>
          </ul>
        </div>
        <p>
          <span class="titration-marke formel">{{ texte.formel }}</span> H₃O⁺ + OH⁻ → 2 H₂O
        </p>
      </section>
    </div>

    <div class="titration-knoepfe">
      <button
        v-for="z in ZUGABEN"
        :key="z"
        type="button"
        class="haupt"
        :aria-disabled="zugeben(s.v, z) === s.v"
        @click="gib(z)"
      >
        {{ knopf(z) }}
      </button>
      <button type="button" class="haupt" @click="gestoppt = true">{{ texte.stopp }}</button>
      <button type="button" :aria-disabled="verlauf.length === 1" @click="zurueck">{{ texte.zurueck }}</button>
      <button type="button" :aria-disabled="verlauf.length === 1" @click="neu">{{ texte.neu }}</button>
    </div>
    <p class="titration-satz" aria-live="polite">{{ gestoppt ? urteil : texte[s.lage] }}</p>
  </div>
</template>

<style scoped>
.titration {
  max-width: 40rem;
}
.titration-sicher {
  display: flex;
  gap: 0.6rem;
  align-items: center;
}
.titration-sicher svg {
  flex: none;
  width: 2.75rem;
  height: 2.75rem;
}
.titration-felder {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(16rem, 100%), 1fr));
  gap: 0.75rem;
}
.titration-felder section {
  min-width: 0;
  padding: 0 0.75rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}
/* fixed pairs of colours with enough contrast on a light and on a dark page */
.titration-marke {
  padding: 0 0.6rem;
  border-radius: 1rem;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
}
.titration-marke.stoff {
  background: #166534;
}
.titration-marke.teilchen {
  background: #1d4ed8;
}
.titration-marke.formel {
  background: #6b21a8;
}
.titration-bild {
  display: block;
  width: 100%;
  max-width: 10rem;
  height: auto;
  margin: 0 auto;
}
.titration-mitte {
  text-align: center;
}
.glas {
  fill: none;
  stroke: var(--page-text);
  stroke-width: 2;
}
.lauge,
.tropfen {
  fill: #9db8dd;
}
.faellt {
  animation: titration-fall 0.6s ease-in forwards;
}
@keyframes titration-fall {
  to {
    transform: translateY(60px);
    opacity: 0;
  }
}
@media (prefers-reduced-motion: reduce) {
  .faellt {
    animation: none;
  }
}
/* bromothymol blue, the tones of C-05; the word beside the beaker says the same */
.loesung.gelb {
  fill: #fbe04d;
}
.loesung.gruen {
  fill: #4cab4a;
}
.loesung.blau {
  fill: #2b6cb0;
}
.titration-lupe {
  padding: 0 0.6rem;
  border: 3px solid var(--page-muted);
  border-radius: 1.5rem;
}
.titration-lupe ul {
  padding: 0;
  list-style: none;
}
.titration-lupe li {
  min-height: 3.4rem;
}
.titration-zahl {
  display: block;
}
.titration-kugeln {
  display: flex;
  flex-wrap: wrap;
  gap: 2px;
}
.titration-kugeln svg {
  width: 1.4rem;
  height: 1.4rem;
}
/* four ions: each row has its name; the mark is the charge */
.kugel {
  stroke: var(--page-text);
  stroke-width: 1.5;
}
.kugel.h3o {
  fill: #f2a93b;
}
.kugel.cl {
  fill: #4fb286;
}
.kugel.na {
  fill: #a78bfa;
}
.kugel.oh {
  fill: #f08080;
}
.kugel.teil {
  fill-opacity: 0.25;
  stroke-dasharray: 4 3;
}
/* the marks sit on light balls in both modes, so they are always dark */
.zeichen {
  fill: none;
  stroke: #111111;
  stroke-width: 2;
}
.titration-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 0.75rem;
}
.titration button {
  min-width: 44px;
  min-height: 44px;
  padding: 0.3rem 0.8rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.4rem;
  background: var(--page-background);
  color: var(--page-accent);
  font: inherit;
  cursor: pointer;
}
.titration button.haupt {
  background: var(--page-accent);
  color: var(--page-on-accent);
}
.titration button[aria-disabled="true"] {
  border-color: var(--page-border);
  background: var(--page-surface);
  color: var(--page-muted);
  cursor: default;
}
.titration button:focus-visible {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.titration-satz {
  min-height: 4.8em;
}
</style>
