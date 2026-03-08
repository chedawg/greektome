import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import KaTeX from "@/components/KaTeX";

export interface EquationSymbol {
  char: string;
  meaning: string;
  /** slug for linking — symbol slug (e.g. "partial-derivative") or letter slug (e.g. "alpha"), or greek path prefix */
  link?: string;
}

export interface IconicEquation {
  latex: string;
  name: string;
  author: string;
  year: string;
  field: string;
  symbols: EquationSymbol[];
  significance: string;
}

const FLAP_CHARS = "αβγδεζηθικλμνξπρστυφχψω∂∫∇∑∏∀∃∈∪∩⊕≡≈∞√→↦=∘⊗±×÷";

/** A single split-flap character cell */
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
      <div className="relative w-14 h-16 md:w-16 md:h-[72px] rounded-lg overflow-hidden bg-card border border-border/60 shadow-lg">
        <div className="absolute inset-x-0 top-1/2 h-px bg-border/40 z-10" />
        {/* Rivets */}
        <div className="absolute top-1 left-1 w-1 h-1 rounded-full bg-muted-foreground/15" />
        <div className="absolute top-1 right-1 w-1 h-1 rounded-full bg-muted-foreground/15" />
        <div className="absolute bottom-1 left-1 w-1 h-1 rounded-full bg-muted-foreground/15" />
        <div className="absolute bottom-1 right-1 w-1 h-1 rounded-full bg-muted-foreground/15" />
        <motion.div
          className="absolute inset-0 flex items-center justify-center font-glyph text-2xl md:text-3xl"
          animate={{
            rotateX: flipping ? [0, -8, 0] : 0,
            color: flipping ? "hsl(var(--muted-foreground))" : "hsl(var(--primary))",
          }}
          transition={{ duration: 0.04 }}
        >
          {display}
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-foreground/[0.03] to-transparent pointer-events-none" />
      </div>
    </div>
  );
}

/** A split-flap symbol cell that links to a symbol/letter page */
function FlapSymbolCell({ symbol, index }: { symbol: EquationSymbol; index: number }) {
  const cell = (
    <div className="group flex flex-col items-center gap-1.5">
      <FlapCell target={symbol.char} delay={index * 100} />
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 + index * 0.1 }}
        className="text-[9px] md:text-[10px] text-muted-foreground text-center max-w-[70px] leading-tight group-hover:text-primary transition-colors"
      >
        {symbol.meaning}
      </motion.span>
    </div>
  );

  if (symbol.link) {
    return (
      <Link to={symbol.link} className="hover:scale-105 transition-transform">
        {cell}
      </Link>
    );
  }

  return cell;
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
            className="mb-4"
          >
            <KaTeX
              math={eq.latex}
              display={true}
              className="text-primary [&_.katex]:text-4xl md:[&_.katex]:text-6xl lg:[&_.katex]:text-7xl [&_.katex-html]:text-primary"
            />
          </motion.div>
        </AnimatePresence>

        {/* Equation name + author */}
        <div className="text-center mb-8 space-y-1">
          <AnimatePresence mode="wait">
            <motion.h3
              key={`name-${index}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="text-lg md:text-xl font-bold text-foreground"
            >
              {eq.name}
            </motion.h3>
          </AnimatePresence>
          <motion.p
            key={`author-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            className="text-sm text-muted-foreground"
          >
            {eq.author}, {eq.year}
          </motion.p>
        </div>

        {/* ═══════ SPLIT-FLAP SYMBOL BREAKDOWN ═══════ */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`sym-${index}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ delay: 0.15, duration: 0.4 }}
          >
            {/* Frame */}
            <div className="relative inline-flex items-start gap-2 md:gap-3 p-4 md:p-5 rounded-2xl bg-secondary/30 border border-border backdrop-blur-sm mx-auto w-fit">
              {/* Frame label */}
              <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-background border border-border rounded-full">
                <span className="text-[9px] md:text-[10px] font-mono uppercase tracking-widest text-muted-foreground">
                  Key Symbols
                </span>
              </div>

              {eq.symbols.map((s, i) => (
                <FlapSymbolCell key={`${index}-${s.char}-${i}`} symbol={s} index={i} />
              ))}

              {/* Status LEDs */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
                {eq.symbols.map((_, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_4px_hsl(var(--primary)/0.5)]"
                  />
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Centered wrapper for the symbol board */}
        <div className="flex justify-center mt-2 mb-6" />

        {/* Significance line */}
        <AnimatePresence mode="wait">
          <motion.p
            key={`sig-${index}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 0.4 }}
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
