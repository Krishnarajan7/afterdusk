import { atContrast, oklch } from "./color.mjs";

// Each role is [contrast against the editor background, chroma, hue].
// Surfaces are [lightness, chroma, hue].
const roles = {
  afterdusk: {
    // Blue language, gold names, watermelon strings, lime numbers, lilac types,
    // copper constants, and pale blue properties to balance the warm colours.
    // Green and red are kept for added, passed, deleted and broken.
    background: [0.215, 0.016, 255],
    sidebar: [0.18, 0.016, 264],
    activity: [0.15, 0.018, 270],
    text: [11.6, 0.01, 80],
    comment: [5.4, 0.03, 300],
    punctuation: [6.5, 0.02, 262],
    keyword: [7, 0.11, 240],
    function: [10.4, 0.16, 88],
    // Functions that come with the language: still gold, but softer than yours.
    builtin: [8.6, 0.09, 88],
    string: [7.2, 0.17, 2],
    type: [8.5, 0.125, 300],
    number: [9.8, 0.18, 121],
    constant: [8.2, 0.12, 58],
    property: [9.5, 0.07, 248],
    tag: [7, 0.11, 240],
    accent: [8.5, 0.13, 65],
    // Large or long amber shapes use these calmer versions of the accent.
    focus: [4, 0.075, 65],
    button: [5.6, 0.1, 74],
    buttonHover: [6.1, 0.105, 76],
    debugBar: [2.2, 0.05, 65],
    importPath: [6.6, 0.115, 2],
    orchid: [7, 0.15, 322],
    boldDeclarations: true,
  },
};

function mix(a, b, amount) {
  const part = (hex, i) => parseInt(hex.slice(i, i + 2), 16);
  return (
    "#" +
    [1, 3, 5]
      .map((i) =>
        Math.round(part(a, i) * (1 - amount) + part(b, i) * amount)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

function resolve({
  background: [L, C, H],
  sidebar,
  activity,
  boldDeclarations = false,
  ...rest
}) {
  const background = oklch(L, C, H);
  const side = sidebar ? oklch(...sidebar) : oklch(L - 0.025, C, H);
  const bar = activity ? oklch(...activity) : side;
  // Small grey text appears on every surface, so measure it on the lightest one.
  const raised = oklch(L + 0.04, C + 0.004, H);
  const palette = {
    background,
    sidebar: side,
    activity: bar,
    raised,
    line: oklch(L + 0.035, C, H),
    border: oklch(L + 0.115, C + 0.006, H),
    selection: oklch(L + 0.13, C + 0.025, H),
    muted: atContrast(5, 0.02, H, raised),
    error: atContrast(6, 0.2, 28, background),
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
  // One pair of brackets stays quiet. Nested pairs get a clear colour each.
  palette.brackets = [
    "punctuation",
    "constant",
    "orchid",
    "keyword",
    "constant",
    "orchid",
  ].map((name) => palette[name]);
  // Where you are is lit by the accent, like a lamp on the current row.
  palette.lit = mix(side, palette.accent, 0.17);
  palette.litHover = mix(side, palette.text, 0.07);
  return palette;
}

export const palettes = Object.fromEntries(
  Object.entries(roles).map(([id, role]) => [id, resolve(role)]),
);
