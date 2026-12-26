import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { bundledThemes, createHighlighter } from "shiki";
import { palettes } from "./palettes.mjs";
import { CHEAP_LCD } from "./screen.mjs";
import { createTheme } from "./theme.mjs";

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

/** The themes people can pick. `package.json` lists the same ones. */
export const VARIANTS = [
  { id: "afterdusk", name: "AfterDusk", palette: "afterdusk" },
  {
    id: "afterdusk-italic",
    name: "AfterDusk Italic",
    palette: "afterdusk",
    italic: true,
  },
  {
    id: "afterdusk-light",
    name: "AfterDusk Light",
    palette: "afterdusk-light",
  },
  {
    id: "afterdusk-light-italic",
    name: "AfterDusk Light Italic",
    palette: "afterdusk-light",
    italic: true,
  },
];

const RIVALS = ["github-dark-default", "one-dark-pro", "tokyo-night"];
const SAMPLES = [
  ["InvoiceList.tsx", "tsx"],
  ["report.py", "python"],
  ["cart.dart", "dart"],
  ["OrderController.php", "php"],
  ["card.css", "css"],
];

/** Every generated file, as path -> content. The tests compare this with the files on disk. */
export async function generate() {
  const files = {};
  for (const { id, name, palette, italic } of VARIANTS) {
    const theme = createTheme(name, palettes[palette], { italic });
    files[`themes/${id}.json`] = JSON.stringify(theme, null, 2) + "\n";
  }

  // The blind test compares dark themes only.
  const own = [createTheme("AfterDusk", palettes.afterdusk)];

  const rivals = await Promise.all(
    RIVALS.map(async (id) => (await bundledThemes[id]()).default),
  );
  const themes = [...own, ...rivals];
  const highlighter = await createHighlighter({
    themes: structuredClone(themes),
    langs: SAMPLES.map(([, lang]) => lang),
  });

  const samples = await Promise.all(
    SAMPLES.map(async ([file, lang]) => ({
      file,
      lang,
      code: (await read(`blind-test/samples/${file}`)).trimEnd(),
    })),
  );

  // The LCD model as an SVG colour matrix, so the page shows what the checks measure.
  const { colour, flare } = CHEAP_LCD;
  const lcdMatrix = [0, 1, 2]
    .flatMap((row) => [
      ...[0.2126, 0.7152, 0.0722].map(
        (w, col) =>
          (w * (1 - colour) + (row === col ? colour : 0)) / (1 + flare),
      ),
      0,
      flare / (1 + flare),
    ])
    .concat([0, 0, 0, 1, 0])
    .map((v) => Number(v.toFixed(4)))
    .join(" ");

  const data = {
    samples: samples.map(({ file }) => file),
    themes: themes.map((theme, i) => {
      const c = theme.colors;
      const pick = (...keys) => keys.map((k) => c[k]).find(Boolean);
      const bg = c["editor.background"];
      const fg = pick("editor.foreground", "foreground");
      const side = pick("sideBar.background") ?? bg;
      return {
        name: theme.displayName ?? theme.name,
        ours: i < own.length,
        ui: {
          bg,
          fg,
          side,
          sideFg: pick("sideBar.foreground", "foreground") ?? fg,
          selected:
            pick(
              "list.activeSelectionBackground",
              "list.inactiveSelectionBackground",
            ) ?? bg,
          selectedFg:
            pick("list.activeSelectionForeground", "sideBar.foreground") ?? fg,
          tabs: pick("editorGroupHeader.tabsBackground") ?? side,
          tab: pick("tab.activeBackground") ?? bg,
          tabFg: pick("tab.activeForeground") ?? fg,
          tabTop: pick("tab.activeBorderTop") ?? "transparent",
          border:
            pick("sideBar.border", "editorGroup.border", "panel.border") ??
            "transparent",
          lineNo: pick("editorLineNumber.foreground") ?? fg,
          activity: pick("activityBar.background") ?? side,
          activityFg: pick("activityBar.foreground") ?? fg,
          status: pick("statusBar.background") ?? side,
          statusFg: pick("statusBar.foreground") ?? fg,
        },
        code: samples.map(({ code, lang }) =>
          highlighter.codeToHtml(code, { lang, theme: theme.name }),
        ),
      };
    }),
  };
  highlighter.dispose();

  const json = JSON.stringify(data).replaceAll("<", "\\u003c");
  const template = await read("blind-test/template.html");
  files["blind-test/index.html"] = template
    .replace("LCD_MATRIX", lcdMatrix)
    .replace("/*DATA*/null", () => json);
  return files;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  await rm(new URL("themes/", root), { recursive: true, force: true });
  await mkdir(new URL("themes/", root));
  for (const [path, content] of Object.entries(await generate())) {
    await writeFile(new URL(path, root), content);
    console.log("wrote", path);
  }
}
