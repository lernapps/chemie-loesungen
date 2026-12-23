<script setup lang="ts">
// Water molecules pull ions out of the crystal and surround them: 4 steps on the particle level. Shows only, no
// answer. Geometry in AufloesenAnzeige.ts; level mark and balls in the style of TitrationAnzeige (lernapps/apps#428).
import { computed, ref, useId } from "vue";
import {
  BREITE,
  HOEHE,
  H_RADIUS,
  O_RADIUS,
  RADIUS,
  SCHRITTE,
  fuelle,
  klemmen,
  stand,
  wasserstoffe,
} from "./AufloesenAnzeige.ts";

defineOptions({ nojs: "caption" });

const props = defineProps<{
  texte: {
    ebene: string;
    /** "Schritt {n} von {m}:" */
    schritt: string;
    zurueck: string;
    weiter: string;
    /** Name of the picture for screen readers */
    bild: string;
    /** "Im Bild: {na} Na⁺ und {cl} Cl⁻" */
    zaehlung: string;
    wasser: string;
    modell: string;
  };
  /** One sentence per step, exactly four. */
  saetze: string[];
}>();

const NAMEN = { na: "Na⁺", cl: "Cl⁻" } as const;
/** A molecule at the origin, its H to the right. */
const H = wasserstoffe({ x: 0, y: 0, winkel: 0 });

const schritt = ref(0);
const bild = computed(() => stand(schritt.value));
const titelId = useId();
const satz = computed(
  () => `${fuelle(props.texte.schritt, { n: schritt.value + 1, m: SCHRITTE })} ${props.saetze[schritt.value]}`,
);
const zaehlung = computed(() =>
  fuelle(props.texte.zaehlung, {
    na: bild.value.ionen.filter((i) => i.art === "na").length,
    cl: bild.value.ionen.filter((i) => i.art === "cl").length,
  }),
);

function gehe(delta: number): void {
  schritt.value = klemmen(schritt.value + delta);
}
</script>

<template>
  <div class="aufloesen">
    <p>
      <span class="aufloesen-marke">{{ texte.ebene }}</span>
    </p>
    <svg class="aufloesen-bild" :viewBox="`0 0 ${BREITE} ${HOEHE}`" role="img" :aria-labelledby="titelId">
      <title :id="titelId">{{ texte.bild }}</title>
      <g
        v-for="(w, i) in bild.wasser"
        :key="`w${i}`"
        class="aufloesen-teil"
        :style="{ transform: `translate(${w.x}px, ${w.y}px) rotate(${w.winkel}deg)` }"
      >
        <circle class="aufloesen-o" :r="O_RADIUS" />
        <circle v-for="(h, k) in H" :key="k" class="aufloesen-h" :cx="h.x" :cy="h.y" :r="H_RADIUS" />
      </g>
      <g
        v-for="(ion, i) in bild.ionen"
        :key="`i${i}`"
        class="aufloesen-teil"
        :style="{ transform: `translate(${ion.x}px, ${ion.y}px)` }"
      >
        <circle :class="`aufloesen-${ion.art}`" :r="RADIUS[ion.art]" />
        <text :class="`aufloesen-name-${ion.art}`">{{ NAMEN[ion.art] }}</text>
      </g>
    </svg>
    <p class="aufloesen-legende">
      <svg viewBox="-9 -12 26 24" aria-hidden="true">
        <circle class="aufloesen-o" :r="O_RADIUS" />
        <circle v-for="(h, k) in H" :key="k" class="aufloesen-h" :cx="h.x" :cy="h.y" :r="H_RADIUS" />
      </svg>
      {{ texte.wasser }}
    </p>
    <p class="aufloesen-satz" aria-live="polite">{{ satz }}</p>
    <div class="aufloesen-knoepfe">
      <button type="button" :aria-disabled="schritt === 0" @click="gehe(-1)">
        {{ texte.zurueck }}
      </button>
      <button type="button" class="haupt" :aria-disabled="schritt === SCHRITTE - 1" @click="gehe(1)">
        {{ texte.weiter }}
      </button>
    </div>
    <p class="aufloesen-klein">{{ zaehlung }}. {{ texte.modell }}</p>
  </div>
</template>

<style scoped>
.aufloesen {
  max-width: 34rem;
}
/* fixed pair of colours with enough contrast on a light and on a dark page */
.aufloesen-marke {
  padding: 0 0.6rem;
  border-radius: 1rem;
  background: #1d4ed8;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 700;
}
.aufloesen-bild {
  display: block;
  width: 100%;
  height: auto;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
}
.aufloesen-teil {
  transition: transform 0.9s ease-in-out;
}
@media (prefers-reduced-motion: reduce) {
  .aufloesen-teil {
    transition: none;
  }
}
.aufloesen circle {
  stroke: var(--page-text);
  stroke-width: 1;
}
/* second mark besides the colour: size and the name on each ion */
.aufloesen-o {
  fill: #e57373;
}
.aufloesen-h {
  fill: #ffffff;
}
.aufloesen-na {
  fill: #a78bfa;
}
.aufloesen-cl {
  fill: #4fb286;
}
/* the names sit on light balls in both modes, so they are always dark */
.aufloesen-bild text {
  fill: #111111;
  font-weight: 700;
  text-anchor: middle;
  dominant-baseline: central;
}
.aufloesen-name-na {
  font-size: 10px;
}
.aufloesen-name-cl {
  font-size: 13px;
}
.aufloesen-legende {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}
.aufloesen-legende svg {
  flex: none;
  width: 1.8rem;
  height: 1.6rem;
}
.aufloesen-satz {
  min-height: 6.4em;
}
.aufloesen-knoepfe {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}
.aufloesen button {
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
.aufloesen button.haupt {
  background: var(--page-accent);
  color: var(--page-on-accent);
}
.aufloesen button[aria-disabled="true"] {
  border-color: var(--page-border);
  background: var(--page-surface);
  color: var(--page-muted);
  cursor: default;
}
.aufloesen button:focus-visible {
  outline: 3px solid var(--page-text);
  outline-offset: 2px;
}
.aufloesen-klein {
  color: var(--page-muted);
  font-size: 0.85rem;
}
</style>
