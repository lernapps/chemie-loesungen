import { describe, expect, test } from "vite-plus/test";
import {
  ARTEN,
  KUGEL,
  SAEURE,
  TROPFEN,
  VOLL,
  ZUGABEN,
  farbe,
  fuelle,
  ionen,
  lage,
  ml,
  ph,
  stand,
  zugeben,
} from "./TitrationAnzeige.ts";

describe("TitrationAnzeige", () => {
  test("acid: 10,00 mL · 0,12 mol/L = 1,2 mmol = 6 balls, neutralised by 12,00 mL of 0,10 mol/L", () => {
    expect(SAEURE).toBe(10 * 0.12 * 1000);
    expect(SAEURE / KUGEL).toBe(6);
    expect(ionen(1200)).toEqual({ h3o: 0, cl: 1200, na: 1200, oh: 0 });
  });

  const volumina = Array.from({ length: VOLL / TROPFEN + 1 }, (_, i) => i * TROPFEN);

  test("charge balance at every volume", () => {
    for (const v of volumina) {
      const n = ionen(v);
      expect(n.h3o + n.na).toBe(n.cl + n.oh);
      expect(n.h3o === 0 || n.oh === 0).toBe(true);
    }
  });

  test("pH, recalculated by hand (ideal solution)", () => {
    const soll = { 0: 0.92, 600: 1.43, 1100: 2.32, 1195: 3.64, 1200: 7.0, 1205: 10.36, 1400: 11.92 };
    for (const [v, wert] of Object.entries(soll)) expect(ph(Number(v))).toBeCloseTo(wert, 2);
  });

  test("colour of bromothymol blue: green only at 12,00 mL, one drop turns it", () => {
    expect([farbe(5.9), farbe(6), farbe(7.6), farbe(7.7)]).toEqual(["gelb", "gruen", "gruen", "blau"]);
    expect(volumina.filter((v) => stand(v).farbe === "gruen")).toEqual([1200]);
    expect([stand(1195).farbe, stand(1205).farbe]).toEqual(["gelb", "blau"]);
  });

  test("balls; a part of a ball is marked, never shrunk", () => {
    const voll = (v: number) => ARTEN.map((a) => stand(v).kugeln[a].voll);
    expect(voll(0)).toEqual([6, 6, 0, 0]);
    expect(voll(600)).toEqual([3, 6, 3, 0]);
    expect(voll(1200)).toEqual([0, 6, 6, 0]);
    expect(voll(1400)).toEqual([0, 6, 7, 1]);
    expect(stand(1100).kugeln.h3o).toEqual({ voll: 0, teil: true });
    expect(stand(1100).kugeln.na).toEqual({ voll: 5, teil: true });
    expect(stand(1205).kugeln.oh).toEqual({ voll: 0, teil: true });
  });

  test("the burette gives 2 mL, 0,5 mL or a drop, never more than it holds", () => {
    expect(ZUGABEN).toEqual([200, 50, TROPFEN]);
    expect(zugeben(1100, 50)).toBe(1150);
    expect(zugeben(1500, 200)).toBe(1500);
    expect(zugeben(1595, 5)).toBe(VOLL);
  });

  test("situations", () => {
    expect([0, 1000, 1100, 1195, 1200, 1205].map(lage)).toEqual([
      "start",
      "sauer",
      "knapp",
      "knapp",
      "neutral",
      "ueber",
    ]);
  });

  test("texts", () => {
    expect(ml(1195, ",")).toBe("11,95");
    expect(ml(5, ".")).toBe("0.05");
    expect(fuelle("{n} mL {x}", { n: 2 })).toBe("2 mL {x}");
  });
});
