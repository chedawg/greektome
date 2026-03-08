import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { greekLetters } from "@/data/greekLetters";
import { mathSymbols, symbolCategories } from "@/data/mathSymbols";
import { useState, useEffect, useCallback } from "react";
import UnifiedSearch from "@/components/UnifiedSearch";
import MatrixRain from "@/components/MatrixRain";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useI18n } from "@/i18n/I18nContext";

// ═══════ DATA ═══════

const historicalQuotes = [
  {
    text: "By relieving the brain of all unnecessary work, a good notation sets it free to concentrate on more advanced problems.",
    author: "Alfred North Whitehead",
    source: "An Introduction to Mathematics (1911)",
  },
  {
    text: "The miracle of the appropriateness of the language of mathematics for the formulation of the laws of physics is a wonderful gift which we neither understand nor deserve.",
    author: "Eugene Wigner",
    source: "The Unreasonable Effectiveness of Mathematics (1960)",
  },
  {
    text: "Mathematical notation no more IS mathematics than musical notation IS music.",
    author: "Hal Abelson",
    source: "Structure and Interpretation of Computer Programs (1985)",
  },
  {
    text: "Symbolism is useful because it makes things difficult. What we wish to know is, what can be deduced from what.",
    author: "Bertrand Russell",
    source: "Introduction to Mathematical Philosophy (1919)",
  },
  {
    text: "In mathematics the art of proposing a question must be held of higher value than solving it.",
    author: "Georg Cantor",
    source: "Doctoral thesis (1867)",
  },
  {
    text: "The only way to learn mathematics is to do mathematics.",
    author: "Paul Halmos",
    source: "A Hilbert Space Problem Book (1982)",
  },
  {
    text: "Mathematics is the language in which God has written the universe.",
    author: "Galileo Galilei",
    source: "Il Saggiatore (1623)",
  },
  {
    text: "Algebra is the offer made by the devil to the mathematician. The devil says: I will give you this powerful machine, and it will answer any question you like. All you need to do is give me your soul.",
    author: "Michael Atiyah",
    source: "Fields Medal Lecture (2004)",
  },
];

const heroGlyphs = ["∫", "∂", "∇", "Σ", "∞", "√", "π", "∀", "⊕", "≡"];

const funFacts = [
  { icon: "🧮", fact: "The word 'algorithm' comes from the name of Persian mathematician al-Khwārizmī (~820 AD)." },
  { icon: "∞", fact: "Georg Cantor proved there are different sizes of infinity — ℵ₀ is the smallest infinite cardinal." },
  { icon: "∂", fact: "Partial derivatives were first notated with ∂ by Legendre in 1786, then popularized by Jacobi." },
  { icon: "π", fact: "Pi (π) was first used for the circle ratio by Welsh mathematician William Jones in 1706." },
  { icon: "∫", fact: "Leibniz invented the integral sign ∫ in 1675 — it's an elongated S for 'summa'." },
  { icon: "√", fact: "The radical sign √ was introduced by Christoph Rudolff in 1525 in his algebra textbook." },
  { icon: "≈", fact: "The ≈ symbol was introduced by Alfred Greenhill in 1892 to denote approximate equality." },
  { icon: "∅", fact: "The empty set symbol ∅ was introduced by André Weil and the Bourbaki group in 1939." },
  { icon: "∇", fact: "The nabla operator ∇ was named by Peter Guthrie Tait after an ancient Assyrian harp." },
  { icon: "⊕", fact: "Direct sum ⊕ is used across algebra, quantum computing, and digital logic (XOR)." },
];

const iconicEquations = [
  { eq: "E = mc²", name: "Mass-Energy Equivalence", author: "Einstein, 1905", symbols: ["E", "m", "c"] },
  { eq: "∇ · E = ρ/ε₀", name: "Gauss's Law", author: "Maxwell, 1865", symbols: ["∇", "E", "ρ", "ε"] },
  { eq: "eiπ + 1 = 0", name: "Euler's Identity", author: "Euler, 1748", symbols: ["e", "i", "π"] },
  { eq: "∂u/∂t = α∇²u", name: "Heat Equation", author: "Fourier, 1822", symbols: ["∂", "∇", "α"] },
  { eq: "F = −∇V", name: "Force from Potential", author: "Lagrange, 1788", symbols: ["∇", "F", "V"] },
  { eq: "∮ B · dl = μ₀I", name: "Ampère's Law", author: "Ampère, 1826", symbols: ["∮", "μ", "I"] },
];

const domainShowcase = [
  { domain: "Calculus & Analysis", icon: "∫", description: "Derivatives, integrals, and limits — the language of change.", symbols: ["∂", "∫", "∇", "∞", "∆"], link: "/symbols" },
  { domain: "Logic & Proofs", icon: "∀", description: "Quantifiers, connectives, and the foundations of reasoning.", symbols: ["∀", "∃", "∧", "∨", "∴"], link: "/symbols" },
  { domain: "Set Theory", icon: "∈", description: "Membership, unions, intersections — the bedrock of modern math.", symbols: ["∈", "∪", "∩", "⊂", "∅"], link: "/symbols" },
  { domain: "Latin Alphabet", icon: "x", description: "26 letters with dozens of meanings each — from x for unknowns to c for the speed of light.", symbols: ["x", "e", "F", "π", "i"], link: "/latin" },
  { domain: "Greek Alphabet", icon: "α", description: "24 letters powering every equation in physics, stats, and engineering.", symbols: ["α", "β", "γ", "δ", "Σ"], link: "/alphabet" },
];

