"use client";

import { useEffect, useRef } from "react";

/**
 * The panel grid behind the Studio Betonika header. Like the Designwise hero
 * grid, it bends gently away from the pointer as a lens would, following it
 * with a slight lag, and the joints nearest the pointer light up in the
 * lockup's window colour. Touch screens get a slow drifting pointer instead.
 */
export function BetonikaWarpGrid({ className }: { className: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, s: 0, ts: 0 };
    const client = { x: -1, y: -1 };
    let w = 0;
    let h = 0;
    let gap = 25;
    let radius = 180;
    let push = 18;
    let raf = 0;
    let last = 0;
    let visible = true;

    const warp = (x: number, y: number): [number, number, number] => {
      const dx = x - pointer.x;
      const dy = y - pointer.y;
      const d = Math.hypot(dx, dy);
      if (d >= radius || d === 0 || pointer.s < 0.001) return [x, y, 0];
      const f = (1 - d / radius) ** 2 * pointer.s;
      return [x + (dx / d) * f * push, y + (dy / d) * f * push, f];
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);

      // Lines warm up towards the pointer, like concrete catching window light.
      const light = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, radius);
      light.addColorStop(0, `rgba(247, 211, 157, ${0.05 + 0.18 * pointer.s})`);
      light.addColorStop(1, "rgba(255, 255, 255, 0.05)");
      ctx.strokeStyle = light;
      ctx.lineWidth = 1;
      ctx.beginPath();
      // Lines sit on whole pixels, where the CSS grid draws them. Only the
      // stretch of a line within reach of the pointer is bent.
      const xs: number[] = [];
      const ys: number[] = [];
      for (let k = 0; k * gap <= w; k++) xs.push(Math.round(k * gap) + 0.5);
      for (let k = 0; k * gap <= h; k++) ys.push(Math.round(k * gap) + 0.5);
      const active = pointer.s >= 0.001;
      const step = 8;
      const to = (x: number, y: number, start = false) => {
        const [px, py] = warp(x, y);
        if (start) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      };
      for (const x of xs) {
        to(x, 0, true);
        if (active && Math.abs(x - pointer.x) < radius) {
          for (let y = Math.max(0, pointer.y - radius); y < Math.min(h, pointer.y + radius); y += step) to(x, y);
        }
        to(x, h);
      }
      for (const y of ys) {
        to(0, y, true);
        if (active && Math.abs(y - pointer.y) < radius) {
          for (let x = Math.max(0, pointer.x - radius); x < Math.min(w, pointer.x + radius); x += step) to(x, y);
        }
        to(w, y);
      }
      ctx.stroke();

      if (!active) return;
      // Only the joints close to the pointer light, so the dense grid stays calm.
      ctx.fillStyle = "#fbebca";
      for (const x of xs) {
        if (Math.abs(x - pointer.x) >= radius) continue;
        for (const y of ys) {
          if (Math.abs(y - pointer.y) >= radius) continue;
          const [px, py, f] = warp(x, y);
          if (f < 0.2) continue;
          ctx.globalAlpha = Math.min(1, (f - 0.2) * 1.8);
          ctx.fillRect(px - 1.5, py - 1.5, 3, 3);
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = (now: number) => {
      raf = 0;
      if (!fine) {
        const t = now / 1000;
        pointer.tx = w * (0.5 + 0.34 * Math.sin(t * 0.45));
        pointer.ty = h * (0.45 + 0.3 * Math.sin(t * 0.31 + 1.2));
        if (pointer.s < 0.02) {
          pointer.x = pointer.tx;
          pointer.y = pointer.ty;
        }
      }
      // A slow follow keeps small pointer movements from jolting the grid. It
      // is timed in seconds, so 60 Hz and 120 Hz screens feel the same.
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      const follow = 1 - Math.exp(-dt / 0.24);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;
      pointer.s += (pointer.ts - pointer.s) * (1 - Math.exp(-dt / 0.28));
      draw();
      const settling =
        Math.abs(pointer.tx - pointer.x) > 0.2 ||
        Math.abs(pointer.ty - pointer.y) > 0.2 ||
        Math.abs(pointer.ts - pointer.s) > 0.002;
      if (visible && (!fine || settling)) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const kick = () => {
      if (!raf && visible) raf = requestAnimationFrame(tick);
    };

    const track = () => {
      if (client.x < 0) return;
      const box = canvas.getBoundingClientRect();
      const x = client.x - box.left;
      const y = client.y - box.top;
      const inside = x >= 0 && y >= 0 && x <= box.width && y <= box.height;
      // Enter where the pointer is rather than sliding in from the last exit.
      if (inside && pointer.s < 0.02) {
        pointer.x = x;
        pointer.y = y;
      }
      pointer.tx = x;
      pointer.ty = y;
      pointer.ts = inside ? 1 : 0;
      kick();
    };

    const onMove = (event: PointerEvent) => {
      client.x = event.clientX;
      client.y = event.clientY;
      track();
    };

    const onLeave = (event: PointerEvent) => {
      if (event.relatedTarget) return;
      pointer.ts = 0;
      kick();
    };

    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Same spacing as the CSS fallback grid: round(clamp(0.625rem, 1.75vw, 2rem), 1px).
      gap = Math.round(Math.min(2 * rem, Math.max(0.625 * rem, window.innerWidth * 0.0175)));
      radius = Math.min(260, Math.max(150, gap * 7));
      push = gap * 0.7;
      draw();
      canvas.dataset.ready = "";
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    if (reduced) return () => ro.disconnect();

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible) kick();
    });
    io.observe(canvas);
    if (fine) {
      pointer.ts = 0;
      window.addEventListener("pointermove", onMove, { passive: true });
      window.addEventListener("scroll", track, { passive: true });
      document.addEventListener("pointerout", onLeave);
    } else {
      pointer.ts = 1;
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", track);
      document.removeEventListener("pointerout", onLeave);
    };
  }, []);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
