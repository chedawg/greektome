import { useState, useEffect, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import KaTeX from "@/components/KaTeX";

export interface IconicEquation {
  latex: string;
  name: string;
  author: string;
  year: string;
  field: string;
  symbols: { char: string; meaning: string }[];
  significance: string;
}

const FLAP_CHARS = "αβγδεζηθικλμνξπρστυφχψω∂∫∇∑∏∀∃∈∪∩⊕≡≈∞√→↦=∘⊗±×÷";

/** A single split-flap character cell for text display */
function FlapCell({ target, delay }: { target: string; delay: number }) {
  const [display, setDisplay] = useState(target);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (target === " ") {
      setDisplay(" ");
      return;
    }
    setFlipping(true);
    let steps = 0;
    const maxSteps = 5 + Math.floor(Math.random() * 3);
    const delayTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        if (steps < maxSteps) {
          setDisplay(FLAP_CHARS[Math.floor(Math.random() * FLAP_CHARS.length)]);
          steps++;
        } else {
          setDisplay(target);
          setFlipping(false);
          clearInterval(interval);
        }
      }, 45);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(delayTimeout);
  }, [target, delay]);

  return (
    <div className="relative inline-flex items-center justify-center" style={{ perspective: "200px" }}>
      <div className="relative w-6 h-8 md:w-8 md:h-10 rounded-md overflow-hidden bg-card border border-border/60 shadow-sm">
        <div className="absolute inset-x-0 top-1/2 h-px bg-border/40 z-10" />
        <motion.div
          className="absolute inset-0 flex items-center justify-center font-glyph text-sm md:text-lg"
          animate={{
            rotateX: flipping ? [0, -6, 0] : 0,
            color: flipping ? "hsl(var(--muted-foreground))" : "hsl(var(--primary))",
          }}
          transition={{ duration: 0.04 }}
        >
          {display}
        </motion.div>
      </div>
    </div>
  );
}

/** Split-flap text row */
function FlapText({ text, className = "" }: { text: string; className?: string }) {
  const chars = text.split("");
  return (
    <div className={`flex items-center gap-0.5 md:gap-1 justify-center flex-wrap ${className}`}>
      {chars.map((char, i) => (
        char === " "
          ? <div key={i} className="w-2 md:w-3" />
          : <FlapCell key={`${text}-${i}`} target={char} delay={i * 30} />
      ))}
    </div>
  );
}

interface EquationTickerCarouselProps {
  equations: IconicEquation[];
  interval?: number;
}

export default function EquationTickerCarousel({ equations, interval = 6000 }: EquationTickerCarouselProps) {
  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const t = setInterval(() => setIndex((p) => (p + 1) % equations.length), interval);
    return () => clearInterval(t);
  }, [equations.length, interval, isPaused]);

  const eq = equations[index];

  const goTo = useCallback((i: number) => {
    setIndex(i);
    setIsPaused(true);
    setTimeout(() => setIsPaused(false), 8000);
  }, []);

  const prev = useCallback(() => goTo((index - 1 + equations.length) % equations.length), [index, equations.length, goTo]);
  const next = useCallback(() => goTo((index + 1) % equations.length), [index, equations.length, goTo]);

  return (
    <div
      className="relative rounded-2xl border border-border bg-card overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Background glyph */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <motion.span
          key={index}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.03, scale: 1 }}
          className="font-glyph text-[12rem] md:text-[16rem] text-primary"
        >
          {eq.symbols[0]?.char}
        </motion.span>
      </div>

      {/* Navigation arrows */}
      <button
        onClick={prev}
        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-secondary/60 border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
        aria-label="Previous equation"
      >
        ‹
      </button>
      <button
        onClick={next}
        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-secondary/60 border border-border flex items-center justify-center text-foreground hover:bg-secondary transition-colors"
        aria-label="Next equation"
      >
        ›
      </button>

      <div className="relative z-10 px-6 md:px-16 py-10 md:py-14">
        {/* Field badge */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`field-${index}`}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.3 }}
            className="flex justify-center mb-6"
          >
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary/70 bg-primary/5 border border-primary/20 rounded-full px-4 py-1">
              {eq.field}
            </span>
          </motion.div>
        </AnimatePresence>

        {/* KaTeX rendered equation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`eq-${index}`}
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -12 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="mb-6"
          >
            <KaTeX
              math={eq.latex}
              display={true}
              className="text-primary [&_.katex]:text-4xl md:[&_.katex]:text-6xl lg:[&_.katex]:text-7xl [&_.katex-html]:text-primary"
            />
          </motion.div>
        </AnimatePresence>

        {/* Ticker-style name + author */}
        <div className="text-center mb-6 space-y-3">
          <AnimatePresence mode="wait">
            <motion.div
              key={`name-${index}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <FlapText text={eq.name.toUpperCase()} className="mb-2" />
            </motion.div>
          </AnimatePresence>

          <motion.div
            key={`author-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            className="text-sm text-muted-foreground"
          >
            {eq.author}, {eq.year}
          </motion.div>
        </div>

        {/* Symbol breakdown chips */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`sym-${index}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ delay: 0.2, duration: 0.4 }}
            className="flex flex-wrap justify-center gap-2 mb-6"
          >
            {eq.symbols.map((s, i) => (
              <motion.div
                key={s.char}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                className="group relative"
              >
                <div className="font-glyph text-xl text-primary/70 bg-secondary/60 border border-border rounded-xl w-12 h-12 flex items-center justify-center transition-all hover:bg-primary/10 hover:border-primary/40 cursor-default">
                  {s.char}
                </div>
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1.5 rounded-lg bg-card border border-border text-[10px] text-foreground whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg z-30">
                  {s.meaning}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Significance line */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`sig-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xs text-muted-foreground/70 text-center max-w-xl mx-auto italic"
          >
            {eq.significance}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Bottom indicator bar */}
      <div className="relative px-6 pb-6">
        <div className="flex justify-center gap-2">
          {equations.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                i === index
                  ? "bg-primary w-8 shadow-[0_0_8px_hsl(var(--primary)/0.5)]"
                  : "bg-muted-foreground/20 w-2 hover:bg-muted-foreground/40"
              }`}
              aria-label={`Go to equation ${i + 1}`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="absolute right-6 bottom-5 text-[10px] font-mono text-muted-foreground/40">
          {String(index + 1).padStart(2, "0")} / {String(equations.length).padStart(2, "0")}
        </div>
      </div>
    </div>
  );
}
