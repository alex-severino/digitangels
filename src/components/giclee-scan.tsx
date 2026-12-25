"use client";

import { useEffect, useRef } from "react";
import styles from "./project-hero.module.css";

/** The artwork is drawn on a 150 × 100 board, then cropped to the header like a cover image. */
const BOARD_W = 150;
const BOARD_H = 100;
/** Supersampling per cell when the artwork is read into the raster. */
const SAMPLES = 4;
/** Pixel width of the example file in the case study (2,400 × 3,000 px at A2). */
const FILE_WIDTH = 2400;
/** Seconds for a lit column to cool, and the pause before the next pass. */
const COOL = 0.9;
const REST = 2.6;
/** The scan flares less behind small copy, easing back over a few cells. */
const DUCK = 0.2;
const DUCK_FEATHER = 3;

type Rgb = [number, number, number];

function linear(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, stops: [number, string][]) {
  const gradient = ctx.createLinearGradient(x0, y0, x1, y1);
  for (const [offset, color] of stops) gradient.addColorStop(offset, color);
  return gradient;
}

/** Three colour fields from the identity's gradients. */
function paintGrounds(ctx: CanvasRenderingContext2D) {
  ctx.fillStyle = linear(ctx, 0, 0, 50, 100, [[0, "#7241ff"], [1, "#ff5987"]]);
  ctx.fillRect(0, 0, 50, 100);
  ctx.fillStyle = linear(ctx, 50, 0, 100, 100, [[0, "#276bfc"], [0.45, "#cb8deb"], [1, "#ffb5e1"]]);
  ctx.fillRect(50, 0, 50, 100);
  ctx.fillStyle = linear(ctx, 100, 0, 150, 100, [[0, "#feac07"], [0.35, "#ff8241"], [0.7, "#ff5987"], [1, "#7241ff"]]);
  ctx.fillRect(100, 0, 50, 100);
}

/** The identity's basic patterns: tilted bars, sunburst, rings, dashes and the diamond chain. */
function paintPatterns(ctx: CanvasRenderingContext2D) {
  ["#5000b4", "#7241ff", "#9b6dff", "#c4a3ff", "#eadbff"].forEach((color, i) => {
    ctx.save();
    ctx.translate(31 - i * 3.4, 22 + i * 15);
    ctx.rotate((-18 * Math.PI) / 180);
    ctx.fillStyle = color;
    ctx.fillRect(-17, -3.3, 34, 6.6);
    ctx.restore();
  });

  ctx.save();
  ctx.translate(71, 52);
  ctx.fillStyle = "#c77dea";
  for (let ray = 0; ray < 24; ray++) {
    ctx.rotate(Math.PI / 12);
    ctx.fillRect(-1.25, 0, 2.5, 21);
  }
  ctx.restore();

  ctx.strokeStyle = "#ff7ac0";
  ctx.lineWidth = 1.15;
  // A chain centred on the board, running off both edges by the same amount, so any crop cuts it evenly.
  for (let ring = -3; ring <= 3; ring++) {
    ctx.beginPath();
    ctx.ellipse(101, 50 + ring * 17, 5.6, 7.6, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.fillStyle = "#14b674";
  for (let y = 6; y < BOARD_H; y += 19) ctx.fillRect(113, y, 2.8, 11.5);

  ctx.strokeStyle = "#ff4f8b";
  ctx.lineWidth = 1.4;
  for (let y = 1; y < BOARD_H; y += 16.5) {
    ctx.beginPath();
    ctx.moveTo(126, y);
    ctx.lineTo(130, y + 8.25);
    ctx.lineTo(126, y + 16.5);
    ctx.lineTo(122, y + 8.25);
    ctx.closePath();
    ctx.stroke();
  }

  ctx.fillStyle = "#fff8fd";
  for (let y = 3; y < BOARD_H; y += 9.6) ctx.fillRect(139, y, 1.5, 6.4);
}

/** Box-filters a layer into one colour and coverage value per cell. */
function sampleLayer(
  art: CanvasRenderingContext2D,
  cols: number,
  rows: number,
  paint: (ctx: CanvasRenderingContext2D) => void,
  transform: DOMMatrix2DInit,
) {
  const { width, height } = art.canvas;
  art.setTransform(1, 0, 0, 1, 0, 0);
  art.clearRect(0, 0, width, height);
  art.setTransform(transform);
  paint(art);
  const { data } = art.getImageData(0, 0, width, height);
  const rgb = new Float32Array(cols * rows * 3);
  const cover = new Float32Array(cols * rows);
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col < cols; col++) {
      let r = 0;
      let g = 0;
      let b = 0;
      let a = 0;
      for (let sy = 0; sy < SAMPLES; sy++) {
        let p = ((row * SAMPLES + sy) * width + col * SAMPLES) * 4;
        for (let sx = 0; sx < SAMPLES; sx++, p += 4) {
          const alpha = data[p + 3];
          r += data[p] * alpha;
          g += data[p + 1] * alpha;
          b += data[p + 2] * alpha;
          a += alpha;
        }
      }
      const cell = row * cols + col;
      if (a > 0) {
        rgb[cell * 3] = r / a;
        rgb[cell * 3 + 1] = g / a;
        rgb[cell * 3 + 2] = b / a;
      }
      cover[cell] = a / (255 * SAMPLES * SAMPLES);
    }
  }
  return { rgb, cover };
}

