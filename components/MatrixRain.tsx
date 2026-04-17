"use client";

import { useEffect, useRef } from "react";

type Column = {
  x: number;
  y: number;
  speed: number;
  chars: string;
  brightness: number;
};

const CHARS = "01アイウエオカキクケコサシスセソタチツテト";

export function MatrixRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const maybeCtx = canvas.getContext("2d", { alpha: true });
    if (!maybeCtx) return;
    const draw: CanvasRenderingContext2D = maybeCtx;

    let raf = 0;
    let columns: Column[] = [];
    let w = 0;
    let h = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    function resize() {
      const c = canvasRef.current;
      if (!c) return;
      const parent = c.parentElement;
      if (!parent) return;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = parent.clientWidth;
      h = parent.clientHeight;
      c.width = Math.floor(w * dpr);
      c.height = Math.floor(h * dpr);
      c.style.width = `${w}px`;
      c.style.height = `${h}px`;
      draw.setTransform(dpr, 0, 0, dpr, 0, 0);

      const colW = 14;
      const count = Math.ceil(w / colW) + 1;
      columns = Array.from({ length: count }, (_, i) => ({
        x: i * colW + Math.random() * 4,
        y: Math.random() * h,
        speed: 42 + Math.random() * 90,
        brightness: 0.35 + Math.random() * 0.65,
        chars: CHARS,
      }));
    }

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas.parentElement!);

    let last = performance.now();

    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      draw.fillStyle = "rgba(5, 5, 7, 0.12)";
      draw.fillRect(0, 0, w, h);

      draw.font = "11px var(--font-geist-mono), ui-monospace, monospace";

      for (const col of columns) {
        col.y += col.speed * dt;
        if (col.y > h + 40) {
          col.y = -40 - Math.random() * h * 0.5;
          col.speed = 42 + Math.random() * 90;
        }

        const headY = col.y;
        const lime = `rgba(190, 242, 100, ${0.08 + col.brightness * 0.35})`;
        const cyan = `rgba(34, 211, 238, ${0.06 + col.brightness * 0.25})`;

        for (let i = 0; i < 18; i++) {
          const y = headY - i * 14;
          if (y < -20 || y > h + 20) continue;
          const char = col.chars[(i + Math.floor(now / 80)) % col.chars.length];
          const fade = 1 - i / 18;
          draw.fillStyle = i < 2 ? cyan : lime;
          draw.globalAlpha = fade * (0.15 + col.brightness * 0.5);
          draw.fillText(char, col.x, y);
        }
        draw.globalAlpha = 1;
      }

      raf = requestAnimationFrame(frame);
    }

    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
