import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import { generate } from '../src/build.mjs';
import { contrast } from '../src/color.mjs';
import { palettes } from '../src/palettes.mjs';

const between = (value, min, max, label) =>
  assert.ok(value >= min && value <= max, `${label} is ${value.toFixed(2)}, expected ${min} to ${max}`);

for (const [id, p] of Object.entries(palettes)) {
  test(`${id}: contrast is readable without glare`, () => {
    const on = (name) => contrast(p[name], p.background);
    between(on('text'), 10, 12, 'text');
    between(on('comment'), 4.5, 5.5, 'comment');
    between(on('string'), 7, 9.1, 'string');
    for (const name of ['keyword', 'function', 'type', 'number', 'property', 'tag', 'error', 'warning', 'success', 'info']) {
      between(on(name), 6, 10, name);
    }
    between(contrast(p.text, p.selection), 4.5, 12, 'text on selection');
    between(contrast(p.muted, p.sidebar), 4.5, 7, 'muted on sidebar');
    between(contrast(p.background, p.accent), 4.5, 12, 'button text');
  });

  test(`${id}: every theme colour is a valid hex value`, async () => {
    const theme = JSON.parse(await readFile(new URL(`../themes/${id}.json`, import.meta.url), 'utf8'));
    const colours = [
      ...Object.entries(theme.colors),
      ...Object.entries(theme.semanticTokenColors),
      ...theme.tokenColors.map((t) => [String(t.scope), t.settings.foreground]),
    ];
    for (const [key, value] of colours) assert.match(String(value), /^#[0-9a-f]{6}([0-9a-f]{2})?$/, key);
  });
}

test('contrast matches known values', () => {
  assert.equal(contrast('#ffffff', '#000000').toFixed(1), '21.0');
  assert.equal(contrast('#abb2bf', '#282c34').toFixed(1), '6.6');
});

test('generated files are up to date', async () => {
  for (const [path, content] of Object.entries(await generate())) {
    assert.equal(await readFile(new URL(`../${path}`, import.meta.url), 'utf8'), content, `${path}: run npm run build`);
  }
});
