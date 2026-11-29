"use client";

import { useEffect, useRef } from "react";

/**
 * The panel grid behind the Studio Betonika header. Like the Designwise hero
 * grid, it bends away from the pointer as a lens would, and the joints nearest
 * the pointer light up in the lockup's window colour. Touch screens get a slow
 * drifting pointer instead.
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
    let gap = 100;
    let radius = 300;
    let push = 56;
    let raf = 0;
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
      light.addColorStop(0, `rgba(247, 211, 157, ${0.05 + 0.3 * pointer.s})`);
      light.addColorStop(1, "rgba(255, 255, 255, 0.05)");
      ctx.strokeStyle = light;
      ctx.lineWidth = 1;
      ctx.beginPath();
      // Lines sit on whole pixels, where the CSS grid draws them.
      const xs: number[] = [];
      const ys: number[] = [];
      for (let k = 0; k * gap <= w; k++) xs.push(Math.round(k * gap) + 0.5);
      for (let k = 0; k * gap <= h; k++) ys.push(Math.round(k * gap) + 0.5);
      const step = 10;
      for (const x of xs) {
        for (let y = 0; y <= h + step; y += step) {
          const [px, py] = warp(x, y);
          if (y === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      for (const y of ys) {
        for (let x = 0; x <= w + step; x += step) {
          const [px, py] = warp(x, y);
          if (x === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
      }
      ctx.stroke();

      if (pointer.s < 0.001) return;
      ctx.fillStyle = "#fbebca";
      for (const x of xs) {
        for (const y of ys) {
          const [px, py, f] = warp(x, y);
          if (f < 0.02) continue;
          ctx.globalAlpha = Math.min(1, f * 1.6);
          ctx.fillRect(px - 2.5, py - 2.5, 5, 5);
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
      pointer.x += (pointer.tx - pointer.x) * 0.12;
      pointer.y += (pointer.ty - pointer.y) * 0.12;
      pointer.s += (pointer.ts - pointer.s) * 0.08;
      draw();
      const settling =
        Math.abs(pointer.tx - pointer.x) > 0.2 ||
        Math.abs(pointer.ty - pointer.y) > 0.2 ||
        Math.abs(pointer.ts - pointer.s) > 0.002;
      if (visible && (!fine || settling)) raf = requestAnimationFrame(tick);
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
      // Same spacing as the CSS fallback grid: clamp(2.5rem, 7vw, 8rem).
      gap = Math.min(8 * rem, Math.max(2.5 * rem, window.innerWidth * 0.07));
      radius = gap * 3;
      push = gap * 0.56;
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
