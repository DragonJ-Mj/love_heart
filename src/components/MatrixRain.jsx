import { useEffect, useRef } from "react";

// Characters: mix of katakana-esque glyphs, digits, and a few heart glyphs
const CHARS =
  "アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワン0123456789♥♡";

/**
 * Full-viewport matrix-style rain, tuned to a baby-pink / black palette.
 * `intensity` (0-1) controls brightness + trail persistence so the rain
 * can recede into an ambient backdrop once the reveal narrative starts.
 */
export default function MatrixRain({ intensity = 1, speed = 1 }) {
  const canvasRef = useRef(null);
  const intensityRef = useRef(intensity);
  const speedRef = useRef(speed);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let width, height, columns, drops, fontSize;
    let raf;

    const setup = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      fontSize = width < 640 ? 16 : 20;
      columns = Math.ceil(width / fontSize);
      drops = new Array(columns).fill(0).map(() => Math.random() * -50);
    };
    setup();

    const onResize = () => setup();
    window.addEventListener("resize", onResize);

    let last = performance.now();
    const draw = (now) => {
      const dt = Math.min(now - last, 50);
      last = now;
      const currentIntensity = intensityRef.current;
      const currentSpeed = speedRef.current;

      // Trail fade: lower intensity fades faster -> rain feels like it recedes
      const fadeAlpha = 0.065 + (1 - currentIntensity) * 0.12;
      ctx.fillStyle = `rgba(5, 0, 4, ${fadeAlpha})`;
      ctx.fillRect(0, 0, width, height);

      ctx.font = `${fontSize}px "JetBrains Mono", monospace`;
      ctx.textBaseline = "top";

      for (let i = 0; i < columns; i++) {
        const char = CHARS[Math.floor(Math.random() * CHARS.length)];
        const x = i * fontSize;
        const y = drops[i] * fontSize;

        if (y >= 0 && y < height) {
          const flash = Math.random() < 0.025;
          const alpha = 0.55 + Math.random() * 0.45 * currentIntensity;
          if (flash) {
            ctx.fillStyle = `rgba(255, 248, 251, ${Math.min(1, alpha + 0.3) * currentIntensity + 0.05})`;
          } else {
            const usesDeep = Math.random() < 0.45;
            const base = usesDeep ? "255, 47, 135" : "255, 179, 217";
            ctx.fillStyle = `rgba(${base}, ${alpha * currentIntensity + 0.05})`;
          }
          ctx.fillText(char, x, y);
        }

        if (y * fontSize > height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i] += (0.4 + Math.random() * 0.5) * currentSpeed * (dt / 16);
      }

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        display: "block",
        zIndex: 0,
      }}
      aria-hidden="true"
    />
  );
}
