// Picture geometry of AufloesenAnzeige, without Vue: a flat cut-out of a sodium chloride lattice (4 Na⁺, 4 Cl⁻) and
// 32 water molecules in four steps. Not to scale, a model: in a real solution there are far more water molecules and
// everything is three-dimensional. Each ion ends up with 4 molecules in the picture; the text claims no fixed number.
// Water is a dipole: O (δ−) points to the cation, one H (δ+) of each molecule points to the anion.

export type Art = "na" | "cl";
export interface Punkt {
  x: number;
  y: number;
}
export interface Ion extends Punkt {
  art: Art;
  /** Pulled out of the crystal and surrounded by water. */
  frei: boolean;
}
export interface Wasser extends Punkt {
  /** Direction in degrees from O to the middle between both H (0 = right, 90 = down). */
  winkel: number;
  /** Index of the ion this molecule is oriented to; undefined: moves freely. */
  an?: number;
}

export const BREITE = 340;
export const HOEHE = 230;
export const SCHRITTE = 4;
export const RADIUS: Record<Art, number> = { na: 15, cl: 15 };
export const O_RADIUS = 7;
export const H_RADIUS = 3.6;
const OH = 10;
/** Half of the H-O-H angle of water (104.5°), rounded. */
const HALB = 52;
const JE_ION = 4;

const GITTER = Array.from({ length: 8 }, (_, i) => {
  const c = i % 4;
  const r = Math.floor(i / 4);
  return {
    c,
    r,
    art: ((c + r) % 2 === 0 ? "na" : "cl") as Art,
    x: 119 + 34 * c,
    y: 98 + 34 * r,
  };
});

/** Step 3: the two top corners leave the crystal first. */
const ECKEN: Record<number, Punkt> = { 0: { x: 48, y: 48 }, 3: { x: 292, y: 48 } };

/** Step 4: every ion on its own, cations and anions mixed. */
const GELOEST: Punkt[] = [
  { x: 43, y: 58 },
  { x: 128, y: 62 },
  { x: 213, y: 54 },
  { x: 297, y: 60 },
  { x: 45, y: 170 },
  { x: 126, y: 174 },
  { x: 211, y: 168 },
  { x: 295, y: 172 },
];

const rad = (grad: number) => (grad * Math.PI) / 180;
const polar = (p: Punkt, grad: number, d: number): Punkt => ({
  x: p.x + d * Math.cos(rad(grad)),
  y: p.y + d * Math.sin(rad(grad)),
});

export function wasserstoffe(w: Wasser): [Punkt, Punkt] {
  return [polar(w, w.winkel - HALB, OH), polar(w, w.winkel + HALB, OH)];
}

/** One molecule in the direction `grad` of an ion, correctly oriented. */
function ausrichten(ion: Punkt, art: Art, grad: number, d: number, an: number): Wasser {
  // cation: both H away from the ion; anion: one H exactly towards the ion
  const winkel = art === "na" ? grad : grad + 180 + HALB;
  return { ...polar(ion, grad, d), winkel, an };
}

function huelle(ion: Punkt, art: Art, an: number): Wasser[] {
  const d = art === "na" ? 26 : 29;
  return [225, 315, 45, 135].map((grad) => ausrichten(ion, art, grad, d, an));
}

/** Fixed pseudo-random number in [0, 1), the same on server and browser. */
const zufall = (n: number) => ((n * 7919 + 104729) % 997) / 997;

/** Places for freely moving molecules: away from the crystal and from the two shells of step 3. */
function frei(): Wasser[] {
  const orte: Punkt[] = [];
  for (let y = 16; y <= 214; y += 24.5)
    for (let x = 15; x <= 326; x += 25.8) {
      const imKristall = x > 68 && x < 272 && y > 46 && y < 184;
      const inHuelle = Object.values(ECKEN).some((e) => Math.hypot(e.x - x, e.y - y) < 52);
      if (!imKristall && !inHuelle) orte.push({ x, y });
    }
  return orte
    .map((p, i) => ({ p, i }))
    .sort((a, b) => zufall(a.i) - zufall(b.i))
    .slice(0, GITTER.length * JE_ION)
    .map(({ p, i }) => ({ ...p, winkel: Math.round(zufall(i + 20) * 360) }));
}

/** 4 free places per ion, the nearest ones first, so that molecules move short ways. */
function verteilen(): Wasser[] {
  const rest = frei();
  return GITTER.flatMap((ion) => {
    rest.sort((a, b) => Math.hypot(a.x - ion.x, a.y - ion.y) - Math.hypot(b.x - ion.x, b.y - ion.y));
    return rest.splice(0, JE_ION);
  });
}

const FREI = verteilen();

/** Open sides of a lattice ion (degrees). */
function seiten(c: number, r: number): number[] {
  return [r === 0 ? 270 : 90, ...(c === 0 ? [180] : c === 3 ? [0] : [])];
}

export function klemmen(schritt: number): number {
  return Math.min(SCHRITTE - 1, Math.max(0, Math.trunc(schritt) || 0));
}

export function stand(schritt: number): { ionen: Ion[]; wasser: Wasser[] } {
  const s = klemmen(schritt);
  const ionen: Ion[] = GITTER.map((g, i) => {
    const weg = s === 3 ? GELOEST[i] : s === 2 ? ECKEN[i] : undefined;
    return { art: g.art, x: weg?.x ?? g.x, y: weg?.y ?? g.y, frei: weg !== undefined };
  });
  const wasser = ionen.flatMap((ion, i) => {
    const eigene = FREI.slice(i * JE_ION, (i + 1) * JE_ION);
    if (ion.frei) return huelle(ion, ion.art, i);
    if (s === 0) return eigene;
    const { c, r } = GITTER[i]!;
    const offen = seiten(c, r);
    const d = ion.art === "na" ? 24 : 29;
    return eigene.map((w, k) => (offen[k] === undefined ? w : ausrichten(ion, ion.art, offen[k], d, i)));
  });
  return { ionen, wasser };
}

export function fuelle(vorlage: string, werte: Record<string, string | number>): string {
  return vorlage.replace(/\{(\w+)\}/g, (alles, name: string) => String(werte[name] ?? alles));
}
