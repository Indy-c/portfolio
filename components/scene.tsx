"use client";

import { useEffect, useRef } from "react";

function drawMark(
  ctx: CanvasRenderingContext2D,
  mark: Path2D,
  dot: Path2D,
  time: number,
  x: number,
  y: number,
) {
  const { sin, cos, PI } = Math;
  const { width, height, clientWidth } = ctx.canvas;
  ctx.setTransform(width / 720, 0, 0, height / 660, 0, 0);
  ctx.clearRect(0, 0, 720, 660);
  for (let a = 70; a <= 650; a += 20) {
    for (let b = 80; b <= 580; b += 20) {
      ctx.globalAlpha = 0.28 * sin(PI * (b - 60) / 540) * sin(PI * (a - 50) / 620);
      ctx.fillStyle = "#8fb7d5";
      ctx.fillRect(a, b, 1.3, 1.3);
    }
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = "#8ba5bb";
  for (const a of [80, 630]) {
    for (const b of [110, 550]) {
      ctx.fillRect(a - 4, b, 8, 0.6);
      ctx.fillRect(a, b - 4, 0.6, 8);
    }
  }

  const angle = -2.85 + sin(time * 0.5) * 0.22 + x * 0.85;
  const depth = 92 + 10 * sin(time * 0.8) + y * 22;
  const edge = ctx.createLinearGradient(1, 31, 44, 3);
  ["#b0e3ff", "#285695", "#87d1ff", "#4175ac", "#bdedff"].forEach(
    (color, i) => edge.addColorStop(i / 4, color),
  );

  // Draw the brand outline back to front, keeping its front face for the engraving.
  ctx.lineJoin = "round";
  for (let j = 46; j >= 0; j--) {
    const fraction = j / 46;
    const offset = fraction - 0.5;
    ctx.setTransform(width / 720, 0, 0, height / 660, 0, 0);
    ctx.translate(355 - offset * (83 + 22 * x + 12 * cos(time * 0.6)), 326 - depth * offset);
    ctx.transform(10.1, angle, -0.28 + 0.7 * x, 11.15 - 0.5 * y, 0, 0);
    ctx.translate(-26.5, -17);
    ctx.lineWidth = 0.075;
    ctx.fillStyle = "#081120";
    ctx.strokeStyle = edge;
    ctx.fill(mark);
    ctx.fill(dot);
    ctx.globalAlpha = 0.58 + 0.36 * cos(fraction * 2 * PI + time * 0.55);
    ctx.stroke(mark);
    ctx.stroke(dot);
    ctx.globalAlpha = 1;
  }

  const face = ctx.createLinearGradient(5, 0, 36, 36);
  ["#e6f5ff", "#8bc5f5", "#4387cc", "#255996"].forEach(
    (color, i) => face.addColorStop(i / 3, color),
  );
  ctx.fillStyle = face;
  ctx.fill(mark);
  ctx.save();
  ctx.clip(mark);
  ctx.fillStyle = "#091427";
  const spacing = Math.max(1, Math.ceil(600 / clientWidth));
  for (let i = 0; i < 144; i += spacing) {
    ctx.fillRect(0, 3 + i * 0.197, 42, spacing * (0.047 + 0.067 * i / 144));
  }
  ctx.restore();
  ctx.fillStyle = "#a4dcff";
  ctx.fill(dot);
  ctx.lineWidth = 0.086;
  ctx.strokeStyle = "#d9efff";
  ctx.stroke(mark);
  ctx.stroke(dot);
}

export function Monogram({ paused }: { paused: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const pose = useRef({ time: 0, x: 0, y: 0 });

  useEffect(() => {
    const node = canvas.current!;
    const ctx = node.getContext("2d");
    if (!ctx || typeof Path2D === "undefined") return;
    const mark = new Path2D("M1 31 15 3h8v16L32 3h8v28h-8V17l-8 14h-8V17L9 31z");
    const dot = new Path2D("M44 23h8v8h-8z");
    let { time, x, y } = pose.current;
    let targetX = x, targetY = y;
    let last = 0, frame = 0;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      targetX = event.clientX * 2 / innerWidth - 1;
      targetY = event.clientY * 2 / innerHeight - 1;
    };
    const reset = () => { targetX = targetY = 0; };
    const draw = (now: number) => {
      if (now - last >= 32) {
        time += Math.min(0.06, (now - last) / 1000);
        last = now;
        x += (targetX - x) * 0.065;
        y += (targetY - y) * 0.065;
        drawMark(ctx, mark, dot, time, x, y);
      }
      frame = requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(2, devicePixelRatio * 1.55, 1800 / node.clientWidth);
      node.width = Math.round(node.clientWidth * ratio);
      node.height = Math.round(node.clientHeight * ratio);
      drawMark(ctx, mark, dot, time, x, y);
      node.classList.add("ready");
    });
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !paused) frame = requestAnimationFrame(draw);
    });
    resize.observe(node);
    observer.observe(node);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      pose.current = { time, x, y };
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", reset);
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused]);

  return <canvas ref={canvas} />;
}

export function Landscape() {
  const landscape = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = landscape.current!;
    const section = node.closest("footer")!;
    const move = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      node.style.setProperty("--pan", (event.clientX / innerWidth - 0.5) * 18 + "px");
      node.style.setProperty("--lift", (event.clientY / innerHeight - 0.5) * 10 + "px");
    };
    section.addEventListener("pointermove", move);
    return () => section.removeEventListener("pointermove", move);
  }, []);
  return (
    <div className="closing-art" ref={landscape} aria-hidden="true">
      <div className="moon" />
      <div className="ridge far" />
      <div className="ridge middle" />
      <div className="ridge near" />
    </div>
  );
}
