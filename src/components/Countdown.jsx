import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const STEPS = ["3", "2", "1"];
const STEP_MS = 780;

export default function Countdown({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= STEPS.length) {
      const t = setTimeout(onComplete, 260);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex((i) => i + 1), STEP_MS);
    return () => clearTimeout(t);
  }, [index, onComplete]);

  return (
    <div
      style={{
        position: "relative",
        zIndex: 2,
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <AnimatePresence mode="wait">
        {index < STEPS.length && (
          <motion.div
            key={STEPS[index]}
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.6 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: "var(--font-mono)",
              fontWeight: 800,
              fontSize: "clamp(6rem, 24vw, 13rem)",
              color: "var(--white)",
              textShadow:
                "0 0 20px var(--pink-deep), 0 0 60px var(--pink-glow), 0 0 120px var(--pink-glow)",
              letterSpacing: "0.02em",
            }}
          >
            {STEPS[index]}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
