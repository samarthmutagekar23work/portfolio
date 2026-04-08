"use client";
import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Particle {
  x: number; y: number; vx: number; vy: number
  r: number; life: number; maxLife: number
}

function makeParticle(W: number, H: number): Particle {
  return {
    x: Math.random() * W,
    y: Math.random() * H,
    vx: (Math.random() - 0.5) * 0.28,
    vy: (Math.random() - 0.5) * 0.28,
    r: Math.random() * 1.2 + 0.4,
    life: Math.random() * 200,
    maxLife: 500 + Math.random() * 300,
  }
}

export function BackgroundCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d")!;

    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let mouseX = -999, mouseY = -999;
    let animId: number;

    const COUNT = 70;
    let particles: Particle[] = Array.from({ length: COUNT }, () => makeParticle(W, H));

    const onMouseMove = (e: MouseEvent) => { mouseX = e.clientX; mouseY = e.clientY; };
    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
      particles = Array.from({ length: COUNT }, () => makeParticle(W, H));
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    function tick() {
      ctx.clearRect(0, 0, W, H);
      const dark = resolvedTheme !== "light";
      const rgb = dark ? "255,255,255" : "20,20,20";

      ctx.strokeStyle = `rgba(${rgb},${dark ? 0.025 : 0.04})`;
      ctx.lineWidth = 0.5;
      for (let x = 0; x <= W; x += 52) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
      }
      for (let y = 0; y <= H; y += 52) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        const dx = p.x - mouseX;
        const dy = p.y - mouseY;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d < 110 && d > 0) {
          p.vx += (dx / d) * 0.07;
          p.vy += (dy / d) * 0.07;
        }

        p.vx *= 0.992;
        p.vy *= 0.992;
        p.x += p.vx;
        p.y += p.vy;
        p.life++;

        if (p.x < 0) { p.x = 0; p.vx = Math.abs(p.vx); }
        if (p.x > W) { p.x = W; p.vx = -Math.abs(p.vx); }
        if (p.y < 0) { p.y = 0; p.vy = Math.abs(p.vy); }
        if (p.y > H) { p.y = H; p.vy = -Math.abs(p.vy); }

        if (p.life > p.maxLife) {
          particles[i] = makeParticle(W, H);
          continue;
        }

        const alpha = Math.sin((p.life / p.maxLife) * Math.PI) * 0.5;

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const cx = p.x - q.x;
          const cy = p.y - q.y;
          const cd = Math.sqrt(cx * cx + cy * cy);
          if (cd < 130) {
            ctx.strokeStyle = `rgba(${rgb},${(1 - cd / 130) * 0.1})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = `rgba(${rgb},${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(tick);
    }

    tick();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
    };
  }, [resolvedTheme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
        zIndex: 0,
        pointerEvents: "none",
        opacity: 0.2,
        display: "block",
      }}
    />
  );
}
