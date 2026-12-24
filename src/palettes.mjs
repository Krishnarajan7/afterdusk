import { atContrast, contrast, oklch } from './color.mjs';

// Each role is [contrast against the editor background, chroma, hue].
// Surfaces are [lightness, chroma, hue].
const roles = {
  afterdusk: {
    // Cool steel language, gold names, rose values, lilac types.
    // Green and red are kept for added, passed, deleted and broken.
    background: [0.215, 0.016, 255],
    sidebar: [0.18, 0.016, 264],
    activity: [0.15, 0.018, 270],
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
    // Large or long amber shapes use these calmer versions of the accent.
    focus: [4, 0.075, 65],
    button: [2.2, 0.05, 65],
    buttonHover: [2.4, 0.06, 65],
    importPath: [6, 0.06, 5],
    boldDeclarations: true,
  },
};

function mix(a, b, amount) {
  const part = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
  return '#' + [1, 3, 5]
    .map((i) => Math.round(part(a, i) * (1 - amount) + part(b, i) * amount).toString(16).padStart(2, '0'))
    .join('');
}

function resolve({ background: [L, C, H], sidebar, activity, boldDeclarations = false, ...rest }) {
  const background = oklch(L, C, H);
  const side = sidebar ? oklch(...sidebar) : oklch(L - 0.025, C, H);
  const bar = activity ? oklch(...activity) : side;
  // Small grey text appears on every surface, so measure it on the lightest one.
  const lightest = [background, side, bar].sort((a, b) => contrast(b, '#000000') - contrast(a, '#000000'))[0];
  const palette = {
    background,
    sidebar: side,
    activity: bar,
    raised: oklch(L + 0.04, C + 0.004, H),
    line: oklch(L + 0.035, C, H),
    border: oklch(L + 0.115, C + 0.006, H),
    selection: oklch(L + 0.13, C + 0.025, H),
    muted: atContrast(5, 0.02, H, lightest),
    error: atContrast(6.5, 0.17, 25, background),
    warning: atContrast(8.5, 0.14, 95, background),
    success: atContrast(7.8, 0.15, 150, background),
    info: atContrast(7.5, 0.1, 245, background),
    magenta: atContrast(7, 0.12, 325, background),
    cyan: atContrast(8.2, 0.09, 200, background),
    boldDeclarations,
    // File names stay a little quieter than the code.
    sideText: atContrast(8.5, 0.014, H, background),
  };
  for (const [name, [target, c, h]] of Object.entries(rest)) {
    palette[name] = atContrast(target, c, h, background);
  }
  // Where you are is lit by the accent, like a lamp on the current row.
  palette.lit = mix(side, palette.accent, 0.17);
  palette.litHover = mix(side, palette.text, 0.07);
  return palette;
}

export const palettes = Object.fromEntries(
  Object.entries(roles).map(([id, role]) => [id, resolve(role)]),
);
