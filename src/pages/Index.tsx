import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { greekLetters } from "@/data/greekLetters";
import { useState, useEffect, useCallback } from "react";

const funFacts = [
  { icon: "🧮", fact: "The word 'alphabet' comes from the first two Greek letters: alpha (α) + beta (β)." },
  { icon: "🔬", fact: "Every physics equation you've ever seen probably uses at least one Greek letter." },
  { icon: "🏛️", fact: "The Greek alphabet has been in continuous use since about 750 BC — over 2,700 years!" },
  { icon: "🧬", fact: "DNA's double helix was first described using α-helix and β-sheet — both Greek letters." },
  { icon: "🌌", fact: "Stars in constellations are named α, β, γ... with α being the brightest." },
  { icon: "📐", fact: "Pi (π) was first used for the circle ratio by Welsh mathematician William Jones in 1706." },
  { icon: "⚡", fact: "Ohm (Ω) is both a Greek letter AND an SI unit — the only letter to double as a unit symbol." },
  { icon: "🎲", fact: "Sigma (Σ) for summation was introduced by Euler in 1755." },
];

const domainQuotes: { domain: string; quote: string; letters: string[] }[] = [
  { domain: "Physics", quote: "F = ma, E = mc², ω = 2πf — Greek letters are the language of the universe.", letters: ["ω", "π", "λ", "γ", "Ψ"] },
  { domain: "Statistics", quote: "From μ to σ to χ² — you can't do stats without Greek.", letters: ["μ", "σ", "α", "β", "χ"] },
  { domain: "Engineering", quote: "Stress (σ), strain (ε), torque (τ) — engineers think in Greek.", letters: ["σ", "ε", "τ", "ζ", "κ"] },
  { domain: "Math", quote: "Limits use ε-δ, sums use Σ, products use Π — pure math is pure Greek.", letters: ["ε", "δ", "Σ", "Π", "θ"] },
];

const quickPronunciations = [
  { letter: "χ", name: "Chi", wrong: "CHEE", right: "KYE" },
  { letter: "ξ", name: "Xi", wrong: "ZEE", right: "ZYE / KSYE" },
  { letter: "φ", name: "Phi", wrong: "FEE", right: "FYE" },
  { letter: "ψ", name: "Psi", wrong: "PSEE", right: "SIGH" },
  { letter: "η", name: "Eta", wrong: "AY-tuh", right: "EE-tuh" },
  { letter: "θ", name: "Theta", wrong: "THEE-tuh", right: "THAY-tuh" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

function useRotatingIndex(length: number, interval: number) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((prev) => (prev + 1) % length), interval);
    return () => clearInterval(t);
  }, [length, interval]);
  return i;
}

