import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "../lib/reveal";

/* A quiet, endless drift of gold dust and tiny hearts over the whole
   invitation. It sits above the page but ignores the pointer, so scrolling
   and tapping work exactly as before. */

const COLORS = [
  [255, 246, 214], // candle ivory
  [246, 226, 122], // pale gold
  [212, 175, 55], // antique gold
  [255, 253, 245], // pearl
  [242, 198, 201], // blush
  [228, 168, 132], // rose gold
];

const HEART_COLORS = [
  [240, 82, 99], // rose
  [212, 44, 68], // ruby
  [191, 26, 50], // deep rose
  [242, 198, 201], // blush
  [224, 190, 91], // soft gold
];

type Particle = {
  kind: "dust" | "heart";
  x: number;
  y: number;
  r: number;
  a: number;
  vy: number;
  drift: number;
  phase: number;
  speed: number;
  sway: number;
  star: boolean;
  color: number;
  rot: number;
  spin: number;
};

const HEART_D =
  "M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z";

function makeSprite(rgb: number[]) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const c = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  const [r, g, b] = rgb;
  c.addColorStop(0, "rgba(255, 255, 255, 1)");
  c.addColorStop(0.16, `rgba(${r}, ${g}, ${b}, 0.95)`);
  c.addColorStop(0.42, `rgba(${r}, ${g}, ${b}, 0.38)`);
  c.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, size, size);
  return canvas;
}

function makeHeartSprite(rgb: number[]) {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  if (!ctx) return canvas;
  const [r, g, b] = rgb;
  const light = [
    Math.min(255, r + 52),
    Math.min(255, g + 40),
    Math.min(255, b + 38),
  ];
  const fill = ctx.createLinearGradient(4, 3, 20, 22);
  fill.addColorStop(0, `rgb(${light[0]}, ${light[1]}, ${light[2]})`);
  fill.addColorStop(1, `rgb(${r}, ${g}, ${b})`);
  ctx.translate(size / 2, size / 2);
  ctx.scale(2.15, 2.15);
  ctx.translate(-12, -12);
  ctx.fillStyle = fill;
  ctx.fill(new Path2D(HEART_D));
  /* a soft paper highlight on the shoulder of the heart */
  ctx.globalAlpha = 0.34;
  ctx.fillStyle = "#fff8ef";
  ctx.beginPath();
  ctx.ellipse(8.2, 7.6, 2.1, 1.3, -0.6, 0, Math.PI * 2);
  ctx.fill();
  return canvas;
}

export default function Glitter() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const sprites = COLORS.map(makeSprite);
    const heartSprites = HEART_COLORS.map(makeHeartSprite);
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles: Particle[] = [];
    let raf = 0;
    let running = false;
    let last = 0;

    const seed = () => {
      const area = width * height;
      const dustCount = Math.max(110, Math.min(260, Math.round(area / 5000)));
      const heartCount = Math.max(14, Math.min(38, Math.round(area / 24000)));

      const dust: Particle[] = Array.from({ length: dustCount }, () => {
        const r = 0.4 + Math.random() * 1.3;
        return {
          kind: "dust",
          x: Math.random() * width,
          y: Math.random() * height,
          r: Math.random() < 0.06 ? r * 2.2 : r,
          a: 0.28 + Math.random() * 0.68,
          vy: 0.2 + Math.random() * 0.66,
          drift: (Math.random() - 0.5) * 0.24,
          phase: Math.random() * Math.PI * 2,
          speed: 0.012 + Math.random() * 0.03,
          sway: 0.3 + Math.random() * 1.1,
          star: Math.random() < 0.12,
          color: (Math.random() * COLORS.length) | 0,
          rot: 0,
          spin: 0,
        };
      });

      /* small, soft hearts tumbling down with the gold dust */
      const hearts: Particle[] = Array.from({ length: heartCount }, () => ({
        kind: "heart",
        x: Math.random() * width,
        y: Math.random() * height,
        r: 1.25 + Math.random() * 1.35,
        a: 0.55 + Math.random() * 0.4,
        vy: 0.22 + Math.random() * 0.58,
        drift: (Math.random() - 0.5) * 0.2,
        phase: Math.random() * Math.PI * 2,
        speed: 0.01 + Math.random() * 0.024,
        sway: 0.3 + Math.random() * 0.95,
        star: false,
        color: (Math.random() * HEART_COLORS.length) | 0,
        rot: (Math.random() - 0.5) * 0.7,
        spin: (Math.random() - 0.5) * 0.018,
      }));

      particles = [...dust, ...hearts];
    };

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
    };

    const frame = (time: number) => {
      if (!running) return;
      const dt = last ? Math.min(48, time - last) / 16.667 : 1;
      last = time;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.phase += p.speed * dt;
        p.y += p.vy * dt;
        p.x += (Math.sin(p.phase) * p.sway + p.drift) * dt;

        if (p.y > height + 12) {
          p.y = -12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        else if (p.x > width + 12) p.x = -12;

        const twinkle = 0.72 + 0.28 * Math.sin(p.phase * 1.9);
        const alpha = p.a * twinkle;

        if (p.kind === "heart") {
          const size = p.r * 5;
          p.rot += p.spin * dt;
          ctx.save();
          ctx.globalAlpha = alpha * 0.92;
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.drawImage(heartSprites[p.color], -size / 2, -size / 2, size, size);
          ctx.restore();
          continue;
        }

        const sprite = sprites[p.color];
        const size = p.r * 6;

        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite, p.x - size / 2, p.y - size / 2, size, size);

        if (p.star) {
          const arm = p.r * 2.9;
          ctx.globalAlpha = alpha * 0.7;
          ctx.strokeStyle = "rgba(255, 243, 200, 1)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(p.x - arm, p.y);
          ctx.lineTo(p.x + arm, p.y);
          ctx.moveTo(p.x, p.y - arm);
          ctx.lineTo(p.x, p.y + arm);
          ctx.stroke();
        }
      }

      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };
    const onVisibility = () => {
      if (document.hidden) stop();
      else start();
    };

    resize();
    start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduced]);

  if (reduced) return null;

  return <canvas ref={canvasRef} className="glitter-field" aria-hidden="true" />;
}
