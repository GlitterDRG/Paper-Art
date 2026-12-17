import type { MaterialOption } from '../data/workshopData';
import { paperAudio } from '../audio/paperAudio';

export interface ScoopResult {
  coverage: number;
  thickness: 'thin' | 'medium' | 'thick';
  thicknessLabelRu: string;
  evenness: number;
}

interface FloatingFiber {
  x: number;
  y: number;
  len: number;
  angle: number;
  vx: number;
  vy: number;
}

interface Ripple {
  x: number;
  y: number;
  r: number;
  alpha: number;
}

export function mountScoopingVat(
  container: HTMLElement,
  material: MaterialOption,
  initialResult: ScoopResult | null,
  onComplete: (result: ScoopResult) => void
): () => void {
  container.innerHTML = `
    <div class="scoop-stage">
      <div class="scoop-canvas-wrap">
        <canvas class="scoop-canvas" width="640" height="360" aria-label="Интерактивный чан для черпания бумажной массы"></canvas>
        <div class="scoop-overlay-hint" data-hint>
          Зажмите и плавно проведите бамбуковой сеткой по чану
        </div>
      </div>
      <div class="scoop-telemetry">
        <div class="telemetry-item">
          <span class="telemetry-label">Слой волокон</span>
          <strong class="telemetry-value" data-coverage>${initialResult ? `${initialResult.coverage}%` : '0%'}</strong>
        </div>
        <div class="telemetry-item">
          <span class="telemetry-label">Толщина листа</span>
          <strong class="telemetry-value" data-thickness>${initialResult ? initialResult.thicknessLabelRu : 'Не сформирован'}</strong>
        </div>
        <div class="telemetry-actions">
          <button type="button" class="btn-paper btn-secondary" data-auto-scoop>
            Провести сеткой плавно
          </button>
          <button type="button" class="btn-paper btn-ghost" data-reset-vat>
            Сбросить чан
          </button>
        </div>
      </div>
    </div>
  `;

  const canvas = container.querySelector<HTMLCanvasElement>('.scoop-canvas')!;
  const ctx = canvas.getContext('2d')!;
  const hintEl = container.querySelector<HTMLElement>('[data-hint]')!;
  const coverageEl = container.querySelector<HTMLElement>('[data-coverage]')!;
  const thicknessEl = container.querySelector<HTMLElement>('[data-thickness]')!;
  const autoBtn = container.querySelector<HTMLButtonElement>('[data-auto-scoop]')!;
  const resetBtn = container.querySelector<HTMLButtonElement>('[data-reset-vat]')!;

  // Vat interior bounds
  const vat = { x: 36, y: 34, w: canvas.width - 72, h: canvas.height - 68 };
  const screenSize = { w: 220, h: 150 };

  let screenPos = {
    x: vat.x + vat.w * 0.28,
    y: vat.y + vat.h * 0.5,
  };
  let isDragging = false;
  let lastPointer = { x: 0, y: 0 };
  let totalTravel = initialResult ? 420 : 0;
  let completed = Boolean(initialResult);

  // Track 12x8 grid of pulp deposition on the bamboo screen
  const cols = 12;
  const rows = 8;
  const pulpGrid: number[] = new Array(cols * rows).fill(initialResult ? 0.85 : 0);

  const fibers: FloatingFiber[] = Array.from({ length: 85 }, () => ({
    x: vat.x + Math.random() * vat.w,
    y: vat.y + Math.random() * vat.h,
    len: material.fiberLength === 'long' ? 14 + Math.random() * 14 : 8 + Math.random() * 10,
    angle: Math.random() * Math.PI * 2,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.22,
  }));

  const ripples: Ripple[] = [];

  if (completed) {
    hintEl.classList.add('is-hidden');
  }

  function computeResult(): ScoopResult {
    let filled = 0;
    let sum = 0;
    for (const v of pulpGrid) {
      if (v > 0.28) filled++;
      sum += v;
    }
    const coverage = Math.min(100, Math.round((filled / pulpGrid.length) * 100));
    const avg = sum / pulpGrid.length;
    const thickness: ScoopResult['thickness'] =
      avg < 0.58 ? 'thin' : avg < 0.82 ? 'medium' : 'thick';
    const thicknessLabelRu =
      thickness === 'thin'
        ? 'Тонкий лист'
        : thickness === 'medium'
          ? 'Средняя плотность'
          : 'Плотный лист';
    const evenness = Math.min(100, Math.round(70 + (filled / pulpGrid.length) * 28));
    return { coverage, thickness, thicknessLabelRu, evenness };
  }

  function updateTelemetry(): ScoopResult {
    const res = computeResult();
    coverageEl.textContent = `${res.coverage}%`;
    thicknessEl.textContent = res.coverage > 15 ? res.thicknessLabelRu : 'Не сформирован';
    return res;
  }

  function depositPulp(dx: number, dy: number): void {
    const dist = Math.hypot(dx, dy);
    if (dist < 0.5) return;
    totalTravel += dist;

    // Smooth strokes deposit fibers evenly across the screen
    const strength = Math.min(0.14, 0.035 + dist * 0.0025);
    for (let i = 0; i < pulpGrid.length; i++) {
      const jitter = 0.65 + Math.random() * 0.7;
      pulpGrid[i] = Math.min(1, pulpGrid[i] + strength * jitter);
    }

    ripples.push({
      x: screenPos.x + (Math.random() - 0.5) * 90,
      y: screenPos.y + (Math.random() - 0.5) * 55,
      r: 10,
      alpha: 0.45,
    });

    paperAudio.playWaterRipple(Math.min(1, dist / 24));
    const res = updateTelemetry();
    if (res.coverage >= 82 && !completed) {
      completed = true;
      paperAudio.playPaperRustle(0.5);
      onComplete(res);
    }
  }

  function toCanvasCoords(e: PointerEvent): { x: number; y: number } {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  function clampScreen(x: number, y: number): void {
    const halfW = screenSize.w / 2 + 12;
    const halfH = screenSize.h / 2 + 12;
    screenPos.x = Math.max(vat.x + halfW, Math.min(vat.x + vat.w - halfW, x));
    screenPos.y = Math.max(vat.y + halfH, Math.min(vat.y + vat.h - halfH, y));
  }

  const onPointerDown = (e: PointerEvent) => {
    const pt = toCanvasCoords(e);
    isDragging = true;
    lastPointer = pt;
    hintEl.classList.add('is-hidden');
    canvas.setPointerCapture(e.pointerId);
    clampScreen(pt.x, pt.y);
    depositPulp(6, 0);
  };

  const onPointerMove = (e: PointerEvent) => {
    if (!isDragging) return;
    const pt = toCanvasCoords(e);
    const dx = pt.x - lastPointer.x;
    const dy = pt.y - lastPointer.y;
    lastPointer = pt;
    clampScreen(pt.x, pt.y);
    depositPulp(dx, dy);
  };

  const onPointerUp = (e: PointerEvent) => {
    if (!isDragging) return;
    isDragging = false;
    if (canvas.hasPointerCapture(e.pointerId)) {
      canvas.releasePointerCapture(e.pointerId);
    }
    const res = updateTelemetry();
    if (res.coverage >= 70) {
      completed = true;
      onComplete(res);
    }
  };

  canvas.addEventListener('pointerdown', onPointerDown);
  canvas.addEventListener('pointermove', onPointerMove);
  canvas.addEventListener('pointerup', onPointerUp);
  canvas.addEventListener('pointercancel', onPointerUp);

  let autoAnimTimer: number | null = null;
  autoBtn.addEventListener('click', () => {
    if (autoAnimTimer !== null) return;
    hintEl.classList.add('is-hidden');
    let step = 0;
    autoAnimTimer = window.setInterval(() => {
      step++;
      const t = step / 26;
      const targetX = vat.x + screenSize.w / 2 + 18 + t * (vat.w - screenSize.w - 36);
      const targetY = vat.y + vat.h * 0.5 + Math.sin(t * Math.PI * 2) * 18;
      const dx = targetX - screenPos.x;
      const dy = targetY - screenPos.y;
      clampScreen(targetX, targetY);
      depositPulp(dx, dy);
      if (step >= 26) {
        if (autoAnimTimer !== null) {
          clearInterval(autoAnimTimer);
          autoAnimTimer = null;
        }
        const res = updateTelemetry();
        completed = true;
        onComplete(res);
      }
    }, 36);
  });

  resetBtn.addEventListener('click', () => {
    if (autoAnimTimer !== null) {
      clearInterval(autoAnimTimer);
      autoAnimTimer = null;
    }
    pulpGrid.fill(0);
    totalTravel = 0;
    completed = false;
    hintEl.classList.remove('is-hidden');
    updateTelemetry();
  });

  let rafId = 0;
  function render(): void {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Outer wooden vat rim
    ctx.fillStyle = '#8b6844';
    ctx.fillRect(14, 14, canvas.width - 28, canvas.height - 28);
    ctx.strokeStyle = '#5c4128';
    ctx.lineWidth = 3;
    ctx.strokeRect(14, 14, canvas.width - 28, canvas.height - 28);

    // Wooden plank joints
    ctx.strokeStyle = 'rgba(54, 36, 20, 0.35)';
    ctx.lineWidth = 1;
    for (let x = 70; x < canvas.width - 40; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 14);
      ctx.lineTo(x, 34);
      ctx.moveTo(x, canvas.height - 34);
      ctx.lineTo(x, canvas.height - 14);
      ctx.stroke();
    }

    // Milky fiber water inside the vat
    const waterGrad = ctx.createLinearGradient(vat.x, vat.y, vat.x, vat.y + vat.h);
    waterGrad.addColorStop(0, '#dfe5e3');
    waterGrad.addColorStop(0.5, '#e8ece6');
    waterGrad.addColorStop(1, '#d5ddd9');
    ctx.fillStyle = waterGrad;
    ctx.fillRect(vat.x, vat.y, vat.w, vat.h);

    // Subtle mineral-blue inner shadow
    ctx.strokeStyle = 'rgba(47, 86, 105, 0.25)';
    ctx.lineWidth = 4;
    ctx.strokeRect(vat.x + 2, vat.y + 2, vat.w - 4, vat.h - 4);

    // Animate suspended plant fibers
    ctx.strokeStyle = material.fiberColor;
    ctx.lineWidth = 1.4;
    for (const f of fibers) {
      f.x += f.vx;
      f.y += f.vy;
      if (f.x < vat.x + 8 || f.x > vat.x + vat.w - 8) f.vx *= -1;
      if (f.y < vat.y + 8 || f.y > vat.y + vat.h - 8) f.vy *= -1;
      ctx.beginPath();
      ctx.moveTo(f.x, f.y);
      ctx.lineTo(f.x + Math.cos(f.angle) * f.len, f.y + Math.sin(f.angle) * f.len);
      ctx.stroke();
    }

    // Ripples
    for (let i = ripples.length - 1; i >= 0; i--) {
      const rp = ripples[i];
      rp.r += 1.4;
      rp.alpha -= 0.012;
      if (rp.alpha <= 0) {
        ripples.splice(i, 1);
        continue;
      }
      ctx.strokeStyle = `rgba(47, 86, 105, ${rp.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(rp.x, rp.y, rp.r * 1.4, rp.r * 0.75, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Draw bamboo dipping screen (抄纸帘)
    const sx = screenPos.x - screenSize.w / 2;
    const sy = screenPos.y - screenSize.h / 2;

    ctx.save();
    ctx.shadowColor = 'rgba(31, 27, 22, 0.22)';
    ctx.shadowBlur = isDragging ? 14 : 8;
    ctx.shadowOffsetY = isDragging ? 7 : 4;

    // Bamboo frame
    ctx.fillStyle = '#c49d64';
    ctx.fillRect(sx - 8, sy - 8, screenSize.w + 16, screenSize.h + 16);
    ctx.restore();

    // Fine bamboo mesh lines
    ctx.fillStyle = 'rgba(246, 241, 231, 0.35)';
    ctx.fillRect(sx, sy, screenSize.w, screenSize.h);
    ctx.strokeStyle = 'rgba(130, 96, 52, 0.45)';
    ctx.lineWidth = 1;
    for (let y = sy + 4; y < sy + screenSize.h; y += 5) {
      ctx.beginPath();
      ctx.moveTo(sx, y);
      ctx.lineTo(sx + screenSize.w, y);
      ctx.stroke();
    }
    for (let x = sx + 22; x < sx + screenSize.w; x += 28) {
      ctx.beginPath();
      ctx.moveTo(x, sy);
      ctx.lineTo(x, sy + screenSize.h);
      ctx.stroke();
    }

    // Wet pulp layer deposited on screen
    const cellW = screenSize.w / cols;
    const cellH = screenSize.h / rows;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const val = pulpGrid[r * cols + c];
        if (val > 0.05) {
          ctx.fillStyle = material.paperColor;
          ctx.globalAlpha = Math.min(0.94, val * 0.92);
          ctx.fillRect(sx + c * cellW, sy + r * cellH, cellW + 1, cellH + 1);
        }
      }
    }
    ctx.globalAlpha = 1;

    // Frame outline & handles
    ctx.strokeStyle = '#6c4d2b';
    ctx.lineWidth = 2;
    ctx.strokeRect(sx - 8, sy - 8, screenSize.w + 16, screenSize.h + 16);

    // Side handles
    ctx.fillStyle = '#9c6631';
    ctx.fillRect(sx - 14, sy + screenSize.h * 0.25, 6, screenSize.h * 0.5);
    ctx.fillRect(sx + screenSize.w + 8, sy + screenSize.h * 0.25, 6, screenSize.h * 0.5);

    if (totalTravel > 0 && completed) {
      ctx.fillStyle = 'rgba(47, 86, 105, 0.9)';
      ctx.fillRect(sx + 10, sy + screenSize.h - 28, screenSize.w - 20, 22);
      ctx.fillStyle = '#faf6ee';
      ctx.font = '600 12px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('Лист сформирован · можно переходить далее', screenPos.x, sy + screenSize.h - 13);
    }

    rafId = requestAnimationFrame(render);
  }

  rafId = requestAnimationFrame(render);

  return () => {
    cancelAnimationFrame(rafId);
    if (autoAnimTimer !== null) clearInterval(autoAnimTimer);
    canvas.removeEventListener('pointerdown', onPointerDown);
    canvas.removeEventListener('pointermove', onPointerMove);
    canvas.removeEventListener('pointerup', onPointerUp);
    canvas.removeEventListener('pointercancel', onPointerUp);
  };
}
