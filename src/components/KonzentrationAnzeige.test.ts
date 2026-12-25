import { describe, expect, test } from "vite-plus/test";
import {
  N,
  V,
  aetzend,
  cText,
  deckung,
  fuelle,
  konzentration,
  literText,
  molText,
  raste,
  ton,
} from "./KonzentrationAnzeige.ts";

const stufen = (r: { min: number; max: number; schritt: number }) =>
  Array.from({ length: (r.max - r.min) / r.schritt + 1 }, (_, i) => r.min + i * r.schritt);

describe("KonzentrationAnzeige", () => {
  test("c = n / V, recalculated by hand", () => {
    expect(konzentration(40, 200)).toBe(0.2);
    expect(konzentration(100, 200)).toBe(0.5);
    expect(konzentration(100, 500)).toBe(0.2);
  });

  test("the sliders stay between 0,04 and 1,0 mol/L, below the solubility", () => {
    const alle = stufen(N).flatMap((n) => stufen(V).map((v) => konzentration(n, v)));
    expect(Math.min(...alle)).toBe(0.04);
    expect(Math.max(...alle)).toBe(1);
    expect(stufen(N)).toContain(N.start);
    expect(stufen(V)).toContain(V.start);
  });

  test("GHS05 from 0,12 mol/L on, not below", () => {
    expect(aetzend(30, 250)).toBe(true); // 0,12
    expect(aetzend(40, 350)).toBe(false); // about 0,114
    expect(aetzend(20, 500)).toBe(false); // 0,04
    expect(aetzend(N.start, V.start)).toBe(true);
    expect(aetzend(100, 100)).toBe(true);
  });

  test("more substance or less volume never makes the colour lighter", () => {
    for (const v of stufen(V))
      for (const n of stufen(N).slice(1))
        expect(deckung(konzentration(n, v))).toBeGreaterThan(deckung(konzentration(n - N.schritt, v)));
    for (const n of stufen(N))
      for (const v of stufen(V).slice(1))
        expect(deckung(konzentration(n, v))).toBeLessThan(deckung(konzentration(n, v - V.schritt)));
  });

  test("rounding is marked", () => {
    expect(cText(40, 200, ",")).toBe("0,20");
    expect(cText(20, 300, ",")).toBe("≈ 0,07");
    expect(cText(50, 400, ".")).toBe("≈ 0.13");
    expect(cText(100, 100, ",")).toBe("1,00");
  });

  test("units, words and limits", () => {
    expect([molText(40, ","), literText(200, ",")]).toEqual(["0,04", "0,200"]);
    expect([0.04, 0.2, 0.45, 0.5, 1].map(ton)).toEqual(["hell", "mittel", "mittel", "dunkel", "dunkel"]);
    expect([raste(0, N), raste(999, N), raste(44, N), raste(Number.NaN, V)]).toEqual([20, 100, 40, 200]);
    expect(fuelle("{c} mol/L {x}", { c: "1,00" })).toBe("1,00 mol/L {x}");
  });
});
