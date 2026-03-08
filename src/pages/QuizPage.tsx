import { useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { allMathSymbols, type MathSymbol } from "@/data/mathSymbols";
import { greekLetters } from "@/data/greekLetters";
import { ArrowLeft, Check, X, RotateCcw, Trophy, Zap, Shuffle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

// ═══════════════════════════════════════════════════════════════
// QUIZ MODES
// ═══════════════════════════════════════════════════════════════

type QuizMode =
  | "equation"     // Symbol → Meaning in equation context
  | "identify"     // Show glyph → pick name
  | "latex"        // Show LaTeX → pick glyph
  | "name"         // Show name → pick glyph
  | "greek"        // Show Greek letter → pick name
  | "unicode";     // Show Unicode codepoint → pick glyph

interface QuizModeInfo {
  id: QuizMode;
  label: string;
  icon: string;
  description: string;
}

const quizModes: QuizModeInfo[] = [
  { id: "equation", label: "Equation Context", icon: "∑", description: "Identify what a symbol means within a famous equation" },
  { id: "identify", label: "Symbol → Name", icon: "∂", description: "See a symbol, pick its correct name" },
  { id: "latex", label: "LaTeX → Symbol", icon: "\\", description: "See LaTeX code, pick the matching symbol" },
  { id: "name", label: "Name → Symbol", icon: "Aa", description: "See a name, pick the correct glyph" },
  { id: "greek", label: "Greek Letters", icon: "α", description: "Identify Greek letters by name or glyph" },
  { id: "unicode", label: "Unicode → Symbol", icon: "U+", description: "See a Unicode codepoint, pick the symbol" },
];

// ═══════════════════════════════════════════════════════════════
// QUESTION TYPES
// ═══════════════════════════════════════════════════════════════

interface QuizQuestion {
  prompt: string;          // The question text
  display: string;         // Big display element (equation, glyph, code)
  displaySub?: string;     // Subtitle for display
  options: string[];       // 4 options
  correctIndex: number;
  explanation: string;     // Shown after answering
  sourceSlug?: string;     // Link to symbol page
}

// Shuffled unique items from array
function pickRandom<T>(arr: T[], count: number, exclude?: T): T[] {
  const filtered = exclude !== undefined ? arr.filter(x => x !== exclude) : [...arr];
  const shuffled = filtered.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function shuffleWithAnswer<T>(wrongs: T[], correct: T): { options: T[]; correctIndex: number } {
  const options = [...wrongs.slice(0, 3), correct].sort(() => Math.random() - 0.5);
  return { options, correctIndex: options.indexOf(correct) };
}

// ─── Equation mode ───
const equationSymbols = allMathSymbols.filter(
  (s) => s.equations.length > 0 && s.equations.some((eq) => eq.symbols.length >= 2)
);

function genEquationQ(usedKeys: Set<string>): QuizQuestion | null {
  const shuffled = [...equationSymbols].sort(() => Math.random() - 0.5);
  for (const sym of shuffled) {
    for (const eq of sym.equations) {
      if (eq.symbols.length < 2) continue;
      const target = eq.symbols[Math.floor(Math.random() * eq.symbols.length)];
      const key = `eq-${eq.equation}-${target.symbol}`;
      if (usedKeys.has(key)) continue;

      const allMeanings = allMathSymbols
        .flatMap((s) => s.equations.flatMap((e) => e.symbols.map((sym) => sym.meaning)))
        .filter((m) => m !== target.meaning && m.length > 3);
      const wrongs = pickRandom(allMeanings, 3);
      if (wrongs.length < 3) continue;

      const { options, correctIndex } = shuffleWithAnswer(wrongs, target.meaning);
      usedKeys.add(key);

      return {
        prompt: `What does ${target.symbol} represent in this equation?`,
        display: eq.equation,
        displaySub: eq.name,
        options,
        correctIndex,
        explanation: eq.description,
        sourceSlug: sym.slug,
      };
    }
  }
  return null;
}

// ─── Identify mode (glyph → name) ───
function genIdentifyQ(usedKeys: Set<string>): QuizQuestion | null {
  const candidates = allMathSymbols.filter(s => !usedKeys.has(`id-${s.slug}`));
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  usedKeys.add(`id-${sym.slug}`);

  const allNames = allMathSymbols.map(s => s.name);
  const wrongs = pickRandom(allNames, 3, sym.name);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.name);

  return {
    prompt: "What is this symbol called?",
    display: sym.char,
    options,
    correctIndex,
    explanation: sym.description.slice(0, 120) + "…",
    sourceSlug: sym.slug,
  };
}

// ─── LaTeX mode ───
const latexSymbols = allMathSymbols.filter(s => s.latexCode);

function genLatexQ(usedKeys: Set<string>): QuizQuestion | null {
  const candidates = latexSymbols.filter(s => !usedKeys.has(`ltx-${s.slug}`));
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  usedKeys.add(`ltx-${sym.slug}`);

  const allChars = latexSymbols.map(s => s.char);
  const wrongs = pickRandom(allChars, 3, sym.char);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.char);

  return {
    prompt: "Which symbol does this LaTeX code produce?",
    display: sym.latexCode!,
    options,
    correctIndex,
    explanation: `${sym.latexCode} renders as ${sym.char} (${sym.name})`,
    sourceSlug: sym.slug,
  };
}

// ─── Name → Symbol mode ───
function genNameQ(usedKeys: Set<string>): QuizQuestion | null {
  const candidates = allMathSymbols.filter(s => !usedKeys.has(`nm-${s.slug}`));
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  usedKeys.add(`nm-${sym.slug}`);

  const allChars = allMathSymbols.map(s => s.char);
  const wrongs = pickRandom(allChars, 3, sym.char);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.char);

  return {
    prompt: "Which symbol matches this name?",
    display: sym.name,
    options,
    correctIndex,
    explanation: `${sym.name} is represented by ${sym.char}`,
    sourceSlug: sym.slug,
  };
}

