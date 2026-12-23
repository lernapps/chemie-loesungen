import { describe, expect, test } from "vite-plus/test";
import {
  ARTEN,
  KUGEL,
  SAEURE,
  STUFEN,
  TROPFEN,
  farbe,
  fuelle,
  ionen,
  lage,
  ml,
  ph,
  stand,
} from "./TitrationAnzeige.ts";

describe("TitrationAnzeige", () => {
  test("acid: 10,00 mL · 0,12 mol/L = 1,2 mmol = 6 balls, neutralised by 12,00 mL of 0,10 mol/L", () => {
    expect(SAEURE).toBe(10 * 0.12 * 1000);
    expect(SAEURE / KUGEL).toBe(6);
    expect(ionen(1200)).toEqual({ h3o: 0, cl: 1200, na: 1200, oh: 0 });
  });

  test("charge balance and reaction bookkeeping at every step", () => {
    for (const v of STUFEN) {
      const n = ionen(v);
      expect(n.h3o + n.na).toBe(n.cl + n.oh);
      expect(n.h3o === 0 || n.oh === 0).toBe(true);
    }
  });

  test("pH, recalculated by hand (ideal solution)", () => {
    const soll = [0.92, 1.08, 1.24, 1.43, 1.65, 2.0, 2.32, 3.34, 3.64, 7.0, 10.36, 11.92];
    expect(STUFEN.map((v) => ph(v))).toHaveLength(soll.length);
    STUFEN.forEach((v, i) => expect(ph(v)).toBeCloseTo(soll[i]!, 2));
  });

  test("colour of bromothymol blue turns with one drop on each side of 12,00 mL", () => {
    expect([farbe(5.9), farbe(6), farbe(7.6), farbe(7.7)]).toEqual(["gelb", "gruen", "gruen", "blau"]);
    expect(STUFEN.map((_, i) => stand(i).farbe)).toEqual([...Array<string>(9).fill("gelb"), "gruen", "blau", "blau"]);
    expect([1195, 1200, 1205].map((v) => STUFEN.includes(v as 1200))).toEqual([true, true, true]);
    expect([stand(8).zugabe, stand(9).zugabe]).toEqual([TROPFEN, TROPFEN]);
  });

  test("balls as in the sketch; a part of a ball is marked, never shrunk", () => {
    const voll = (i: number) => ARTEN.map((a) => stand(i).kugeln[a].voll);
    expect(voll(0)).toEqual([6, 6, 0, 0]);
    expect(voll(3)).toEqual([3, 6, 3, 0]);
    expect(voll(9)).toEqual([0, 6, 6, 0]);
    expect(voll(11)).toEqual([0, 6, 7, 1]);
    expect(stand(3).reaktionen).toEqual({ voll: 3, teil: false });
    expect(stand(6).kugeln.h3o).toEqual({ voll: 0, teil: true });
    expect(stand(6).kugeln.na).toEqual({ voll: 5, teil: true });
    expect(stand(10).kugeln.oh).toEqual({ voll: 0, teil: true });
  });

  test("situations and limits", () => {
    expect([0, 1000, 1100, 1195, 1200, 1205].map(lage)).toEqual([
      "start",
      "sauer",
      "knapp",
      "knapp",
      "neutral",
      "ueber",
    ]);
    expect(stand(-3).v).toBe(0);
    expect(stand(99).v).toBe(1400);
    expect(stand(99).zugabe).toBe(0);
    expect(stand(Number.NaN).v).toBe(0);
  });

  test("texts", () => {
    expect(ml(1195, ",")).toBe("11,95");
    expect(ml(5, ".")).toBe("0.05");
    expect(fuelle("{n} mL {x}", { n: 2 })).toBe("2 mL {x}");
  });
});