/**
 * Giclée Club's pattern elements as a raster file behind the header. A
 * preflight scan reads it column by column: each column lights up as the beam
 * passes, then cools back into the faint file.
 */
export function GicleeScan() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const tag = tagRef.current;
    const header = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !tag || !header || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const small = document.createElement("canvas");
    const sctx = small.getContext("2d");
    const art = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!sctx || !art) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let cell = 12;
    let cellPx = 12;
    let cols = 0;
    let rows = 0;
    let speed = 200;
    let color = new Float32Array(0);
    let rest = new Float32Array(0);
    let lit = new Float32Array(0);
    let duck = new Float32Array(0);
    let glow = new Float32Array(0);
    let image: ImageData | null = null;
    let mask: CanvasPattern | null = null;
    let start = performance.now();
    let raf = 0;
    let visible = true;

    const build = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      if (!w || !h) return false;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      cellPx = Math.round((w < 700 ? 9 : 12) * dpr);
      cell = cellPx / dpr;
      cols = Math.ceil(w / cell);
      rows = Math.ceil(h / cell);
      speed = Math.min(260, Math.max(90, w / 6.2));

      small.width = cols;
      small.height = rows;
      image = sctx.createImageData(cols, rows);

      const tile = document.createElement("canvas");
      tile.width = tile.height = cellPx;
      const gap = Math.max(1, Math.round(cellPx * 0.17));
      const tctx = tile.getContext("2d");
      if (!tctx) return false;
      tctx.fillRect(0, 0, cellPx - gap, cellPx - gap);
      mask = ctx.createPattern(tile, "repeat");

      // Cover-fit the board, then map header pixels onto the supersampled raster.
      const fit = Math.max(w / BOARD_W, h / BOARD_H);
      const k = SAMPLES / cell;
      art.canvas.width = cols * SAMPLES;
      art.canvas.height = rows * SAMPLES;
      const transform = {
        a: k * fit,
        b: 0,
        c: 0,
        d: k * fit,
        e: k * (w - BOARD_W * fit) * 0.5,
        f: k * (h - BOARD_H * fit) * 0.5,
      };
      const ground = sampleLayer(art, cols, rows, paintGrounds, transform);
      const pattern = sampleLayer(art, cols, rows, paintPatterns, transform);

      const count = cols * rows;
      color = new Float32Array(count * 3);
      rest = new Float32Array(count);
      lit = new Float32Array(count);
      const base: Rgb = [241, 220, 255];
      for (let i = 0; i < count; i++) {
        const g = ground.cover[i];
        const p = pattern.cover[i];
        for (let c = 0; c < 3; c++) {
          const field = base[c] + (ground.rgb[i * 3 + c] - base[c]) * g;
          color[i * 3 + c] = field + (pattern.rgb[i * 3 + c] - field) * p;
        }
        rest[i] = 0.014 + 0.024 * g + 0.17 * p;
        lit[i] = Math.min(0.95, 0.06 + 0.32 * g + 0.76 * p);
      }
      glow = new Float32Array(cols);
      measureCopy();
      return true;
    };

    /** Softens the scan under each line of small copy; the display title stays on the raster. */
    const measureCopy = () => {
      duck = new Float32Array(cols * rows).fill(1);
      const box = canvas.getBoundingClientRect();
      const range = document.createRange();
      const feather = cell * DUCK_FEATHER;
      header.querySelectorAll("h1, p, a, li, span").forEach((element) => {
        if (element === tag || element.closest(`.${styles.title}`)) return;
        range.selectNodeContents(element);
        for (const rect of range.getClientRects()) {
          if (!rect.width || !rect.height) continue;
          const left = rect.left - box.left;
          const right = rect.right - box.left;
          const top = rect.top - box.top;
          const bottom = rect.bottom - box.top;
          const r0 = Math.max(0, Math.floor((top - feather) / cell));
          const r1 = Math.min(rows, Math.ceil((bottom + feather) / cell));
          const c0 = Math.max(0, Math.floor((left - feather) / cell));
          const c1 = Math.min(cols, Math.ceil((right + feather) / cell));
          for (let row = r0; row < r1; row++) {
            const y = (row + 0.5) * cell;
            const dy = Math.max(top - y, 0, y - bottom);
            for (let col = c0; col < c1; col++) {
              const x = (col + 0.5) * cell;
              const t = Math.min(1, Math.hypot(Math.max(left - x, 0, x - right), dy) / feather);
              const i = row * cols + col;
              duck[i] = Math.min(duck[i], DUCK + (1 - DUCK) * t * t * (3 - 2 * t));
            }
          }
        }
      });
    };

    const draw = (now: number) => {
      if (!image || !mask) return;
      const travel = (w + cell * 2) / speed;
      const elapsed = reduced ? 0 : ((now - start) / 1000) % (travel + REST);
      const beam = -cell + elapsed * speed;

      for (let col = 0; col < cols; col++) {
        if (reduced) {
          glow[col] = 0.2;
          continue;
        }
        const behind = beam - (col + 0.5) * cell;
        glow[col] =
          behind < -cell / 2 ? 0 : behind < cell / 2 ? (behind + cell / 2) / cell : Math.exp(-(behind - cell / 2) / (speed * COOL));
      }

      const { data } = image;
      for (let row = 0, i = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++, i++) {
          const g = glow[col];
          const d = duck[i];
          const hot = g ** 10 * 0.6 * d;
          const p = i * 4;
          data[p] = color[i * 3] + (255 - color[i * 3]) * hot;
          data[p + 1] = color[i * 3 + 1] + (255 - color[i * 3 + 1]) * hot;
          data[p + 2] = color[i * 3 + 2] + (255 - color[i * 3 + 2]) * hot;
          data[p + 3] = 255 * (rest[i] + (lit[i] - rest[i]) * g * d);
        }
      }

      sctx.putImageData(image, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(small, 0, 0, cols * cellPx, rows * cellPx);
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = mask;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.globalCompositeOperation = "source-over";
      if (reduced) return;

      // The beam: a hairline with a short haze behind it.
      const x = beam * dpr;
      const haze = 140 * dpr;
      ctx.fillStyle = linear(ctx, x - haze, 0, x, 0, [[0, "rgba(255, 177, 224, 0)"], [1, "rgba(255, 177, 224, 0.14)"]]);
      ctx.fillRect(x - haze, 0, haze, canvas.height);
      ctx.fillStyle = "rgba(255, 241, 250, 0.9)";
      ctx.fillRect(x - 0.75 * dpr, 0, 1.5 * dpr, canvas.height);

      // The readout counts the file's pixel columns as the beam reads them.
      const read = Math.round(Math.min(1, Math.max(0, beam / w)) * FILE_WIDTH);
      const width = tag.offsetWidth;
      const side = beam > w - width - 24 ? beam - width - 8 : beam + 8;
      tag.textContent = `${String(read).padStart(4, "0")} / ${FILE_WIDTH} PX`;
      tag.style.transform = `translateX(${Math.min(w - width - 8, side)}px)`;
      tag.style.opacity = beam < 0 ? "0" : String(Math.max(0, Math.min(1, 1 - (beam - w) / (speed * 0.5))));
    };

    const loop = (now: number) => {
      draw(now);
      raf = visible ? requestAnimationFrame(loop) : 0;
    };

    const resize = () => {
      if (build()) draw(performance.now());
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    document.fonts.ready.then(() => {
      if (cols) {
        measureCopy();
        draw(performance.now());
      }
    });
    if (reduced) return () => ro.disconnect();

    const io = new IntersectionObserver(([entry]) => {
      visible = Boolean(entry?.isIntersecting);
      if (visible && !raf) {
        start = performance.now();
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, []);

  return (
    <>
      <canvas ref={canvasRef} className={styles.gicleeScan} aria-hidden="true" />
      <span ref={tagRef} className={styles.gicleeTag} aria-hidden="true" />
    </>
  );
}
