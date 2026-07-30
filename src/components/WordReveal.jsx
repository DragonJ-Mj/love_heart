import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const WORDS = [
  { text: "Are", hold: 560 },
  { text: "You", hold: 560 },
  { text: "Ready", hold: 640 },
  { text: "Love", hold: 900, big: true },
];

export default function WordReveal({ onComplete }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (index >= WORDS.length) {
      const t = setTimeout(onComplete, 320);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setIndex((i) => i + 1), WORDS[index].hold);
    return () => clearTimeout(t);
  }, [index, onComplete]);

  const current = WORDS[index];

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
        {current && (
          <motion.div
            key={current.text}
            initial={{ opacity: 0, y: 26, letterSpacing: "0.4em", filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, letterSpacing: "0.06em", filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -22, filter: "blur(6px)" }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            style={{
              fontFamily: current.big ? "var(--font-script)" : "var(--font-mono)",
              fontWeight: current.big ? 400 : 700,
              fontSize: current.big
                ? "clamp(5rem, 20vw, 10rem)"
                : "clamp(2.6rem, 11vw, 5.5rem)",
              color: current.big ? "var(--pink-deep)" : "var(--white)",
              textShadow: current.big
                ? "0 0 30px var(--pink-deep), 0 0 90px var(--pink-glow)"
                : "0 0 16px var(--pink-glow)",
              textTransform: current.big ? "none" : "uppercase",
            }}
          >
            {current.text}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
