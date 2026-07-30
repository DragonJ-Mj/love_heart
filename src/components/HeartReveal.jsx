import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";

// Parametric heart curve, sampled + filled with a rejection-sampled interior
function buildHeartPoints(count, scale) {
  const outlineCount = Math.floor(count * 0.35);
  const points = [];

  for (let i = 0; i < outlineCount; i++) {
    const t = (i / outlineCount) * Math.PI * 2;
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y =
      -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
    points.push({ x: x * scale, y: y * scale });
  }

  const isInside = (x, y) => {
    const nx = x / scale;
    const ny = -y / scale;
    const eq = Math.pow(nx * nx + ny * ny - 1, 3) - nx * nx * Math.pow(ny, 3);
    return eq <= 0;
  };

  let tries = 0;
  while (points.length < count && tries < count * 40) {
    tries++;
    const rx = (Math.random() * 2 - 1) * 18 * scale;
    const ry = (Math.random() * 2 - 1) * 18 * scale;
    if (isInside(rx, ry)) points.push({ x: rx, y: ry });
  }

  return points;
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

export default function HeartReveal({ onReplay }) {
  const canvasRef = useRef(null);
  const [showText, setShowText] = useState(false);
  const [showReplay, setShowReplay] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height, particles, raf;
    const startTime = performance.now();
    const formMs = 1500;

    const setup = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const scale = Math.min(width, height) / 34;
      const cx = width / 2;
      const cy = height / 2 - height * 0.03;
      const targets = buildHeartPoints(width < 640 ? 340 : 620, scale);

      particles = targets.map((t) => ({
        sx: Math.random() * width,
        sy: Math.random() * height,
        tx: cx + t.x,
        ty: cy + t.y,
        size: 1.4 + Math.random() * 2.2,
        deep: Math.random() < 0.4,
        twinkleOffset: Math.random() * Math.PI * 2,
      }));
    };
    setup();
    const onResize = () => setup();
    window.addEventListener("resize", onResize);

    const draw = (now) => {
      ctx.clearRect(0, 0, width, height);
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / formMs);
      const eased = easeOutCubic(progress);

      const pulse =
        progress >= 1 ? 1 + Math.sin((now - startTime - formMs) / 420) * 0.035 : 1;

      const cx = width / 2;
      const cy = height / 2 - height * 0.03;

      for (const p of particles) {
        const x = p.sx + (p.tx - p.sx) * eased;
        const y = p.sy + (p.ty - p.sy) * eased;
        const px = progress >= 1 ? cx + (x - cx) * pulse : x;
        const py = progress >= 1 ? cy + (y - cy) * pulse : y;

        const twinkle =
          progress >= 1
            ? 0.65 + 0.35 * Math.sin(now / 260 + p.twinkleOffset)
            : 0.85;
        const color = p.deep ? "255, 47, 135" : "255, 179, 217";
        ctx.beginPath();
        ctx.fillStyle = `rgba(${color}, ${twinkle})`;
        ctx.shadowColor = `rgba(${color}, 0.9)`;
        ctx.shadowBlur = 8;
        ctx.arc(px, py, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      if (progress >= 1 && !ctx.__revealed) {
        ctx.__revealed = true;
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    const textTimer = setTimeout(() => setShowText(true), formMs + 200);
    const replayTimer = setTimeout(() => setShowReplay(true), formMs + 1400);
    const confettiTimer = setTimeout(() => {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.55 },
        colors: ["#ff2f87", "#ff6fb3", "#ffb3d9", "#fff8fb"],
        scalar: 0.9,
      });
      setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 100,
          origin: { y: 0.5 },
          colors: ["#ff2f87", "#ffb3d9", "#fff8fb"],
          scalar: 0.7,
        });
      }, 300);
    }, formMs + 150);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      clearTimeout(textTimer);
      clearTimeout(replayTimer);
      clearTimeout(confettiTimer);
    };
  }, []);

  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        height: "100%",
      }}
    >
      <canvas
        ref={canvasRef}
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        aria-hidden="true"
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "0 6vw",
          pointerEvents: "none",
        }}
      >
        {showText && (
          <motion.p
            initial={{ opacity: 0, y: 14, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-script)",
              fontSize: "clamp(2.4rem, 7.5vw, 4.4rem)",
              color: "var(--white)",
              textShadow:
                "0 0 18px var(--pink-deep), 0 0 46px var(--pink-glow)",
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            I love you Rapunzel
          </motion.p>
        )}

        {showReplay && (
          <motion.button
            onClick={onReplay}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              pointerEvents: "auto",
              marginTop: "2.4rem",
              background: "transparent",
              border: "1px solid var(--pink-mid)",
              color: "var(--pink-pale)",
              borderRadius: "999px",
              padding: "0.7rem 1.6rem",
              fontFamily: "var(--font-mono)",
              fontSize: "0.85rem",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              cursor: "pointer",
              boxShadow: "0 0 24px var(--pink-glow)",
            }}
          >
            ↻ replay
          </motion.button>
        )}
      </div>
    </div>
  );
}
