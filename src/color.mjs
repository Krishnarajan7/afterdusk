// OKLCH helpers. Colours are picked by hue, chroma and the contrast they must reach.
const toLinear = (v) =>
  v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
const toGamma = (v) =>
  v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055;

export function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) =>
    toLinear(parseInt(hex.slice(i, i + 2), 16) / 255),
  );
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

function oklchToLinearRgb(L, C, H) {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
}

export function oklch(L, C, H) {
  // Lower the chroma until the colour fits in sRGB, so the hue never shifts.
  let rgb = oklchToLinearRgb(L, C, H);
  while (C > 0 && rgb.some((v) => v < -0.0005 || v > 1.0005)) {
    C = Math.max(0, C - 0.002);
    rgb = oklchToLinearRgb(L, C, H);
  }
  return (
    "#" +
    rgb
      .map((v) =>
        Math.round(toGamma(Math.min(1, Math.max(0, v))) * 255)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  );
}

/** The colour of this hue and chroma that has the wanted contrast on the background. */
export function atContrast(target, C, H, background) {
  // On dark, more contrast means lighter. On light, it means darker.
  const onDark = luminance(background) < 0.18;
  let weak = onDark ? 0 : 1;
  let strong = onDark ? 1 : 0;
  for (let i = 0; i < 30; i++) {
    const mid = (weak + strong) / 2;
    if (contrast(oklch(mid, C, H), background) < target) weak = mid;
    else strong = mid;
  }
  return oklch(strong, C, H);
}
