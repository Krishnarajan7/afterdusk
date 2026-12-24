import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { bundledThemes, createHighlighter } from 'shiki';
import { palettes } from './palettes.mjs';
import { createTheme } from './theme.mjs';

const root = new URL('../', import.meta.url);
const read = (path) => readFile(new URL(path, root), 'utf8');

const RIVALS = ['one-dark-pro', 'github-dark-default', 'tokyo-night'];
const SAMPLES = [
  ['InvoiceList.tsx', 'tsx'],
  ['report.py', 'python'],
  ['cart.dart', 'dart'],
  ['OrderController.php', 'php'],
  ['card.css', 'css'],
];

/** Every generated file, as path -> content. The tests compare this with the files on disk. */
export async function generate() {
  const files = {};
  const own = Object.entries(palettes).map(([id, p]) =>
    createTheme(id.replace('candidate-', 'Afterdusk Candidate '), p));
  Object.keys(palettes).forEach((id, i) => {
    files[`themes/${id}.json`] = JSON.stringify(own[i], null, 2) + '\n';
  });

  const rivals = await Promise.all(RIVALS.map(async (id) => (await bundledThemes[id]()).default));
  const themes = [...own, ...rivals];
  const highlighter = await createHighlighter({
    themes: structuredClone(themes),
    langs: SAMPLES.map(([, lang]) => lang),
  });

  const samples = await Promise.all(SAMPLES.map(async ([file, lang]) => ({
    file, lang, code: (await read(`blind-test/samples/${file}`)).trimEnd(),
  })));

  const data = {
    samples: samples.map(({ file }) => file),
    themes: themes.map((theme, i) => {
      const c = theme.colors;
      const pick = (...keys) => keys.map((k) => c[k]).find(Boolean);
      const bg = c['editor.background'];
      const fg = pick('editor.foreground', 'foreground');
      const side = pick('sideBar.background') ?? bg;
      return {
        name: theme.displayName ?? theme.name,
        ours: i < own.length,
        ui: {
          bg, fg, side,
          sideFg: pick('sideBar.foreground', 'foreground') ?? fg,
          selected: pick('list.activeSelectionBackground', 'list.inactiveSelectionBackground') ?? bg,
          selectedFg: pick('list.activeSelectionForeground', 'sideBar.foreground') ?? fg,
          tabs: pick('editorGroupHeader.tabsBackground') ?? side,
          tab: pick('tab.activeBackground') ?? bg,
          tabFg: pick('tab.activeForeground') ?? fg,
          tabTop: pick('tab.activeBorderTop') ?? 'transparent',
          border: pick('sideBar.border', 'editorGroup.border', 'panel.border') ?? 'transparent',
          lineNo: pick('editorLineNumber.foreground') ?? fg,
          status: pick('statusBar.background') ?? side,
          statusFg: pick('statusBar.foreground') ?? fg,
        },
        code: samples.map(({ code, lang }) =>
          highlighter.codeToHtml(code, { lang, theme: theme.name })),
      };
    }),
  };
  highlighter.dispose();

  const json = JSON.stringify(data).replaceAll('<', '\\u003c');
  const template = await read('blind-test/template.html');
  files['blind-test/index.html'] = template.replace('/*DATA*/null', () => json);
  return files;
}

if (process.argv[1] === new URL(import.meta.url).pathname) {
  await mkdir(new URL('themes/', root), { recursive: true });
  for (const [path, content] of Object.entries(await generate())) {
    await writeFile(new URL(path, root), content);
    console.log('wrote', path);
  }
}
