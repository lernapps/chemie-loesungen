// Logic of KonzentrationAnzeige, without Vue: c = n / V for a copper sulfate solution. The amount is whole mmol and
// the volume whole mL, so that c in mol/L is their quotient without a unit conversion in floating point.

export const N = { min: 20, max: 100, schritt: 10, start: 40 } as const; // mmol
export const V = { min: 100, max: 500, schritt: 50, start: 200 } as const; // mL

export type Ton = "hell" | "mittel" | "dunkel";

/** A slider value inside its range and on its steps; anything else falls back to the start value. */
export function raste(wert: number, regler: { min: number; max: number; schritt: number; start: number }): number {
  if (!Number.isFinite(wert)) return regler.start;
  const auf = Math.round(wert / regler.schritt) * regler.schritt;
  return Math.min(regler.max, Math.max(regler.min, auf));
}

/** Concentration in mol/L from mmol and mL. */
export function konzentration(n: number, v: number): number {
  return n / v;
}

/** c with two decimals, led by "≈" when that rounds it. */
export function cText(n: number, v: number, dezimal: string): string {
  const rund = (n * 100) % v === 0 ? "" : "≈ ";
  return rund + konzentration(n, v).toFixed(2).replace(".", dezimal);
}

/** mmol as mol with two decimals. */
export function molText(n: number, dezimal: string): string {
  return (n / 1000).toFixed(2).replace(".", dezimal);
}

/** mL as L with three decimals. */
export function literText(v: number, dezimal: string): string {
  return (v / 1000).toFixed(3).replace(".", dezimal);
}

/** Opacity of the blue: grows with c only. An approximation for the eye, not a measured absorbance. */
export function deckung(c: number): number {
  return Math.min(0.92, 0.12 + 0.8 * c);
}

/**
 * GHS05 from c = 0.12 mol/L, about 3 % CuSO4·5H2O (serious eye damage, CLP table 3.3.3); compared in whole numbers.
 * GHS09 needs no rule: it is shown at every setting.
 */
export function aetzend(n: number, v: number): boolean {
  return n * 100 >= 12 * v;
}

/** The colour in words, for those who cannot compare the shades. */
export function ton(c: number): Ton {
  return c < 0.2 ? "hell" : c < 0.5 ? "mittel" : "dunkel";
}

export function fuelle(vorlage: string, werte: Record<string, string | number>): string {
  return vorlage.replace(/\{(\w+)\}/g, (alles, name: string) => String(werte[name] ?? alles));
}
