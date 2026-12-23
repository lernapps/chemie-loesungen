// Chemistry of TitrationAnzeige, without Vue: 10,00 mL hydrochloric acid (0,12 mol/L) are titrated with sodium
// hydroxide solution (0,10 mol/L), indicator bromothymol blue. Amounts are whole µmol, volumes whole 0,01 mL, so
// that one hundredth of a millilitre of lye is exactly one µmol and nothing is lost in floating point.
// Safety data: NaOH 0,10 mol/L is backed by a data sheet; HCl 0,12 mol/L is an assumption (taken over from
// 0,10 mol/L). The component therefore claims no classification.

/** Acid in the beaker: 10,00 mL · 0,12 mol/L. */
export const SAEURE = 1200;
export const PROBE = 1000;
/** One ball in the magnifier stands for 0,2 mmol. */
export const KUGEL = 200;
/** Lye added after each step, in 0,01 mL: coarse at first, drop by drop (0,05 mL) around the end. */
export const STUFEN = [0, 200, 400, 600, 800, 1000, 1100, 1190, 1195, 1200, 1205, 1400] as const;
export const TROPFEN = 5;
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

export function stand(schritt: number) {
  const i = Math.min(STUFEN.length - 1, Math.max(0, Math.trunc(schritt) || 0));
  const v = STUFEN[i]!;
  const n = ionen(v);
  const wert = ph(v);
  return {
    i,
    v,
    ph: wert,
    farbe: farbe(wert),
    lage: lage(v),
    kugeln: Object.fromEntries(ARTEN.map((a) => [a, menge(n[a])])) as Record<Art, Menge>,
    /** Pairs of H₃O⁺ and OH⁻ that have reacted so far, in balls. */
    reaktionen: menge(Math.min(v, SAEURE)),
    /** What the next step adds, in 0,01 mL; 0 at the last step. */
    zugabe: (STUFEN[i + 1] ?? v) - v,
  };
}

/** Volume in mL with two decimals. */
export function ml(v: number, dezimal: string): string {
  return (v / 100).toFixed(2).replace(".", dezimal);
}

export function fuelle(vorlage: string, werte: Record<string, string | number>): string {
  return vorlage.replace(/\{(\w+)\}/g, (alles, name: string) => String(werte[name] ?? alles));
}
