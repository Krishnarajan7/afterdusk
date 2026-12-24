import { atContrast, oklch } from './color.mjs';

// Each role is [contrast against the editor background, chroma, hue].
const roles = {
  'candidate-1': {
    // Dusk: blue-grey background, amber functions, mauve keywords.
    background: [0.215, 0.014, 262],
    text: [11, 0.014, 262],
    comment: [5, 0.025, 255],
    punctuation: [6, 0.02, 262],
    keyword: [6.8, 0.12, 305],
    function: [9, 0.105, 78],
    string: [8.2, 0.09, 140],
    type: [8.6, 0.085, 195],
    number: [7.4, 0.11, 42],
    property: [8.8, 0.055, 245],
    tag: [7, 0.12, 15],
    accent: [8.5, 0.12, 75],
  },
  'candidate-2': {
    // Calm: near-neutral background and low chroma; only functions and strings carry colour.
    background: [0.21, 0.006, 250],
    text: [10.5, 0.008, 80],
    comment: [4.9, 0.012, 80],
    punctuation: [5.8, 0.008, 80],
    keyword: [6.6, 0.06, 285],
    function: [9, 0.075, 75],
    string: [8, 0.055, 150],
    type: [8.2, 0.05, 220],
    number: [7.4, 0.075, 45],
    property: [9.4, 0.02, 240],
    tag: [7, 0.07, 25],
    accent: [8, 0.09, 70],
  },
  'candidate-3': {
    // Rich: deep indigo background and full colour.
    background: [0.19, 0.024, 280],
    text: [11.4, 0.02, 280],
    comment: [5.1, 0.045, 280],
    punctuation: [6.4, 0.035, 280],
    keyword: [7.2, 0.16, 318],
    function: [8.4, 0.125, 255],
    string: [8.8, 0.13, 145],
    type: [9.2, 0.13, 85],
    number: [7.6, 0.14, 48],
    property: [8.8, 0.08, 205],
    tag: [7, 0.16, 12],
    accent: [8.6, 0.14, 72],
  },
};

function resolve([, { background: [L, C, H], ...rest }]) {
  const background = oklch(L, C, H);
  const palette = {
    background,
    sidebar: oklch(L - 0.025, C, H),
    raised: oklch(L + 0.035, C, H),
    line: oklch(L + 0.025, C, H),
    border: oklch(L + 0.075, C, H),
    selection: oklch(L + 0.13, C + 0.025, H),
    muted: atContrast(5, 0.02, H, background),
    error: atContrast(6.5, 0.15, 22, background),
    warning: atContrast(8.5, 0.12, 85, background),
    success: atContrast(7.8, 0.12, 150, background),
    info: atContrast(7.5, 0.1, 245, background),
    magenta: atContrast(7, 0.12, 325, background),
    cyan: atContrast(8.2, 0.09, 200, background),
  };
  for (const [name, [target, c, h]] of Object.entries(rest)) {
    palette[name] = atContrast(target, c, h, background);
  }
  return palette;
}

export const palettes = Object.fromEntries(
  Object.entries(roles).map((entry) => [entry[0], resolve(entry)]),
);
