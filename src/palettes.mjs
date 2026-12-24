import { atContrast, contrast, oklch } from './color.mjs';

// Each role is [contrast against the editor background, chroma, hue].
// Surfaces are [lightness, chroma, hue].
const roles = {
  'candidate-1': {
    // Winner of the first blind test, kept unchanged as the one to beat.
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
  'candidate-4': {
    // Last light: cool steel language, gold names, rose values, lilac types.
    background: [0.215, 0.016, 255],
    sidebar: [0.262, 0.024, 300],
    activity: [0.31, 0.04, 330],
    text: [11, 0.012, 80],
    comment: [5, 0.03, 300],
    punctuation: [6, 0.02, 262],
    keyword: [6.4, 0.1, 240],
    function: [9.8, 0.15, 86],
    string: [8, 0.12, 358],
    type: [8, 0.115, 300],
    number: [7, 0.17, 345],
    property: [9.6, 0.03, 75],
    tag: [6.4, 0.1, 240],
    accent: [8.5, 0.13, 65],
    boldDeclarations: true,
  },
  'candidate-5': {
    // Harbour: petrol background, sand language, lilac strings, aqua names.
    background: [0.22, 0.024, 215],
    sidebar: [0.268, 0.032, 225],
    activity: [0.318, 0.042, 240],
    text: [11, 0.012, 200],
    comment: [5, 0.03, 200],
    punctuation: [6, 0.025, 210],
    keyword: [7, 0.095, 78],
    function: [9.4, 0.125, 180],
    string: [7.6, 0.125, 308],
    type: [8.8, 0.115, 45],
    number: [7.2, 0.17, 345],
    property: [9.4, 0.035, 215],
    tag: [7, 0.095, 78],
    accent: [8.5, 0.12, 50],
    boldDeclarations: true,
  },
  'candidate-6': {
    // Two lights: names are warm, values are cool, the language is quiet.
    background: [0.21, 0.012, 285],
    sidebar: [0.258, 0.02, 270],
    activity: [0.306, 0.034, 255],
    text: [10.8, 0.012, 60],
    comment: [4.9, 0.02, 60],
    punctuation: [5.6, 0.014, 60],
    keyword: [6, 0.06, 350],
    function: [9.4, 0.14, 62],
    string: [8.4, 0.11, 215],
    type: [8, 0.15, 345],
    number: [7, 0.14, 270],
    property: [9.6, 0.028, 50],
    tag: [6, 0.06, 350],
    accent: [8.5, 0.12, 50],
    boldDeclarations: true,
  },
};

function resolve({ background: [L, C, H], sidebar, activity, boldDeclarations = false, ...rest }) {
  const background = oklch(L, C, H);
  const side = sidebar ? oklch(...sidebar) : oklch(L - 0.025, C, H);
  const bar = activity ? oklch(...activity) : side;
  const top = sidebar ? sidebar[0] : L;
  // Small grey text appears on every surface, so measure it on the lightest one.
  const lightest = [background, side, bar].sort((a, b) => contrast(b, '#000000') - contrast(a, '#000000'))[0];
  const palette = {
    background,
    sidebar: side,
    activity: bar,
    raised: oklch(top + 0.035, C, H),
    line: oklch(L + (sidebar ? 0.035 : 0.025), C, H),
    border: oklch(top + (sidebar ? 0.1 : 0.075), C, H),
    selection: oklch(L + 0.13, C + 0.025, H),
    muted: atContrast(5, 0.02, H, lightest),
    error: atContrast(6.5, 0.17, 25, background),
    warning: atContrast(8.5, 0.14, 95, background),
    success: atContrast(7.8, 0.15, 150, background),
    info: atContrast(7.5, 0.1, 245, background),
    magenta: atContrast(7, 0.12, 325, background),
    cyan: atContrast(8.2, 0.09, 200, background),
    boldDeclarations,
  };
  for (const [name, [target, c, h]] of Object.entries(rest)) {
    palette[name] = atContrast(target, c, h, background);
  }
  return palette;
}

export const palettes = Object.fromEntries(
  Object.entries(roles).map(([id, role]) => [id, resolve(role)]),
);