const featuredSymbols = mathSymbols.filter(s =>
  ["partial-derivative", "integral", "nabla", "for-all", "infinity", "square-root", "summation", "element-of"].includes(s.slug)
);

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

// ═══════ COMPONENT ═══════

const Index = () => {
  const factIndex = useRotatingIndex(funFacts.length, 5000);
  const eqIndex = useRotatingIndex(iconicEquations.length, 4000);
  const quoteIndex = useRotatingIndex(historicalQuotes.length, 10000);
  const { t } = useI18n();

  const featuredGreek = greekLetters.filter((l) =>
    ["theta", "lambda", "sigma", "delta", "pi", "omega"].includes(l.slug)
  );

  return (
    <div className="min-h-screen bg-background overflow-x-hidden">
      {/* ═══════ HERO ═══════ */}
      <div className="relative overflow-hidden">
        {/* Language switcher - top right */}
        <div className="absolute top-4 right-4 z-20">
          <LanguageSwitcher />
        </div>
        {/* Matrix rain background */}
        <MatrixRain />
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/60 to-background pointer-events-none z-[1]" />

        <div className="mx-auto max-w-5xl px-4 py-24 md:py-32 text-center relative z-10">
          {/* Rotating historical quote */}
          <div className="mb-8 max-w-2xl mx-auto min-h-[80px] flex items-center justify-center">
            <motion.blockquote
              key={quoteIndex}
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-sm md:text-base italic text-muted-foreground leading-relaxed">
                "{historicalQuotes[quoteIndex].text}"
              </p>
              <cite className="text-xs text-primary/70 mt-2 block not-italic">
                — {historicalQuotes[quoteIndex].author},{" "}
                <span className="text-muted-foreground">{historicalQuotes[quoteIndex].source}</span>
              </cite>
            </motion.blockquote>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground mb-5 tracking-tight leading-tight"
          >
            Every Symbol in
            <span className="block text-primary mt-1">Mathematics & Science</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed"
          >
            {mathSymbols.length}+ math symbols, 24 Greek letters, and the iconic equations that shaped human knowledge — 
            with pronunciations, history, and real-world breakdowns.
          </motion.p>

          {/* Unified Search */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.4 }}
            className="mb-8"
          >
            <UnifiedSearch />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/symbols"
              className="inline-flex items-center justify-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              Explore Math Symbols →
            </Link>
            <Link
              to="/quiz"
              className="inline-flex items-center justify-center rounded-full border border-primary/50 bg-primary/5 px-8 py-3.5 text-base font-medium text-foreground transition-all hover:bg-primary/10 hover:border-primary/70"
            >
              🧠 Symbol Quiz →
            </Link>
            <Link
              to="/timeline"
              className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              📜 Timeline →
            </Link>
            <Link
              to="/alphabet"
              className="inline-flex items-center justify-center rounded-full border border-border px-8 py-3.5 text-base font-medium text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              Greek Alphabet →
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="mt-14 flex justify-center gap-8 md:gap-12"
          >
            {[
              { num: `${mathSymbols.length}+`, label: "Math Symbols" },
              { num: "24", label: "Greek Letters" },
              { num: String(symbolCategories.length), label: "Categories" },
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

      {/* ═══════ ROTATING FACT BANNER ═══════ */}
      <div className="border-y border-border bg-secondary/30">
        <div className="mx-auto max-w-4xl px-4 py-6 flex items-center justify-center gap-4 min-h-[72px]">
          <motion.span
            key={factIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl font-glyph"
          >
            {funFacts[factIndex].icon}
          </motion.span>
          <motion.p
            key={`f-${factIndex}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm md:text-base text-foreground/90 font-medium"
          >
            {funFacts[factIndex].fact}
          </motion.p>
        </div>
      </div>

      {/* ═══════ ICONIC EQUATIONS CAROUSEL ═══════ */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Equations That Changed the World
          </h2>
          <p className="text-muted-foreground">
            The most important formulas in human history — and the symbols that make them work.
          </p>
        </div>

        <div className="relative rounded-2xl border border-border bg-card p-8 md:p-12 min-h-[200px] overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span className="font-glyph text-[8rem] text-primary/[0.03]">
              {iconicEquations[eqIndex].symbols[0]}
            </span>
          </div>
          <motion.div
            key={eqIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="relative z-10 text-center"
          >
            <div className="font-glyph text-4xl md:text-5xl text-primary mb-4 tracking-wide">
              {iconicEquations[eqIndex].eq}
            </div>
            <div className="text-lg font-semibold text-foreground mb-1">
              {iconicEquations[eqIndex].name}
            </div>
            <div className="text-sm text-muted-foreground">
              {iconicEquations[eqIndex].author}
            </div>
            <div className="flex justify-center gap-3 mt-4">
              {iconicEquations[eqIndex].symbols.map((s) => (
                <span key={s} className="font-glyph text-xl text-primary/60 bg-primary/5 rounded-lg px-3 py-1">
                  {s}
                </span>
              ))}
            </div>
          </motion.div>
          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {iconicEquations.map((_, i) => (
              <div
                key={i}
                className={`w-2 h-2 rounded-full transition-all ${i === eqIndex ? "bg-primary w-6" : "bg-muted-foreground/30"}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════ DOMAIN CARDS ═══════ */}
      <section className="bg-secondary/20 border-y border-border">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              Browse by Domain
            </h2>
            <p className="text-muted-foreground">
              Every branch of mathematics has its own symbolic language. Dive in.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 gap-6"
          >
            {domainShowcase.map((d) => (
              <motion.div key={d.domain} variants={item}>
                <Link
                  to={d.link}
                  className="group block rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <span className="font-glyph text-3xl text-primary">{d.icon}</span>
                    <h3 className="text-lg font-bold text-foreground">{d.domain}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{d.description}</p>
                  <div className="flex gap-3">
                    {d.symbols.map((s) => (
                      <span key={s} className="font-glyph text-2xl text-primary/50 group-hover:text-primary/80 transition-colors">
                        {s}
                      </span>
                    ))}
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════ FEATURED SYMBOLS ═══════ */}
      <section className="mx-auto max-w-5xl px-4 py-20">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
            Essential Symbols
          </h2>
          <p className="text-muted-foreground">
            The most encountered operators and notations across STEM.
          </p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        >
          {featuredSymbols.map((sym) => (
            <motion.div key={sym.slug} variants={item}>
              <Link
                to={`/symbol/${sym.slug}`}
                className="group block rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
              >
                <div className="font-glyph text-4xl text-glyph mb-2 group-hover:scale-110 transition-transform duration-300">
                  {sym.char}
                </div>
                <div className="text-sm font-medium text-foreground">{sym.name}</div>
                <div className="text-[10px] text-muted-foreground mt-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {sym.latexCode?.split(" ")[0]}
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ═══════ GREEK LETTERS TEASER ═══════ */}
      <section className="border-t border-border bg-secondary/20">
        <div className="mx-auto max-w-5xl px-4 py-20">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-2">
              The Greek Alphabet
            </h2>
            <p className="text-muted-foreground">
              24 letters that power every equation in physics, statistics, and engineering.
            </p>
          </div>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid grid-cols-3 sm:grid-cols-6 gap-4 mb-10"
          >
            {featuredGreek.map((letter) => (
              <motion.div key={letter.slug} variants={item}>
                <Link
                  to={`/letter/${letter.slug}`}
                  className="group block rounded-xl border border-border bg-card p-4 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
                >
                  <div className="font-glyph text-3xl text-glyph mb-1 group-hover:scale-110 transition-transform duration-300">
                    {letter.upperChar}
                  </div>
                  <div className="font-glyph text-lg text-glyph-muted">{letter.lowerChar}</div>
                  <div className="text-xs font-medium text-foreground capitalize mt-1">{letter.nameEn}</div>
                </Link>
              </motion.div>
            ))}
          </motion.div>

          <div className="text-center">
            <Link
              to="/alphabet"
              className="inline-flex items-center rounded-full border border-border px-6 py-2.5 text-sm font-medium text-foreground transition-all hover:bg-secondary hover:border-primary/30"
            >
              View all 24 letters →
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════ FULL CATALOGUE CTA ═══════ */}
      <section className="border-t border-border bg-gradient-to-b from-secondary/20 to-transparent">
        <div className="mx-auto max-w-5xl px-4 py-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="font-glyph text-2xl md:text-3xl text-primary/20 mb-6 tracking-[0.2em] select-none leading-relaxed">
              ∂ ∫ ∇ ∑ ∏ ∀ ∃ ∈ ∪ ∩ ⊂ ⊕ ≡ ≈ ∞ √
            </div>
            <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
              {mathSymbols.length}+ Symbols. One Reference.
            </h2>
            <p className="text-muted-foreground mb-8 max-w-lg mx-auto">
              Search, filter, and explore every mathematical operator, relation, and notation — with LaTeX codes, history, and equation breakdowns.
            </p>
            <Link
              to="/symbols"
              className="inline-flex items-center rounded-full bg-primary px-8 py-3.5 text-base font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/25 active:scale-95"
            >
              Browse the full catalogue →
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══════ FOOTER ═══════ */}
      <footer className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-5xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-glyph text-xl text-primary">∂∫∇</span>
            <span className="text-sm font-medium text-foreground">STEM Symbols</span>
          </div>
          <p className="text-xs text-muted-foreground">
            The complete reference for every symbol in mathematics and science.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