// ─── Greek mode ───
function genGreekQ(usedKeys: Set<string>): QuizQuestion | null {
  const candidates = greekLetters.filter(l => !usedKeys.has(`gr-${l.slug}`));
  if (candidates.length === 0) return null;
  const letter = candidates[Math.floor(Math.random() * candidates.length)];
  usedKeys.add(`gr-${letter.slug}`);

  // Randomly pick direction: glyph→name or name→glyph
  if (Math.random() > 0.5) {
    // Show glyph, pick name
    const allNames = greekLetters.map(l => l.nameEn);
    const wrongs = pickRandom(allNames, 3, letter.nameEn);
    const { options, correctIndex } = shuffleWithAnswer(wrongs, letter.nameEn);
    return {
      prompt: "What is this Greek letter called?",
      display: `${letter.upperChar}  ${letter.lowerChar}`,
      options,
      correctIndex,
      explanation: letter.description.slice(0, 120) + "…",
    };
  } else {
    // Show name, pick glyph
    const allGlyphs = greekLetters.map(l => `${l.upperChar} ${l.lowerChar}`);
    const correct = `${letter.upperChar} ${letter.lowerChar}`;
    const wrongs = pickRandom(allGlyphs, 3, correct);
    const { options, correctIndex } = shuffleWithAnswer(wrongs, correct);
    return {
      prompt: `Which is the Greek letter "${letter.nameEn}"?`,
      display: letter.nameEn,
      options,
      correctIndex,
      explanation: `${letter.nameEn}: uppercase ${letter.upperChar}, lowercase ${letter.lowerChar}`,
    };
  }
}

// ─── Unicode mode ───
function genUnicodeQ(usedKeys: Set<string>): QuizQuestion | null {
  const candidates = allMathSymbols.filter(s => !usedKeys.has(`uc-${s.slug}`) && s.char.length === 1);
  if (candidates.length === 0) return null;
  const sym = candidates[Math.floor(Math.random() * candidates.length)];
  usedKeys.add(`uc-${sym.slug}`);

  const cp = sym.char.codePointAt(0) ?? 0;
  const hex = `U+${cp.toString(16).toUpperCase().padStart(4, "0")}`;

  const singleCharSyms = allMathSymbols.filter(s => s.char.length === 1);
  const allChars = singleCharSyms.map(s => s.char);
  const wrongs = pickRandom(allChars, 3, sym.char);
  const { options, correctIndex } = shuffleWithAnswer(wrongs, sym.char);

  return {
    prompt: "Which symbol has this Unicode codepoint?",
    display: hex,
    displaySub: `Decimal: ${cp}`,
    options,
    correctIndex,
    explanation: `${hex} = ${sym.char} (${sym.name})`,
    sourceSlug: sym.slug,
  };
}

// ─── Generator dispatch ───
const generators: Record<QuizMode, (used: Set<string>) => QuizQuestion | null> = {
  equation: genEquationQ,
  identify: genIdentifyQ,
  latex: genLatexQ,
  name: genNameQ,
  greek: genGreekQ,
  unicode: genUnicodeQ,
};

function generateRound(mode: QuizMode, count: number): QuizQuestion[] {
  const used = new Set<string>();
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count * 2 && questions.length < count; i++) {
    const q = generators[mode](used);
    if (q) questions.push(q);
  }
  return questions;
}

