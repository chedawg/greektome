import { useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { mathSymbols, type MathSymbol } from "@/data/mathSymbols";
import { ArrowLeft, Check, X, RotateCcw, Trophy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

// Only use symbols that have equations with symbol breakdowns
const quizzableSymbols = mathSymbols.filter(
  (s) => s.equations.length > 0 && s.equations.some((eq) => eq.symbols.length >= 2)
);

interface QuizQuestion {
  equation: { equation: string; name: string; description: string };
  targetSymbol: { symbol: string; meaning: string };
  options: string[];
  correctIndex: number;
  sourceSymbol: MathSymbol;
}

function generateQuestion(usedKeys: Set<string>): QuizQuestion | null {
  const shuffled = [...quizzableSymbols].sort(() => Math.random() - 0.5);

  for (const sym of shuffled) {
    for (const eq of sym.equations) {
      if (eq.symbols.length < 2) continue;
      const target = eq.symbols[Math.floor(Math.random() * eq.symbols.length)];
      const key = `${eq.equation}-${target.symbol}`;
      if (usedKeys.has(key)) continue;

      // Build wrong answers from other symbols in the dataset
      const wrongMeanings = mathSymbols
        .flatMap((s) => s.equations.flatMap((e) => e.symbols.map((sym) => sym.meaning)))
        .filter((m) => m !== target.meaning && m.length > 3)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);

      if (wrongMeanings.length < 3) continue;

      const options = [...wrongMeanings, target.meaning].sort(() => Math.random() - 0.5);
      usedKeys.add(key);

      return {
        equation: eq,
        targetSymbol: target,
        options,
        correctIndex: options.indexOf(target.meaning),
        sourceSymbol: sym,
      };
    }
  }
  return null;
}

function generateRound(count: number): QuizQuestion[] {
  const used = new Set<string>();
  const questions: QuizQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const q = generateQuestion(used);
    if (q) questions.push(q);
  }
  return questions;
}

const ROUND_SIZE = 10;

export default function QuizPage() {
  const [questions, setQuestions] = useState(() => generateRound(ROUND_SIZE));
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [finished, setFinished] = useState(false);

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

  const restart = useCallback(() => {
    setQuestions(generateRound(ROUND_SIZE));
    setCurrent(0);
    setSelected(null);
    setScore(0);
    setStreak(0);
    setBestStreak(0);
    setFinished(false);
  }, []);

  const progress = ((current + (selected !== null ? 1 : 0)) / questions.length) * 100;

  if (questions.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center">
          <span className="font-glyph text-5xl text-muted-foreground/30">∅</span>
          <p className="text-muted-foreground mt-4">Not enough symbol data to generate a quiz yet.</p>
          <Link to="/" className="text-primary text-sm mt-2 inline-block hover:underline">← Back home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-3xl px-4 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back
          </Link>
          <div className="flex items-center gap-2">
            <span className="font-glyph text-lg text-primary">∑</span>
            <span className="text-sm font-semibold text-foreground">Symbol Quiz</span>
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
          {finished ? (
            <motion.div
              key="results"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                <Trophy className="h-10 w-10 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-foreground mb-2">Quiz Complete!</h2>
              <p className="text-lg text-muted-foreground mb-8">
                You scored <span className="text-primary font-bold">{score}</span> out of{" "}
                <span className="font-bold">{questions.length}</span>
                {bestStreak > 1 && (
                  <span className="block text-sm mt-1">
                    Best streak: <span className="text-amber-500 font-semibold">{bestStreak}</span> 🔥
                  </span>
                )}
              </p>
              <div className="flex gap-4 justify-center">
                <Button onClick={restart} className="rounded-full gap-2">
                  <RotateCcw className="h-4 w-4" /> Play Again
                </Button>
                <Button variant="outline" asChild className="rounded-full">
                  <Link to="/symbols">Browse Symbols</Link>
                </Button>
              </div>
            </motion.div>
          ) : q ? (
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
                <div className="rounded-xl border border-border bg-card p-6 mb-6">
                  <div className="font-glyph text-3xl md:text-4xl text-primary mb-3 tracking-wide">
                    {q.equation.equation}
                  </div>
                  <p className="text-sm text-muted-foreground">{q.equation.name}</p>
                </div>
                <p className="text-base text-foreground">
                  What does{" "}
                  <span className="font-glyph text-2xl text-primary mx-1 align-middle">
                    {q.targetSymbol.symbol}
                  </span>{" "}
                  represent in this equation?
                </p>
              </div>

              {/* Options */}
              <div className="grid gap-3">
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
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-foreground">{opt}</span>
                        {revealed && isCorrect && <Check className="h-5 w-5 text-green-500" />}
                        {revealed && isSelected && !isCorrect && <X className="h-5 w-5 text-red-500" />}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Next / Explanation */}
              <AnimatePresence>
                {selected !== null && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-6 text-center"
                  >
                    <p className="text-xs text-muted-foreground mb-4">
                      {q.equation.description}
                    </p>
                    <Button onClick={handleNext} className="rounded-full px-8">
                      {current + 1 >= questions.length ? "See Results" : "Next →"}
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
