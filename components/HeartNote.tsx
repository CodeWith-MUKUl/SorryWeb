
"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";

// Heart burst animation
function HeartBurst({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          className="burst-layer"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          exit={{ opacity: 0 }}
        >
          {Array.from({ length: 28 }, (_, i) => (
            <motion.span
              key={i}
              className="burst-heart"
              initial={{
                x: 0,
                y: 0,
                scale: 0,
                rotate: 0,
              }}
              animate={{
                x:
                  Math.cos((i / 28) * Math.PI * 2) *
                  (90 + (i % 5) * 28),
                y:
                  Math.sin((i / 28) * Math.PI * 2) *
                  (100 + (i % 4) * 25),
                scale: 1,
                rotate: i * 27,
                opacity: 0,
              }}
              transition={{
                duration: 1.5,
                ease: "easeOut",
              }}
            >
              {["💗", "💕", "✨", "💖"][i % 4]}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Main Heart Note Component
export default function HeartNote() {
  const [heartRevealed, setHeartRevealed] = useState(false);
  const [burst, setBurst] = useState(false);

  const reduceMotion = useReducedMotion();

  const revealHeart = () => {
    if (heartRevealed) return;

    setHeartRevealed(true);
    setBurst(true);

    window.setTimeout(() => {
      setBurst(false);
    }, 1600);
  };

  return (
    <>
      <section
        className="heart-note-section section-wrap"
        id="heart-note"
      >
        <motion.div
          className="heart-note-card"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <span className="eyebrow">
            03 — a tiny secret
          </span>

          <h2>
            I saved a little
            <br />
            <em>heart for you.</em>
          </h2>

          <p>
            All these hearts were waiting for one
            special person to find the middle one. 💗
          </p>

          {/* Heart Grid */}
          <div
            className="heart-grid"
            aria-label="A little heart surprise"
          >
            {Array.from({ length: 9 }, (_, index) => (
              index === 4 ? (
                <motion.button
                  key={index}
                  type="button"
                  className={`heart-cell heart-center ${
                    heartRevealed ? "revealed" : ""
                  }`}
                  onClick={revealHeart}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.88 }}
                  aria-label="Reveal the hidden heart"
                >
                  {heartRevealed ? "💗" : "♡"}
                </motion.button>
              ) : (
                <motion.span
                  key={index}
                  className="heart-cell"
                  animate={
                    reduceMotion
                      ? undefined
                      : {
                          y: [0, -5, 0],
                          rotate: [
                            0,
                            index % 2 ? 7 : -7,
                            0,
                          ],
                        }
                  }
                  transition={{
                    duration: 2.4 + (index % 3) * 0.35,
                    repeat: Infinity,
                    delay: index * 0.08,
                  }}
                >
                  💗
                </motion.span>
              )
            ))}
          </div>

          {/* Winning Message */}
          <AnimatePresence mode="wait">
            {heartRevealed ? (
              <motion.div
                className="won-heart-message"
                initial={{
                  opacity: 0,
                  y: 10,
                  scale: 0.9,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{ opacity: 0 }}
              >
                <span>🥹💞</span>

                <h3>You Won my Heart</h3>

                <p>
                  And you have had it all along. ♡
                </p>
              </motion.div>
            ) : (
              <motion.p
                className="heart-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                psst… tap the empty heart in the middle ✨
              </motion.p>
            )}
          </AnimatePresence>

          {/* Teddy Bears */}
          <div
            className="heart-note-bears"
            aria-hidden="true"
          >
            <span>🧸</span>
            <span>🐻‍❄️</span>
            <span>🧸</span>
          </div>
        </motion.div>
      </section>

      {/* Celebration animation */}
      <HeartBurst active={burst} />
    </>
  );
}
