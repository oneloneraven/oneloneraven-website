/** @param {number} seed */
function mulberry32(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

/** @param {() => number} random */
function gaussian(random) {
  return Math.sqrt(-2 * Math.log(1 - random())) * Math.cos(2 * Math.PI * random());
}

/**
 * The flock of squares behind the hero: a seeded, decorative SVG, so every build draws the same flock.
 * @param {{ seed: number, count: number }} options
 * @returns {string}
 */
export function flockSvg({ seed, count }) {
  const random = mulberry32(seed);
  const between = (/** @type {number} */ low, /** @type {number} */ high) => low + (high - low) * random();
  const squares = Array.from({ length: count }, () => {
    const t = random();
    const x = Math.round(t * 1000);
    const y = Math.round(120 + 70 * Math.sin(3.1 * t) + 38 * gaussian(random) * (1 - 0.5 * t));
    const size = Math.round(between(10, 22) * (1 - 0.4 * t));
    const opacity = between(0.25, 0.9).toFixed(2);
    const angle = Math.round(between(-12, 12));
    return `<rect x="${x}" y="${y}" width="${size}" height="${size}" fill-opacity="${opacity}" transform="rotate(${angle} ${x} ${y})"/>`;
  });
  return `<svg class="flock" aria-hidden="true" focusable="false" viewBox="0 0 1000 260" preserveAspectRatio="xMidYMid slice">${squares.join("")}</svg>`;
}