const Index = () => {
  const featured = greekLetters.filter((l) =>
    ["theta", "lambda", "sigma", "delta", "mu", "omega"].includes(l.slug)
  );

  const factIndex = useRotatingIndex(funFacts.length, 5000);
  const [revealedCards, setRevealedCards] = useState<Set<number>>(new Set());

  const toggleReveal = useCallback((i: number) => {
    setRevealedCards((prev) => {
      const next = new Set(prev);
      next.has(i) ? next.delete(i) : next.add(i);
      return next;
    });
  }, []);

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* ═══════ HERO ═══════ */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/8 via-primary/3 to-transparent" />
        {/* Floating background glyphs */}
        <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
          {["Σ", "Δ", "Ω", "π", "λ", "θ", "Ψ", "φ"].map((g, i) => (
            <motion.span
              key={g}
              className="absolute font-glyph text-primary/[0.04]"
              style={{
                fontSize: `${60 + i * 20}px`,
                left: `${10 + i * 11}%`,
                top: `${15 + (i % 3) * 25}%`,
              }}
              animate={{ y: [0, -14, 0], rotate: [0, i % 2 === 0 ? 5 : -5, 0] }}
              transition={{ duration: 6 + i, repeat: Infinity, ease: "easeInOut" }}
            >
              {g}
            </motion.span>
          ))}
        </div>

        <div className="mx-auto max-w-5xl px-4 py-24 md:py-32 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="font-glyph text-7xl md:text-8xl text-primary/30 mb-6 animate-glow-pulse select-none tracking-widest"
          >
            α β γ ∂ ∫ ∑
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 tracking-tight leading-tight"
          >
            Every Symbol in STEM
            <span className="block text-primary mt-1">Decoded & Explained</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            From <span className="font-glyph text-primary">α</span> to <span className="font-glyph text-primary">∞</span> — 
            Greek letters, math operators, and logic symbols with pronunciations, history, and real STEM equations.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/alphabet"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              Greek Alphabet →
            </Link>
            <Link
              to="/symbols"
              className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              Math Symbols →
            </Link>
          </motion.div>

          {/* Live counter */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-14 flex justify-center gap-8 md:gap-12"
          >
            {[
              { num: "24", label: "Greek Letters" },
              { num: "70+", label: "Math Symbols" },
              { num: "2,700+", label: "Years of History" },
              { num: "∞", label: "STEM Uses" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-primary font-glyph">{s.num}</div>
                <div className="text-xs text-muted-foreground uppercase tracking-widest mt-1">{s.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ═══════ ROTATING FUN FACT BANNER ═══════ */}
      <div id="fun-facts" className="border-y border-border bg-secondary/30 scroll-mt-8">
        <div className="mx-auto max-w-4xl px-4 py-6 flex items-center justify-center gap-4 min-h-[72px]">
          <motion.span
            key={factIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="text-2xl"
          >
            {funFacts[factIndex].icon}
          </motion.span>
          <motion.p
            key={`fact-${factIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm md:text-base text-foreground/90 font-medium"
          >
            {funFacts[factIndex].fact}
          </motion.p>
        </div>
      </div>

      {/* ═══════ FEATURED LETTERS ═══════ */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Most Encountered Letters
          </h2>
          <p className="text-muted-foreground">These six show up <em>everywhere</em> in STEM courses.</p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4"
        >
          {featured.map((letter) => (
            <motion.div key={letter.slug} variants={item}>
              <Link
                to={`/letter/${letter.slug}`}
                className="group block rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
              >
                <div className="font-glyph text-4xl text-glyph mb-1 group-hover:scale-110 transition-transform duration-300">
                  {letter.upperChar}
                </div>
                <div className="font-glyph text-xl text-glyph-muted mb-1">
                  {letter.lowerChar}
                </div>
                <div className="text-sm font-medium text-foreground capitalize">{letter.nameEn}</div>
                <div className="text-[10px] text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {letter.phoneticHint}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ═══════ PRONUNCIATION GOTCHAS ═══════ */}
      <section className="bg-secondary/20 border-y border-border">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              🗣️ Pronunciation Traps
            </h2>
            <p className="text-muted-foreground">
              Letters most people say wrong. Tap to reveal the correct pronunciation.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 gap-4"
          >
            {quickPronunciations.map((p, i) => {
              const revealed = revealedCards.has(i);
              return (
                <motion.button
                  key={p.name}
                  variants={item}
                  onClick={() => toggleReveal(i)}
                  className={`rounded-xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                    revealed
                      ? "border-primary/50 bg-primary/5"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-baseline gap-3 mb-3">
                    <span className="font-glyph text-3xl text-glyph">{p.letter}</span>
                    <span className="text-sm font-medium text-foreground">{p.name}</span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-destructive/80 font-medium">✗</span>
                      <span className="text-sm text-muted-foreground line-through">{p.wrong}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-primary font-medium">✓</span>
                      <span
                        className={`text-sm font-semibold transition-all duration-300 ${
                          revealed ? "text-primary" : "text-transparent bg-muted rounded px-2"
                        }`}
                      >
                        {revealed ? p.right : "tap to reveal"}
                      </span>
                    </div>
                  </div>
                </motion.button>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* ═══════ DOMAIN SHOWCASE ═══════ */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Greek Letters by Field
          </h2>
          <p className="text-muted-foreground">
            Every discipline has its favorites. Here are the heavy hitters.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 gap-6"
        >
          {domainQuotes.map((d) => (
            <motion.div
              key={d.domain}
              variants={item}
              className="rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/30"
            >
              <h3 className="text-lg font-bold text-foreground mb-2">{d.domain}</h3>
              <p className="text-sm text-muted-foreground mb-4 italic">"{d.quote}"</p>
              <div className="flex gap-3">
                {d.letters.map((l) => (
                  <span
                    key={l}
                    className="font-glyph text-2xl text-primary/70 hover:text-primary transition-colors"
                  >
                    {l}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ═══════ FULL ALPHABET TEASER ═══════ */}
      <section className="border-t border-border bg-gradient-to-b from-secondary/20 to-transparent">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="font-glyph text-3xl md:text-4xl text-primary/20 mb-6 tracking-[0.3em] select-none leading-relaxed">
              {greekLetters.map((l) => l.lowerChar).join(" ")}
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              All 24 Letters, One Place
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Pronunciations, formulas, domain tags, and real-world usage — everything a STEM student needs.
            </p>
            <Link
              to="/alphabet"
              className="inline-flex items-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              Explore the full alphabet →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-glyph text-xl text-primary">αβγ</span>
            <span className="text-sm font-medium text-foreground">Greek for STEM</span>
          </div>
          <p className="text-xs text-muted-foreground">
            Made for students who are tired of mispronouncing ψ in lecture.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
