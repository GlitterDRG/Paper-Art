const size = 436;
const resolution = size * 2;
const turn = Math.PI * 2;
const start = -Math.PI * .75;
const gap = .13;
const sweep = turn - gap;
const profiles = [10.4, 13.4, 10.6, 11.5, 8.5, 11.8, 9.3, 6.3, 7.2, 4.6, 1.15];
const stops = [0, 132, 252, 365];
const clamp = (value: number) => Math.min(1, Math.max(0, value));
let ink: ImageData | undefined;

function grainAt(index: number, seed: number) {
  const hash = Math.imul(index ^ seed, 0x45d9f3b);
  const mixed = Math.imul(hash ^ (hash >>> 16), 0x45d9f3b);
  return ((mixed ^ (mixed >>> 16)) >>> 0) / 2147483648 - 1;
}

function grainAlong(position: number, seed: number) {
  const index = Math.floor(position);
  const fraction = position - index;
  const blend = fraction * fraction * (3 - 2 * fraction);
  return grainAt(index, seed) * (1 - blend) + grainAt(index + 1, seed) * blend;
}

function makeInk(context: CanvasRenderingContext2D): ImageData {
  const image = context.createImageData(resolution, resolution);
  let seed = 241;
  for (let y = 0; y < resolution; y++) {
    for (let x = 0; x < resolution; x++) {
      const dx = (x + .5) / 2 - size / 2;
      const dy = (y + .5) / 2 - size / 2;
      const radius = Math.hypot(dx, dy);
      if (radius < 159 || radius > 201) continue;

      const angle = (Math.atan2(dy, dx) - start + turn + gap / 2) % turn - gap / 2;
      const progress = clamp(angle / sweep);
      const distance = progress * sweep * 179;
      const profile = progress * (profiles.length - 1);
      const segment = Math.min(Math.floor(profile), profiles.length - 2);
      const blend = (1 - Math.cos((profile - segment) * Math.PI)) / 2;
      const center = 179 + 2.3 * Math.sin(progress * 19 + .7) + 1.15 * Math.sin(progress * 39);
      const across = radius - center;
      const tipDistance = (angle - progress * sweep) * center;
      const edge = Math.hypot(across, tipDistance);
      const halfWidth = profiles[segment] * (1 - blend) + profiles[segment + 1] * blend;
      const contour = Math.min(1, halfWidth / 4) * (1.2 * grainAlong(distance / 12 + across * .08, 41)
        + .66 * grainAlong(distance / 3.8 + across * .23, 99));
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const grain = seed / 4294967296;
      const coverage = clamp((halfWidth + contour + (grain - .5) * 1.45 - edge) / 2.1 + .52);
      if (!coverage) continue;

      // Fine grooves follow the direction of the bristles. The paper shows
      // through more at the edges and as the brush runs out of ink.
      const bend = grainAlong(distance / 74, 117);
      const bristles = clamp((grainAlong(across * 1.7 + bend, 33) - .18) * 1.8);
      const dry = .12 + .3 * progress + .25 * clamp(edge / halfWidth) + .2 * grainAlong(distance / 19, 67);
      const pooled = .15 * Math.exp(-Math.abs(angle) * 25);
      const grainPatch = grainAlong(distance / 20 + across * .17, 161);
      const density = (.77 + pooled + .11 * grainPatch + (grain - .5) * .24) * (1 - bristles * dry);
      const tone = 5 * grainPatch + grain * 11;
      const pixel = (y * resolution + x) * 4;
      image.data[pixel] = 56 + tone;
      image.data[pixel + 1] = 42 + tone;
      image.data[pixel + 2] = 31 + tone;
      image.data[pixel + 3] = 255 * coverage * clamp(density);
    }
  }
  return image;
}

export function mountInkRing(ring: HTMLElement, reduceMotion: MediaQueryList) {
  const [guide, stroke] = ring.querySelectorAll('canvas');
  for (const canvas of [guide, stroke]) {
    canvas.width = canvas.height = resolution;
    const context = canvas.getContext('2d')!;
    ink ??= makeInk(context);
    context.putImageData(ink, 0, 0);
  }

  let previous = 0;
  return function paint(stage: number, immediate = false, duration?: number) {
    const target = stops[stage];
    if (target === previous && !immediate) return;
    const time = target > previous ? duration ?? 650 + (target - previous) * 3.4 : 270;
    stroke.style.transitionDuration = immediate || reduceMotion.matches ? '0ms' : `${time}ms`;
    stroke.style.setProperty('--tech-ink-angle', `${target}deg`);
    previous = target;
  };
}
