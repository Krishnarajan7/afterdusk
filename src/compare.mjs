// How far is each palette from the themes people already know?
import { bundledThemesInfo, createHighlighter } from "shiki";
import { palettes } from "./palettes.mjs";
import { distance, lcdRatio, oklab, oklabOnLcd } from "./screen.mjs";
import { createTheme } from "./theme.mjs";

const CODE =
  '// note\nfunction loadUser(id: Invoice) {\n  const total = 42;\n  return client.name + "hello";\n}';
const WORDS = {
  keyword: "function",
  function: "loadUser",
  type: "Invoice",
  number: "42",
  string: "hello",
  property: "name",
};
const full = (hex) =>
  hex.length === 4
    ? "#" + [...hex.slice(1)].map((c) => c + c).join("")
    : hex.slice(0, 7);

/** Compares the palettes of one mode, "dark" or "light", with the known themes of that mode. */
export async function compare(mode) {
  const own = Object.entries(palettes)
    .filter(([, p]) => p.mode === mode)
    .map(([id, p]) => createTheme(id, p));
  const known = bundledThemesInfo
    .filter((t) => t.type === mode)
    .map((t) => t.id);
  const highlighter = await createHighlighter({
    themes: [...known, ...own],
    langs: ["tsx"],
  });
  const colours = (theme) => {
    const { tokens, fg } = highlighter.codeToTokens(CODE, {
      lang: "tsx",
      theme,
    });
    return Object.values(WORDS).map((word) =>
      oklab(
        full(tokens.flat().find((t) => t.content.includes(word))?.color ?? fg),
      ),
    );
  };
  const gap = (a, b) =>
    a.reduce((sum, colour, i) => sum + distance(colour, b[i]), 0) / a.length;
  const all = known.map((id) => [id, colours(id)]);
  const nearest = (id, own) =>
    all
      .filter(([other]) => other !== id)
      .map(([other, c]) => ({ id: other, gap: gap(own, c) }))
      .sort((a, b) => a.gap - b.gap);
  const typical = all
    .map(([id, c]) => nearest(id, c)[0].gap)
    .sort((a, b) => a - b);
  const result = Object.fromEntries(
    own.map((t) => [t.name, nearest(t.name, colours(t.name)).slice(0, 3)]),
  );
  highlighter.dispose();
  return { typical, result, count: known.length };
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  for (const mode of ["dark", "light"]) {
    const { typical, result, count } = await compare(mode);
    const at = (q) => typical[Math.floor(q * (typical.length - 1))].toFixed(3);
    console.log(
      `\n${count} known ${mode} themes; gap to nearest neighbour: middle ${at(0.5)}, top quarter ${at(0.75)}, largest ${at(1)}`,
    );
    for (const [id, near] of Object.entries(result)) {
      const p = palettes[id];
      console.log(
        `\n${id}: ${near.map((n) => `${n.id} ${n.gap.toFixed(3)}`).join(", ")}`,
      );
      const names = [
        "keyword",
        "function",
        "type",
        "number",
        "string",
        "text",
        "comment",
        "error",
      ];
      const pairs = names
        .flatMap((a, i) =>
          names
            .slice(i + 1)
            .map((b) => [
              `${a}/${b}`,
              distance(oklabOnLcd(p[a]), oklabOnLcd(p[b])),
            ]),
        )
        .sort((x, y) => x[1] - y[1]);
      console.log(
        "  closest roles on a cheap LCD:",
        pairs
          .slice(0, 4)
          .map(([n, d]) => `${n} ${d.toFixed(3)}`)
          .join(", "),
      );
      console.log(
        "  LCD surfaces: editor/sidebar",
        lcdRatio(p.background, p.sidebar).toFixed(2),
        "sidebar/activity",
        lcdRatio(p.sidebar, p.activity).toFixed(2),
        "line",
        lcdRatio(p.line, p.background).toFixed(2),
        "| colours",
        ["background", "sidebar", "activity"].map((k) => p[k]).join(" "),
      );
    }
  }
}
