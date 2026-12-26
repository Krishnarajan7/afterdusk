import { atContrast, oklch } from "./color.mjs";

// Surfaces are [lightness, chroma, hue].
// Every other role is [contrast against the editor background, chroma, hue].
const roles = {
  // Blue language, gold names, watermelon strings, lime numbers, lilac types,
  // copper constants, and pale blue properties to balance the warm colours.
  // Green and red are kept for added, passed, deleted and broken.
  afterdusk: {
    mode: "dark",
    surfaces: {
      background: [0.215, 0.016, 255],
      sidebar: [0.18, 0.016, 264],
      activity: [0.15, 0.018, 270],
      raised: [0.255, 0.02, 255],
      line: [0.25, 0.016, 255],
      border: [0.33, 0.022, 255],
      selection: [0.345, 0.041, 255],
    },
    text: [11.6, 0.01, 80],
    // File names stay a little quieter than the code.
    sideText: [8.5, 0.014, 255],
    comment: [5.4, 0.03, 300],
    punctuation: [6.5, 0.02, 262],
    keyword: [7, 0.11, 240],
    function: [10.4, 0.16, 88],
    // Functions that come with the language: still gold, but softer than yours.
    builtin: [8.6, 0.09, 88],
    string: [7.2, 0.17, 2],
    importPath: [6.6, 0.115, 2],
    type: [8.5, 0.125, 300],
    number: [9.8, 0.18, 121],
    constant: [8.2, 0.12, 58],
    property: [9.5, 0.07, 248],
    tag: [7, 0.11, 240],
    orchid: [7, 0.15, 322],
    accent: [8.5, 0.13, 65],
    // Large or long amber shapes use these calmer versions of the accent.
    focus: [4, 0.075, 65],
    button: [5.6, 0.1, 74],
    buttonHover: [6.1, 0.105, 76],
    debugBar: [2.2, 0.05, 65],
    error: [6, 0.2, 28],
    warning: [8.5, 0.14, 95],
    success: [7.8, 0.15, 150],
    info: [7.5, 0.1, 245],
    magenta: [7, 0.12, 325],
    cyan: [8.2, 0.09, 200],
  },

  // The same hues as ink on off-white paper. The editor is the brightest surface.
  "afterdusk-light": {
    mode: "light",
    surfaces: {
      background: [0.982, 0.004, 85],
      sidebar: [0.957, 0.006, 85],
      activity: [0.935, 0.008, 85],
      raised: [0.993, 0.002, 85],
      line: [0.96, 0.006, 85],
      border: [0.805, 0.012, 85],
      selection: [0.885, 0.045, 250],
    },
    text: [12.6, 0.015, 270],
    sideText: [8.5, 0.015, 270],
    comment: [4.8, 0.03, 300],
    punctuation: [5.4, 0.02, 262],
    keyword: [5.4, 0.15, 252],
    function: [4.6, 0.13, 80],
    builtin: [5.6, 0.07, 80],
    string: [5.2, 0.22, 358],
    importPath: [4.6, 0.15, 358],
    type: [6, 0.2, 298],
    number: [6.2, 0.14, 125],
    constant: [7.2, 0.15, 40],
    property: [7.4, 0.11, 256],
    tag: [5.4, 0.15, 252],
    orchid: [5, 0.2, 325],
    accent: [4.9, 0.13, 58],
    focus: [3.4, 0.11, 65],
    button: [5.2, 0.1, 68],
    buttonHover: [6, 0.1, 68],
    debugBar: [1.35, 0.07, 75],
    error: [6.1, 0.22, 29],
    warning: [5, 0.12, 85],
    success: [4.6, 0.16, 153],
    info: [5.3, 0.13, 245],
    magenta: [5.3, 0.18, 325],
    cyan: [5.2, 0.1, 200],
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

function resolve({ mode, surfaces, ...inks }) {
  const light = mode === "light";
  const palette = { mode };
  for (const [name, surface] of Object.entries(surfaces)) {
    palette[name] = oklch(...surface);
  }
  for (const [name, [target, chroma, hue]] of Object.entries(inks)) {
    palette[name] = atContrast(target, chroma, hue, palette.background);
  }

  // Small grey text appears on every surface, so measure it on the hardest one.
  const hardest = light ? palette.activity : palette.raised;
  palette.muted = atContrast(5, 0.02, surfaces.background[2], hardest);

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
  palette.lit = mix(palette.sidebar, palette.accent, 0.17);
  palette.litHover = mix(palette.sidebar, palette.text, 0.07);

  // These have to flip between dark and light.
  palette.onAccent = palette.background;
  palette.onButton = light ? palette.background : palette.activity;
  // The accent is ink on a light theme, too dark to put behind words.
  palette.marker = light ? oklch(0.83, 0.15, 80) : palette.accent;
  palette.shadow = light ? "#00000022" : "#00000066";
  palette.scrollShadow = light ? "#0000001a" : "#00000055";
  palette.ansiBlack = light ? palette.text : palette.border;
  palette.ansiWhite = light ? palette.muted : palette.text;
  return palette;
}

export const palettes = Object.fromEntries(
  Object.entries(roles).map(([id, role]) => [id, resolve(role)]),
);