// ─── Mixed mode ───
function generateMixedRound(count: number): QuizQuestion[] {
  const used = new Set<string>();
  const questions: QuizQuestion[] = [];
  const modes: QuizMode[] = ["equation", "identify", "latex", "name", "greek", "unicode"];
  for (let i = 0; i < count * 2 && questions.length < count; i++) {
    const mode = modes[i % modes.length];
    const q = generators[mode](used);
    if (q) questions.push(q);
  }
  return questions.sort(() => Math.random() - 0.5);
}

const ROUND_SIZE = 10;

// ═══════════════════════════════════════════════════════════════
// COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function QuizPage() {
  const [mode, setMode] = useState<QuizMode | "mixed" | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);

  const startQuiz = useCallback((selectedMode: QuizMode | "mixed") => {
    const qs = selectedMode === "mixed"
      ? generateMixedRound(ROUND_SIZE)
      : generateRound(selectedMode, ROUND_SIZE);
    setQuestions(qs);
    setMode(selectedMode);
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setFinished(false);
  }, []);

  const q = questions[current];

  const handleSelect = useCallback(
    (idx: number) => {
      if (selected !== null || !q) return;
      setSelected(idx);
      if (idx === q.correctIndex) {
        setScore((s) => s + 1);
        setStreak((s) => {
          const next = s + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    },
    [selected, q]
  );

  const handleNext = useCallback(() => {
    if (current + 1 >= questions.length) {
      setFinished(true);
    } else {
      setCurrent((c) => c + 1);
      setSelected(null);
    }
  }, [current, questions.length]);

  const progress = questions.length > 0
    ? ((current + (selected !== null ? 1 : 0)) / questions.length) * 100
    : 0;

  // ─── Mode Selection Screen ───
  if (mode === null) {
    return (
      <div className="min-h-screen bg-background">
        <div className="border-b border-border bg-card/50">
          <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" /> Home
            </Link>
            <div className="flex items-center gap-2">
              <span className="font-glyph text-lg text-primary">∑</span>
              <span className="text-sm font-semibold text-foreground">Symbol Quiz</span>
            </div>
            <div className="w-16" />
          </div>
        </div>

        <div className="mx-auto max-w-3xl px-4 py-12">
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-3">Choose Your Challenge</h1>
            <p className="text-muted-foreground">Pick a quiz mode to test your symbol knowledge</p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
            {quizModes.map((m, i) => (
              <motion.button
                key={m.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
                onClick={() => startQuiz(m.id)}
                className="group text-left rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/50 card-glow hover:card-glow-hover"
              >
                <div className="flex items-start gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 font-glyph text-xl text-primary shrink-0 group-hover:scale-110 transition-transform">
                    {m.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-foreground mb-1">{m.label}</div>
                    <div className="text-xs text-muted-foreground">{m.description}</div>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Mixed mode CTA */}
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            onClick={() => startQuiz("mixed")}
            className="w-full text-left rounded-xl border-2 border-primary/30 bg-primary/5 p-5 transition-all hover:border-primary/60 hover:bg-primary/10"
          >
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/20 shrink-0">
                <Shuffle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <div className="text-sm font-bold text-foreground mb-1">🎲 Mixed Mode</div>
                <div className="text-xs text-muted-foreground">Random questions from all modes — the ultimate challenge</div>
              </div>
            </div>
          </motion.button>
        </div>
      </div>
    );
  }

  // ─── No questions available ───
  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <span className="font-glyph text-5xl text-muted-foreground/30">∅</span>
          <p className="text-muted-foreground mt-4">Not enough data to generate this quiz mode.</p>
          <button onClick={() => setMode(null)} className="text-primary text-sm mt-2 hover:underline">← Pick another mode</button>
        </div>
      </div>
    );
  }

  // ─── Results screen ───
  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    const grade = pct >= 90 ? "A+" : pct >= 80 ? "A" : pct >= 70 ? "B" : pct >= 60 ? "C" : pct >= 50 ? "D" : "F";
    const emoji = pct >= 90 ? "🏆" : pct >= 70 ? "🎯" : pct >= 50 ? "💪" : "📚";

    return (
      <div className="min-h-screen bg-background">
        <div className="border-b border-border bg-card/50">
          <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
            <button onClick={() => setMode(null)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="h-4 w-4" /> Modes
            </button>
            <span className="text-sm font-semibold text-foreground">Results</span>
            <div className="w-16" />
          </div>
          <Progress value={100} className="h-1 rounded-none" />
        </div>

        <div className="mx-auto max-w-2xl px-4 py-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <div className="text-6xl mb-4">{emoji}</div>
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
              <Trophy className="h-10 w-10 text-primary" />
            </div>
            <h2 className="text-3xl font-bold text-foreground mb-2">Quiz Complete!</h2>

            {/* Score summary */}
            <div className="grid grid-cols-3 gap-4 max-w-md mx-auto my-8">
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-2xl font-bold text-primary">{score}/{questions.length}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Score</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-2xl font-bold text-foreground">{grade}</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Grade</div>
              </div>
              <div className="rounded-xl border border-border bg-card p-4 text-center">
                <div className="text-2xl font-bold text-amber-500">{bestStreak}🔥</div>
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1">Best Streak</div>
              </div>
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <Button onClick={() => startQuiz(mode)} className="rounded-full gap-2">
                <RotateCcw className="h-4 w-4" /> Replay
              </Button>
              <Button variant="outline" onClick={() => setMode(null)} className="rounded-full gap-2">
                <Shuffle className="h-4 w-4" /> Other Modes
              </Button>
              <Button variant="outline" asChild className="rounded-full">
                <Link to="/symbols">Browse Symbols</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // ─── Active quiz ───
  // Determine if options should render as glyphs (large font-glyph) or text
  const isGlyphOptions = mode === "latex" || mode === "name" || mode === "unicode";

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
          <button onClick={() => setMode(null)} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Modes
          </button>
          <div className="flex items-center gap-2">
            <span className="font-glyph text-lg text-primary">
              {quizModes.find(m => m.id === mode)?.icon ?? "∑"}
            </span>
            <span className="text-sm font-semibold text-foreground">
              {mode === "mixed" ? "Mixed Mode" : quizModes.find(m => m.id === mode)?.label}
            </span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {streak > 1 && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="flex items-center gap-1 text-amber-500 font-semibold"
              >
                <Zap className="h-3.5 w-3.5" /> {streak}
              </motion.span>
            )}
            <span className="text-muted-foreground">
              {score}/{current + (selected !== null ? 1 : 0)}
            </span>
          </div>
        </div>
        <Progress value={progress} className="h-1 rounded-none" />
      </div>

      <div className="mx-auto max-w-2xl px-4 py-12">
        <AnimatePresence mode="wait">
          {q && (
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              {/* Question */}
              <div className="text-center mb-10">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-4">
                  Question {current + 1} of {questions.length}
                </p>

                {/* Display area */}
                <div className="rounded-xl border border-border bg-card p-6 mb-6">
                  <div className={`font-glyph text-3xl md:text-4xl text-primary mb-2 tracking-wide ${
                    mode === "latex" || mode === "unicode" ? "font-mono text-2xl md:text-3xl" : ""
                  }`}>
                    {q.display}
                  </div>
                  {q.displaySub && (
                    <p className="text-sm text-muted-foreground">{q.displaySub}</p>
                  )}
                </div>

                <p className="text-base text-foreground">{q.prompt}</p>
              </div>

              {/* Options */}
              <div className={`grid gap-3 ${isGlyphOptions ? "grid-cols-2" : ""}`}>
                {q.options.map((opt, idx) => {
                  const isCorrect = idx === q.correctIndex;
                  const isSelected = selected === idx;
                  const revealed = selected !== null;

                  let borderClass = "border-border hover:border-primary/40";
                  if (revealed && isCorrect) borderClass = "border-green-500 bg-green-500/10";
                  else if (revealed && isSelected && !isCorrect) borderClass = "border-red-500 bg-red-500/10";
                  else if (revealed) borderClass = "border-border opacity-50";

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelect(idx)}
                      disabled={revealed}
                      className={`w-full text-left px-5 py-4 rounded-xl border transition-all ${borderClass} ${
                        !revealed ? "cursor-pointer active:scale-[0.98]" : "cursor-default"
                      } ${isGlyphOptions ? "text-center" : ""}`}
                    >
                      <div className={`flex items-center ${isGlyphOptions ? "justify-center gap-3" : "justify-between"}`}>
                        <span className={`${isGlyphOptions ? "font-glyph text-2xl" : "text-sm"} text-foreground`}>
                          {opt}
                        </span>
                        {revealed && isCorrect && <Check className="h-5 w-5 text-green-500 shrink-0" />}
                        {revealed && isSelected && !isCorrect && <X className="h-5 w-5 text-red-500 shrink-0" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Explanation + Next */}
              <AnimatePresence>
                {selected !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center"
                  >
                    <p className="text-xs text-muted-foreground mb-2">{q.explanation}</p>
                    {q.sourceSlug && (
                      <Link to={`/symbol/${q.sourceSlug}`} className="text-[10px] text-primary hover:underline inline-block mb-4">
                        Learn more →
                      </Link>
                    )}
                    <div>
                      <Button onClick={handleNext} className="rounded-full px-8">
                        {current + 1 >= questions.length ? "See Results" : "Next →"}
                      </Button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
