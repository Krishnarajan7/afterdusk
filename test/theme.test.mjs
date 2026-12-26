import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { generate } from "../src/build.mjs";
import { contrast } from "../src/color.mjs";
import { compare } from "../src/compare.mjs";
import { palettes } from "../src/palettes.mjs";
import { distance, lcdRatio, oklabOnLcd } from "../src/screen.mjs";

const between = (value, min, max, label) =>
  assert.ok(
    value >= min && value <= max,
    `${label} is ${value.toFixed(2)}, expected ${min} to ${max}`,
  );

for (const [id, p] of Object.entries(palettes)) {
  test(`${id}: contrast is readable without glare`, () => {
    const on = (name) => contrast(p[name], p.background);
    between(on("text"), 10, 12, "text");
    between(on("comment"), 4.5, 5.5, "comment");
    between(on("string"), 7, 9.1, "string");
    between(on("function"), 9, 10.8, "function");
    for (const name of [
      "keyword",
      "constant",
      "builtin",
      "type",
      "number",
      "property",
      "tag",
      "error",
      "warning",
      "success",
      "info",
    ]) {
      between(on(name), 6, 10, name);
    }
    between(contrast(p.text, p.selection), 4.5, 12, "text on selection");
    between(contrast(p.muted, p.sidebar), 4.5, 8, "muted on sidebar");
    between(contrast(p.muted, p.activity), 4.5, 8, "muted on activity bar");
    between(contrast(p.text, p.activity), 7, 14, "text on activity bar");
    between(contrast(p.text, p.lit), 7, 13, "text on selected row");
    between(contrast(p.error, p.lit), 4.5, 10, "error on selected row");
    between(contrast(p.background, p.accent), 4.5, 12, "activity badge text");
    between(contrast(p.muted, p.raised), 4.5, 7, "muted on popups");
    between(contrast(p.activity, p.button), 4.5, 7, "button text");
    between(
      contrast(p.activity, p.buttonHover),
      4.5,
      7,
      "button text on hover",
    );
    between(contrast(p.focus, p.sidebar), 3, 5, "focus border");
    between(on("importPath"), 6, on("string") - 0.5, "import path");
  });

  test(`${id}: every theme colour is a valid hex value`, async () => {
    const theme = JSON.parse(
      await readFile(new URL(`../themes/${id}.json`, import.meta.url), "utf8"),
    );
    const colours = [
      ...Object.entries(theme.colors),
      ...Object.entries(theme.semanticTokenColors)
        .filter(([k]) => k !== "variable")
        .map(([k, v]) => [k, v.foreground ?? v]),
      ...theme.tokenColors.map((t) => [String(t.scope), t.settings.foreground]),
    ];
    for (const [key, value] of colours)
      assert.match(String(value), /^#[0-9a-f]{6}([0-9a-f]{2})?$/, key);
    // Without this rule, commented-out calls keep their colour. With a colour, constants lose theirs.
    assert.deepEqual(theme.semanticTokenColors.variable, { italic: false });
  });
}

test("contrast matches known values", () => {
  assert.equal(contrast("#ffffff", "#000000").toFixed(1), "21.0");
  assert.equal(contrast("#abb2bf", "#282c34").toFixed(1), "6.6");
});

test("generated files are up to date", async () => {
  for (const [path, content] of Object.entries(await generate())) {
    assert.equal(
      await readFile(new URL(`../${path}`, import.meta.url), "utf8"),
      content,
      `${path}: run npm run build`,
    );
  }
});

for (const [id, p] of Object.entries(palettes)) {
  test(`${id}: survives a cheap LCD`, () => {
    // The dark sides are close to the editor, so the border has to separate them.
    for (const surface of ["background", "sidebar", "activity"]) {
      between(lcdRatio(p.border, p[surface]), 1.5, 3, `border on ${surface}`);
    }
    between(lcdRatio(p.lit, p.sidebar), 1.2, 2, "selected row");
    const roles = [
      "keyword",
      "function",
      "type",
      "string",
      "text",
      "comment",
      "property",
      "constant",
    ];
    const apart = (a, b, min) =>
      between(
        distance(oklabOnLcd(p[a]), oklabOnLcd(p[b])),
        min,
        1,
        `${a} and ${b}`,
      );
    roles.forEach((a, i) =>
      roles.slice(i + 1).forEach((b) => apart(a, b, 0.06)),
    );
    // These often sit side by side, as in `env.SECRET_KEY` and `rest.find()`.
    apart("text", "property", 0.075);
    apart("text", "builtin", 0.05);
    apart("property", "builtin", 0.075);
    apart("property", "constant", 0.1);
    apart("text", "constant", 0.1);
    apart("function", "constant", 0.075);
    apart("function", "builtin", 0.04);
    // `name = "x"` and `count = 3` have to look different at a glance.
    apart("string", "number", 0.12);
    apart("number", "success", 0.06);
    apart("number", "function", 0.06);
    apart("number", "constant", 0.1);
    for (const role of [...roles, "number", "orchid"])
      apart(role, "error", 0.06);
    // A bracket has to stand out from the one around it. After six levels the colours repeat.
    p.brackets.forEach((colour, i) => {
      const next = p.brackets[(i + 1) % p.brackets.length];
      between(
        distance(oklabOnLcd(colour), oklabOnLcd(next)),
        0.09,
        1,
        `bracket levels ${i + 1} and ${i + 2}`,
      );
    });
  });
}

test("AfterDusk is further from known themes than most themes are from each other", async () => {
  const { typical, result } = await compare();
  const topQuarter = typical[Math.floor(0.75 * (typical.length - 1))];
  for (const [id] of Object.entries(palettes)) {
    assert.ok(
      result[id][0].gap > topQuarter * 1.2,
      `${id} is too close to ${result[id][0].id}`,
    );
  }
});
