"use client";

import { useEffect, useRef } from "react";

interface FieldNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const LINK_DISTANCE = 120;
const CURSOR_DISTANCE = 160;
const MOUSE_RADIUS = 180;
const MAX_NODES = 64;

export function NetworkCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let nodes: FieldNode[] = [];
    const pointer = { x: -9999, y: -9999 };

    const signalRGB = () => {
      const raw = getComputedStyle(document.documentElement)
        .getPropertyValue("--c-signal")
        .trim();
      return raw ? raw.split(/\s+/).map(Number) : [56, 189, 248];
    };

    const seedNodes = () => {
      const count = Math.max(
        20,
        Math.min(MAX_NODES, Math.floor((width * height) / 26000))
      );
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: 1.2 + Math.random() * 1.2,
      }));
    };

    const draw = () => {
      const [r, g, b] = signalRGB();
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < nodes.length; i++) {
        const nodeA = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = nodeA.x - nodeB.x;
          const dy = nodeA.y - nodeB.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DISTANCE) {
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${
              (1 - dist / LINK_DISTANCE) * 0.22
            })`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.stroke();
          }
        }
        if (pointer.x > -999) {
          const dx = nodeA.x - pointer.x;
          const dy = nodeA.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < CURSOR_DISTANCE) {
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${
              (1 - dist / CURSOR_DISTANCE) * 0.14
            })`;
            ctx.beginPath();
            ctx.moveTo(nodeA.x, nodeA.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }
      ctx.fillStyle = `rgba(${r}, ${g}, ${b}, 0.65)`;
      for (const node of nodes) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const step = () => {
      for (const node of nodes) {
        const dx = pointer.x - node.x;
        const dy = pointer.y - node.y;
        const dist = Math.hypot(dx, dy);
        if (dist < MOUSE_RADIUS && dist > 0.001) {
          node.vx += (dx / dist) * 0.015;
          node.vy += (dy / dist) * 0.015;
        }
        node.vx *= 0.96;
        node.vy *= 0.96;
        const speed = Math.hypot(node.vx, node.vy);
        if (speed > 0.6) {
          node.vx = (node.vx / speed) * 0.6;
          node.vy = (node.vy / speed) * 0.6;
        }
        node.x += node.vx;
        node.y += node.vy;
        if (node.x < -8) node.x = width + 8;
        if (node.x > width + 8) node.x = -8;
        if (node.y < -8) node.y = height + 8;
        if (node.y > height + 8) node.y = -8;
      }
    };

    const tick = () => {
      step();
      draw();
      rafId = window.requestAnimationFrame(tick);
    };

    const onResize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedNodes();
      if (reducedMotion) draw();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.x = -9999;
      pointer.y = -9999;
    };

    onResize();

    window.addEventListener("resize", onResize);

    if (!reducedMotion) {
      canvas.parentElement?.addEventListener("pointermove", onPointerMove);
      canvas.parentElement?.addEventListener("pointerleave", onPointerLeave);
      rafId = window.requestAnimationFrame(tick);
    }

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
      canvas.parentElement?.removeEventListener("pointermove", onPointerMove);
      canvas.parentElement?.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
