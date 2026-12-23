// Every generator of the pages must not be solvable without the page (lernapps/apps#428, rules §4): over 67 seeds the
// naive solver is wrong in at least 70 %, and no fixed answer is right in more than 30 %.
import { describe, expect, test } from "vite-plus/test";
import { loadSite } from "../node_modules/@lernapps/app-templates/runtime/explainer/load.ts";
import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import type { Task } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/types.ts";
import type { Fraction } from "../node_modules/@lernapps/app-templates/runtime/explainer/fraction.ts";

/** Without the page: take the concentration or the volume of the task as it stands. */
export const naiv: Record<string, (task: Task) => number> = {
  // c times M, as if it were 1 L
  einwaage: (task) =>
    (task.values["c"] as Fraction).toNumber() * (task.values["s"] as unknown as { masse: Fraction }).masse.toNumber(),
  "verduennen-volumen": (task) => (task.values["v1"] as Fraction).toNumber(),
  // the volume as if the solution had 1 mol/L
  "entnahme-volumen": (task) => (task.values["n"] as Fraction).toNumber() * 1000,
  // stops at the first solution, without the dilution
  "ansetzen-und-verduennen": (task) =>
    (task.values["m"] as Fraction).toNumber() /
    (task.values["s"] as unknown as { masse: Fraction }).masse.toNumber() /
    ((task.values["V"] as Fraction).toNumber() / 1000),
  "laugen-bedarf": (task) => (task.values["k"] as Fraction).toNumber(),
  "saeure-konzentration": (task) => (task.values["cl"] as Fraction).toNumber(),
  "schwefelsaeure-volumen": (task) => (task.values["va"] as Fraction).toNumber(),
  "konzentration-berechnen": (task) => (task.values["n"] as Fraction).toNumber(),
  "stoffmenge-berechnen": (task) => (task.values["c"] as Fraction).toNumber(),
};

type Block = { type: string; id?: string; blocks?: readonly Block[] };
const flat = (blocks: readonly Block[]): Block[] => blocks.flatMap((b) => [b, ...flat(b.blocks ?? [])]);

const site = loadSite(".", 0);
const generators = site.chapters
  .flatMap((chapter) => chapter.pages)
  .flatMap((page) => flat(page.blocks as unknown as readonly Block[]))
  .filter((block) => block.type === "generated" && block.id !== "platzhalter");

describe("generators against the naive solver", () => {
  test("every generator has one", () => {
    expect(new Set(generators.map((g) => g.id))).toEqual(new Set(Object.keys(naiv)));
  });

  test.each(generators)("$id", (block) => {
    const tasks = Array.from({ length: 67 }, (_, seed) =>
      generate(block as unknown as Parameters<typeof generate>[0], seed, site.data),
    );
    const answers = tasks.map((task) => (task.answer as Fraction).toNumber());
    const wrong = tasks.filter((task, i) => Math.abs(naiv[block.id!]!(task) - answers[i]!) > 0.001);
    expect(wrong.length).toBeGreaterThanOrEqual(0.7 * tasks.length);
    for (const answer of answers) {
      expect(answers.filter((a) => a === answer).length).toBeLessThanOrEqual(0.3 * tasks.length);
    }
  });
});
