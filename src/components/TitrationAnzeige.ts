// Chemistry of TitrationAnzeige, without Vue: 10,00 mL hydrochloric acid (0,124 mol/L) are titrated with sodium
// hydroxide solution (0,10 mol/L), indicator bromothymol blue. Amounts are whole µmol, volumes whole 0,01 mL, so
// that one hundredth of a millilitre of lye is exactly one µmol and nothing is lost in floating point.
// Safety data: skin, eyes and airways are below the limits of Regulation (EC) 1272/2008, Annex VI (HCl about 0,45 %:
// index 017-002-01-X; NaOH about 0,40 %: index 011-002-00-6). Open: H290 (corrosive to metals) for HCl 0,124 mol/L. The
// component claims no classification.

/** Acid in the beaker: 10,00 mL · 0,124 mol/L. */
export const SAEURE = 1240;
export const PROBE = 1000;
/** One ball in the magnifier stands for 0,2 mmol. */
export const KUGEL = 200;
/** What the learner can let out of the burette, in 0,01 mL: 2 mL, half a mL, one drop. */
export const ZUGABEN = [200, 50, 5] as const;
export const TROPFEN = 5;
/** The burette holds 16 mL. */
export const VOLL = 1600;
const KW = 1e-14;

export interface Menge {
  /** Whole balls. */
  voll: number;
  /** A further, incomplete ball (drawn dashed, never smaller). */
  teil: boolean;
}

export type Art = "h3o" | "cl" | "na" | "oh";
export const ARTEN: readonly Art[] = ["h3o", "cl", "na", "oh"];

export type Farbe = "gelb" | "gruen" | "blau";
export type Lage = "start" | "sauer" | "knapp" | "neutral" | "ueber";

function menge(mikromol: number): Menge {
  return { voll: Math.floor(mikromol / KUGEL), teil: mikromol % KUGEL !== 0 };
}

/** Ions in the beaker in µmol after `v` (0,01 mL) of lye. Water's own ions are far too few to show. */
export function ionen(v: number): Record<Art, number> {
  return { h3o: Math.max(0, SAEURE - v), cl: SAEURE, na: v, oh: Math.max(0, v - SAEURE) };
}

/** pH of the ideal solution at 25 °C, including the self-ionisation of water (no activity coefficients). */
export function ph(v: number): number {
  const d = (SAEURE - v) / 1000 / (PROBE + v) / 0.01; // mol/L of acid left over (negative: lye)
  const wurzel = Math.sqrt(d * d + 4 * KW);
  // the form without cancellation on either side of the end point
  return -Math.log10(d >= 0 ? (d + wurzel) / 2 : (2 * KW) / (wurzel - d));
}

/** Bromothymol blue: yellow below pH 6,0, blue above pH 7,6, green between. */
export function farbe(wert: number): Farbe {
  return wert < 6 ? "gelb" : wert > 7.6 ? "blau" : "gruen";
}

export function lage(v: number): Lage {
  if (v === 0) return "start";
  if (v > SAEURE) return "ueber";
  if (v === SAEURE) return "neutral";
  return SAEURE - v < KUGEL ? "knapp" : "sauer";
}

export function stand(v: number) {
  const n = ionen(v);
  return {
    v,
    farbe: farbe(ph(v)),
    lage: lage(v),
    kugeln: Object.fromEntries(ARTEN.map((a) => [a, menge(n[a])])) as Record<Art, Menge>,
  };
}

/** The volume after letting out `zugabe` more; unchanged when the burette does not hold that much. */
export function zugeben(v: number, zugabe: number): number {
  return v + zugabe > VOLL ? v : v + zugabe;
}

/** Volume in mL with two decimals. */
export function ml(v: number, dezimal: string): string {
  return (v / 100).toFixed(2).replace(".", dezimal);
}

export function fuelle(vorlage: string, werte: Record<string, string | number>): string {
  return vorlage.replace(/\{(\w+)\}/g, (alles, name: string) => String(werte[name] ?? alles));
}
