// A rough model of a cheap LCD: weak colours, plus grey light from the
// backlight and room reflections. The blind test page uses the same numbers.
export const CHEAP_LCD = { colour: 0.7, flare: 0.03 };

const toLinear = (v) =>
  v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;

export function linearOnLcd(hex, { colour, flare } = CHEAP_LCD) {
  const rgb = [1, 3, 5].map((i) =>
    toLinear(parseInt(hex.slice(i, i + 2), 16) / 255),
  );
  const grey = 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
  return rgb.map((v) => (grey + (v - grey) * colour + flare) / (1 + flare));
}

export function lcdRatio(a, b) {
  const [hi, lo] = [a, b]
    .map((hex) => {
      const [r, g, bl] = linearOnLcd(hex);
      return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
    })
    .sort((x, y) => y - x);
  return hi / lo;
}

export function linearToOklab([r, g, b]) {
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export const oklab = (hex) =>
  linearToOklab(linearOnLcd(hex, { colour: 1, flare: 0 }));
export const oklabOnLcd = (hex) => linearToOklab(linearOnLcd(hex));
export const distance = (a, b) => Math.hypot(...a.map((v, i) => v - b[i]));
