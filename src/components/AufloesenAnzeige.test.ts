import { describe, expect, test } from "vite-plus/test";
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
import type { Punkt } from "./AufloesenAnzeige.ts";

const ALLE = Array.from({ length: SCHRITTE }, (_, s) => s);
const abstand = (a: Punkt, b: Punkt) => Math.hypot(a.x - b.x, a.y - b.y);

describe("AufloesenAnzeige", () => {
  test("nothing disappears: 4 Na⁺, 4 Cl⁻ and 32 water molecules in every step", () => {
    for (const s of ALLE) {
      const { ionen, wasser } = stand(s);
      expect(ionen.filter((i) => i.art === "na")).toHaveLength(4);
      expect(ionen.filter((i) => i.art === "cl")).toHaveLength(4);
      expect(wasser).toHaveLength(32);
    }
  });

  test("dipoles the right way round: O to the cation, H to the anion", () => {
    for (const s of ALLE) {
      const { ionen, wasser } = stand(s);
      for (const w of wasser) {
        if (w.an === undefined) continue;
        const ion = ionen[w.an]!;
        const h = wasserstoffe(w).map((p) => abstand(p, ion));
        const o = abstand(w, ion);
        if (ion.art === "na") expect(Math.min(...h)).toBeGreaterThan(o);
        else expect(Math.min(...h)).toBeLessThan(o - 9);
      }
    }
  });

  test("crystal, then corners, then every ion with its own shell", () => {
    const frei = (s: number) => stand(s).ionen.filter((i) => i.frei);
    expect(stand(0).wasser.every((w) => w.an === undefined)).toBe(true);
    expect(stand(1).wasser.filter((w) => w.an !== undefined)).toHaveLength(12);
    expect(frei(1)).toHaveLength(0);
    expect(frei(2).map((i) => i.art)).toEqual(["na", "cl"]);
    expect(frei(3)).toHaveLength(8);
    for (let i = 0; i < 8; i++) expect(stand(3).wasser.filter((w) => w.an === i)).toHaveLength(4);
  });

  test("readable picture: everything inside, no atoms of different particles on top of each other", () => {
    for (const s of ALLE) {
      const { ionen, wasser } = stand(s);
      const kugeln = [
        ...ionen.map((i, n) => ({ ...i, r: RADIUS[i.art], teil: `i${n}` })),
        ...wasser.flatMap((w, n) => [
          { x: w.x, y: w.y, r: O_RADIUS, teil: `w${n}` },
          ...wasserstoffe(w).map((h) => ({ ...h, r: H_RADIUS, teil: `w${n}` })),
        ]),
      ];
      const fehler: string[] = [];
      for (const [n, a] of kugeln.entries()) {
        if (a.x < a.r || a.y < a.r || a.x > BREITE - a.r || a.y > HOEHE - a.r)
          fehler.push(`step ${s}: ${a.teil} outside`);
        for (const b of kugeln.slice(n + 1))
          // lattice neighbours touch by less than 1 unit of tolerance
          if (a.teil !== b.teil && abstand(a, b) < a.r + b.r - 1) fehler.push(`step ${s}: ${a.teil} on ${b.teil}`);
      }
      expect(fehler).toEqual([]);
    }
  });

  test("steps are clamped, texts filled", () => {
    expect([klemmen(-1), klemmen(9), klemmen(Number.NaN)]).toEqual([0, 3, 0]);
    expect(fuelle("Schritt {n} von {m} {x}", { n: 1, m: 4 })).toBe("Schritt 1 von 4 {x}");
  });
});
