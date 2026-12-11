"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronDown, Copy, Heart, Mail, Sparkles, Volume2, VolumeX, X
} from "lucide-react";
import HeartNote from "./HeartNote";


const GIRLFRIEND_NAME = "My Love"; // Change this to her name / nickname
const YOUR_NAME = "Your Mukul (Mukku)🥺"; // Change this to your name
const APOLOGY_NOTE =
  " I’m really sorry for what I said in that voice note earlier. Saying \" you can go away if you're bored \" was careless and immature, and I completely understand why it hurt you. The truth is, I don't want you to go anywhere—I value you and our time together way too much to ever make you feel unwanted or easily replaceable. I shouldn't have let my own overthinking make you feel pushed away.  I’m really, really sorry. Main actually tumhe console karna chahta tha aur comfort dena chahta tha, par mere words bilkul ulte pad gaye. Tumhe hurt karne ka mera koi intention nahi tha tum mere liye bohot special ho aur main kabhi nahi chahunga ki tum mujhse door jao .I know I may have hurt you, and I am truly sorry. I never want you to feel unimportant or unheard. You deserve patience, honesty, and love — not excuses. I cannot undo the moment, but I can learn from it and show you through my actions how much you mean to me. Please forgive me, and whenever you're ready to talk, I’m right here.";
const LOVE_REASONS = [
  ["Your smile", "It has a way of making even an ordinary day feel special. 🌷"],
  ["Your heart", "The kindness you carry is one of my favourite things about you. 🥹"],
  ["Your little ways", "All the tiny things you do that make you wonderfully you. 🧸"],
  ["Us", "I love the memories we make and the ones we still have ahead. 💗"],
];
const MEMORIES = [
  ["The little moments", "The random laughs that turn into our favourite memories."],
  ["Our silly side", "The jokes that probably make sense only to us. 🤭"],
  ["More chapters", "A lot of lovely moments are still waiting for us."],
];

