import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MatrixRain from "./components/MatrixRain.jsx";
import Countdown from "./components/Countdown.jsx";
import WordReveal from "./components/WordReveal.jsx";
import HeartReveal from "./components/HeartReveal.jsx";

const STAGES = ["start", "matrix", "countdown", "words", "heart"];
const MATRIX_INTRO_MS = 3200;

export default function App() {
  const [stage, setStage] = useState("start");
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    if (stage !== "matrix") return;
    const t = setTimeout(() => setStage("countdown"), MATRIX_INTRO_MS);
    return () => clearTimeout(t);
  }, [stage]);

  const begin = () => setStage("matrix");
  const goCountdownDone = useCallback(() => setStage("words"), []);
  const goWordsDone = useCallback(() => setStage("heart"), []);
  const replay = () => {
    setRunId((r) => r + 1);
    setStage("start");
  };

  const rainIntensity =
    stage === "start" ? 0.3 : stage === "matrix" ? 1 : stage === "heart" ? 0.08 : 0.35;
  const rainSpeed = stage === "matrix" ? 1 : 0.55;

  return (
    <div
      key={runId}
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        background: "var(--black)",
        overflow: "hidden",
      }}
    >
      <MatrixRain intensity={rainIntensity} speed={rainSpeed} />

      <AnimatePresence mode="wait">
        {stage === "start" && (
          <motion.div
            key="start"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              position: "relative",
              zIndex: 2,
              width: "100%",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              padding: "0 6vw",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.8rem",
                letterSpacing: "0.5em",
                color: "var(--pink-soft)",
                textTransform: "uppercase",
                marginBottom: "1.4rem",
              }}
            >
              a small transmission
            </span>
            <h1
              style={{
                fontFamily: "var(--font-script)",
                fontWeight: 400,
                fontSize: "clamp(3.2rem, 12vw, 6.5rem)",
                color: "var(--white)",
                margin: 0,
                textShadow: "0 0 20px var(--pink-deep), 0 0 70px var(--pink-glow)",
              }}
            >
              for Rapunzel
            </h1>
            <motion.button
              onClick={begin}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              style={{
                marginTop: "3rem",
                background: "var(--pink-deep)",
                border: "none",
                color: "var(--white)",
                borderRadius: "999px",
                padding: "0.9rem 2.4rem",
                fontFamily: "var(--font-mono)",
                fontWeight: 700,
                fontSize: "0.95rem",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                cursor: "pointer",
                boxShadow: "0 0 30px var(--pink-glow)",
              }}
            >
              tap to begin
            </motion.button>
          </motion.div>
        )}

        {stage === "matrix" && (
          <motion.div
            key="matrix"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: "relative",
              zIndex: 2,
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              paddingBottom: "8vh",
            }}
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 1, 0] }}
              transition={{ duration: MATRIX_INTRO_MS / 1000, times: [0, 0.2, 0.75, 1] }}
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "0.85rem",
                letterSpacing: "0.4em",
                color: "var(--pink-pale)",
                textTransform: "uppercase",
                opacity: 0.85,
              }}
            >
              decrypting a message...
            </motion.span>
          </motion.div>
        )}

        {stage === "countdown" && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <Countdown onComplete={goCountdownDone} />
          </motion.div>
        )}

        {stage === "words" && (
          <motion.div
            key="words"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <WordReveal onComplete={goWordsDone} />
          </motion.div>
        )}

        {stage === "heart" && (
          <motion.div
            key="heart"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <HeartReveal onReplay={replay} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
