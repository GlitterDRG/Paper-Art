import type { MaterialOption } from '../data/workshopData';
import type { ScoopResult } from './ScoopingVat';

/**
 * Procedurally renders a close-up handmade paper specimen matching the chosen
 * plant fiber and the visitor's scooping thickness, complete with bamboo laid lines
 * and visible raw plant fibers.
 */
export function renderPaperSpecimen(
  canvas: HTMLCanvasElement,
  material: MaterialOption,
  scoop: ScoopResult | null
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  // Base paper sheet
  ctx.fillStyle = material.paperColor;
  ctx.fillRect(0, 0, w, h);

  // Subtle organic paper grain
  const density = scoop?.thickness === 'thick' ? 1.25 : scoop?.thickness === 'thin' ? 0.75 : 1;
  for (let i = 0; i < Math.floor(900 * density); i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const r = 0.6 + Math.random() * 1.4;
    ctx.fillStyle = i % 2 === 0 ? 'rgba(130, 108, 76, 0.06)' : 'rgba(255, 252, 245, 0.25)';
    ctx.fillRect(x, y, r, r);
  }

  // Traditional bamboo screen laid lines (вержер)
  ctx.strokeStyle = 'rgba(140, 118, 86, 0.13)';
  ctx.lineWidth = 1;
  for (let y = 6; y < h; y += 6) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(140, 118, 86, 0.16)';
  for (let x = 28; x < w; x += 38) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }

  // Visible natural plant fibers embedded in the sheet
  const fiberCount = Math.floor((material.id === 'hemp' ? 240 : 170) * density);
  for (let i = 0; i < fiberCount; i++) {
    const x = Math.random() * w;
    const y = Math.random() * h;
    const len =
      material.fiberLength === 'long'
        ? 14 + Math.random() * 24
        : 7 + Math.random() * 14;
    const angle = Math.random() * Math.PI * 2;
    const curve = (Math.random() - 0.5) * 10;

    ctx.strokeStyle = material.fiberColor;
    ctx.globalAlpha = material.id === 'hemp' ? 0.42 : 0.3;
    ctx.lineWidth = material.id === 'hemp' ? 1.3 : 0.9;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(angle) * (len * 0.5) + curve,
      y + Math.sin(angle) * (len * 0.5) - curve,
      x + Math.cos(angle) * len,
      y + Math.sin(angle) * len
    );
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Soft warm edge vignette
  const grad = ctx.createRadialGradient(w / 2, h / 2, w * 0.25, w / 2, h / 2, w * 0.72);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(1, 'rgba(120, 96, 62, 0.14)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
}