const floatingHearts = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 37 + 7) % 100}%`,
  delay: (i % 7) * 0.7,
  duration: 8 + (i % 5) * 1.5,
  size: 12 + (i % 4) * 7,
}));

function HeartBurst({ active }: { active: boolean }) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div className="burst-layer" initial={{ opacity: 1 }} animate={{ opacity: 0 }} exit={{ opacity: 0 }}>
          {Array.from({ length: 28 }, (_, i) => (
            <motion.span
              key={i}
              className="burst-heart"
              initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
              animate={{
                x: Math.cos((i / 28) * Math.PI * 2) * (90 + (i % 5) * 28),
                y: Math.sin((i / 28) * Math.PI * 2) * (100 + (i % 4) * 25),
                scale: 1,
                rotate: i * 27,
                opacity: 0,
              }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            >
              {["💗", "💕", "✨", "💖"][i % 4]}
            </motion.span>
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function ApologyPage() {
  const [letterOpen, setLetterOpen] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [burst, setBurst] = useState(false);
const [soundOn, setSoundOn] = useState(true);
  const [copied, setCopied] = useState(false);
   const [won, setWon] = useState(false);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const audioRef = useRef<AudioContext | null>(null);
  const reduceMotion = useReducedMotion();
  const songRef = useRef<HTMLIFrameElement>(null);
    const cells = [
    "❤️", "❌", "❌",
    "❌", "", "❌",
    "❌", "❌", "❤️",
  ];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLetterOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const celebrate = () => {
    setAccepted(true);
    setBurst(true);
    window.setTimeout(() => setBurst(false), 1600);
  };



const toggleSound = () => {
  const command = soundOn ? "pauseVideo" : "playVideo";

  songRef.current?.contentWindow?.postMessage(
    JSON.stringify({
      event: "command",
      func: command,
      args: [],
    }),
    "https://www.youtube.com"
  );

  setSoundOn(!soundOn);
};

  

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.prompt("Copy this link:", window.location.href);
    }
  };

  const moveNoButton = () => {
    setNoPosition({ x: (Math.random() - 0.5) * 130, y: (Math.random() - 0.5) * 70 });
  };

  return (
    <main className="site-shell">

<iframe
  ref={songRef}
  src="https://www.youtube.com/embed/r6LNuLH4skg?enablejsapi=1&autoplay=1&playsinline=1"
  title="Background Song"
  allow="autoplay; encrypted-media"
  onLoad={() => {
    songRef.current?.contentWindow?.postMessage(
      JSON.stringify({
        event: "command",
        func: "playVideo",
        args: [],
      }),
      "https://www.youtube.com"
    );
  }}
  style={{
    position: "fixed",
    left: "-300px",
    width: "200px",
    height: "200px",
    border: 0,
  }}
/>

      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="floating-layer" aria-hidden="true">
        {floatingHearts.map((heart, i) => (
          <motion.span
            key={i}
            className="floating-heart"
            style={{ left: heart.left, fontSize: heart.size }}
            initial={{ y: "105vh", opacity: 0 }}
            animate={{ y: "-12vh", opacity: [0, 0.7, 0.7, 0] }}
            transition={{ duration: heart.duration, delay: heart.delay, repeat: Infinity, ease: "linear" }}
          >
            {i % 3 === 0 ? "♡" : "♥"}
          </motion.span>
        ))}
      </div>

      <header className="topbar">
        <a className="brand" href="#home" aria-label="Back to top"><span>♡</span> A little note</a>
        <div className="top-actions">
          <button className="sound-button" onClick={toggleSound} aria-label={soundOn ? "Turn sound off" : "Play a tiny sound"}>
            {soundOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
            <span>{soundOn ? "Sound on" : "Sound off"}</span>
          </button>
          <span className="tiny-pill"><Sparkles size={13} /> made with love</span>
        </div>
      </header>

      <section className="hero section-wrap" id="home">
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="eyebrow"><Heart size={13} fill="currentColor" /> a tiny website for someone special</span>
          <h1>Hey, {GIRLFRIEND_NAME}<span className="pink-dot">.</span><br /><em>Can we talk?</em></h1>
          <p className="hero-lead">I made a little something for you. It comes with a teddy, a letter, and a whole lot of feelings. 🥺</p>
          <a className="primary-button" href="#letter">Open your little surprise <Heart size={17} fill="currentColor" /></a>
          <div className="hero-footnote flex items-center justify-center gap-3 lg:justify-start">
          <h4 className="text-white text-md">No pressure, just a little love from me</h4>
          <span className="tiny-heart">♡</span> </div>
        </motion.div>

        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.86, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 90, damping: 14, delay: 0.15 }}
        >
          <div className="art-sparkle sparkle-a">✦</div>
          <div className="art-sparkle sparkle-b">✧</div>
          <div className="art-sparkle sparkle-c">♡</div>
          <div className="hero-art-circle">
            <div className="teddy">🧸</div>
            <div className="teddy-heart">💗</div>
            <div className="teddy-caption">a hug for you</div>
          </div>
          <div className="sticker sticker-left">sending hugs<br />your way <span>🫂💓💌</span></div>
          <div className="sticker sticker-right">you are<br />my favourite <span>♡</span></div>
        </motion.div>
        <a className="scroll-cue" href="#letter"><span>scroll a little</span><ChevronDown size={16} /></a>
      </section>

      <section className="letter-section section-wrap" id="letter">
        <div className="section-heading">
          <span className="eyebrow">01 — something from my heart</span>
          <h2>A little letter,<br /><em>just for you.</em></h2>
          <p>There's something I really want you to know.</p>
        </div>
        <motion.button
          className={`envelope ${letterOpen ? "is-open" : ""}`}
          onClick={() => setLetterOpen(true)}
          whileHover={reduceMotion ? undefined : { y: -2, rotate: -1 }}
          whileTap={{ scale: 0.98 }}
          aria-label="Open your apology letter"
        >
          <div className="envelope-back" />
          <div className="letter-paper">
            <span className="letter-top">to my favourite person</span>
            <span className="letter-title">I'm sorry ♡</span>
            <span className="letter-preview">I have a few things<br />I want to tell you...</span>
            <span className="letter-sign">with love, always</span>
          </div>
          <div className="envelope-flap" />
          <div className="envelope-front" />
          <div className="envelope-seal"><Heart size={25} fill="currentColor" /></div>
          <span className="envelope-hint"><Mail size={14} /> tap to open</span>
        </motion.button>
        <p className=" text-amber-50">I wrote this slowly, with you on my mind. 💌</p>
      </section>

 <HeartNote></HeartNote>

      <section className="reasons-section section-wrap">
        <div className="section-heading centered">
          <span className="eyebrow">02 — in case you forgot</span>
          <h2>Little things I <em>adore</em><br />about you.</h2>
          <p>Not a complete list. I'd need a whole website for that.</p>
        </div>
        <div className="reasons-grid">
          {LOVE_REASONS.map(([title, description], index) => (
            <motion.article
              className="reason-card"
              key={title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ delay: index * 0.09, duration: 0.5 }}
              whileHover={{ y: -7, rotate: index % 2 ? 1 : -1 }}
            >
              <span className="reason-number">0{index + 1}</span>
              <span className="reason-icon">{["🌷", "🦋", "🧸", "💞"][index]}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="card-heart">♡</span>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="promise-section">
        <div className="promise-inner section-wrap">
          <span className="eyebrow">04 — a promise, not just words</span>
          <div className="promise-quote">“I don't want to be right.<br />I want to understand you.”</div>
          <p>I know an apology means more when it is followed by changed actions. I want to listen better, communicate honestly, and make sure you feel valued.</p>
          <div className="promise-sign">— {YOUR_NAME} <span>♡</span></div>
        </div>
      </section>

      <section className="final-section section-wrap" id="final">
        <motion.div className="final-teddy" animate={reduceMotion ? undefined : { y: [0, -9, 0], rotate: [0, 2, 0] }} transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}>🧸</motion.div>
        <span className="eyebrow">05 — one tiny question</span>
        <h2>Can I have a<br /><em>little chance</em> to make it better?</h2>
        <p>No pressure to answer right away. I just wanted you to know how much you matter to me.</p>
        {!accepted ? (
          <div className="answer-area">
            <button className="primary-button answer-yes" onClick={celebrate}>A little chance 💗 <Heart size={16} fill="currentColor" /></button>
            <motion.button
              className="soft-button answer-no"
              animate={{ x: noPosition.x, y: noPosition.y }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              onMouseEnter={moveNoButton}
              onClick={moveNoButton}
            >
              Not yet 😏
            </motion.button>
          </div>
        ) : (
          <motion.div className="accepted-message" initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}>
            <span>🥹💗🧸</span>
            <h3>Thank you, my love.</h3>
            <p>I'll do my best to make that chance count. One day, one action at a time.</p>
          </motion.div>
        )}
        <div className="final-signoff flex items-center justify-center gap-3"><h4 className="text-zinc-200">sending you the biggest virtual hug</h4> <span>♡</span></div>
      </section>

      <HeartBurst active={burst} />

      <AnimatePresence>
        {letterOpen && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLetterOpen(false)}
          >
            <motion.div
              className="letter-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
              initial={{ opacity: 0, y: 30, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ type: "spring", damping: 22, stiffness: 220 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setLetterOpen(false)} aria-label="Close letter"><X size={19} /></button>
               <div className="modal-bear-stickers" aria-label="Three little teddy bear stickers">
                <span className="bear-sticker bear-one">🧸<small>Hug...</small></span>
                <span className="bear-sticker bear-two">🐻‍❄️<small>Sorry…</small></span>
                <span className="bear-sticker bear-three">🧸<small>I Love u....</small></span>
              </div>
              <span className="eyebrow">a message from me to you</span>
              <h2 id="modal-title">Dear {GIRLFRIEND_NAME},</h2>
              <p clas>{APOLOGY_NOTE}</p>
              <p className="modal-extra">You matter to me. Your feelings matter to me. And I am sorry. 💗</p>
              <div className="modal-signature">With all my love,<br /><strong>{YOUR_NAME}</strong></div>
              <button className="primary-button modal-done" onClick={() => setLetterOpen(false)}>sending you a hug 💗</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
