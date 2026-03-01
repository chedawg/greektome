import { Link } from "react-router-dom";
import { greekLetters } from "@/data/greekLetters";

const Index = () => {
  // Show 6 featured letters
  const featured = greekLetters.filter((l) =>
    ["theta", "lambda", "sigma", "delta", "mu", "omega"].includes(l.slug)
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent" />
        <div className="mx-auto max-w-4xl px-4 py-20 text-center relative z-10">
          <div className="font-glyph text-6xl text-primary/30 mb-4 animate-glow-pulse select-none">
            α β γ δ ε ζ
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Greek Alphabet
            <span className="block text-primary">for STEM</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto mb-8">
            Learn how Greek letters are pronounced and used across physics, math, statistics, chemistry, and engineering.
          </p>
          <div className="flex gap-4 justify-center">
            <Link
              to="/alphabet"
              className="inline-flex items-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:bg-primary/90 hover:shadow-lg hover:shadow-primary/20"
            >
              Browse alphabet
            </Link>
          </div>
        </div>
      </div>

      {/* Featured letters */}
      <div className="mx-auto max-w-4xl px-4 pb-20">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-widest mb-6 text-center">
          Most encountered
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {featured.map((letter) => (
            <Link
              key={letter.slug}
              to={`/letter/${letter.slug}`}
              className="group rounded-lg border border-border bg-card p-4 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
            >
              <div className="font-glyph text-3xl text-glyph mb-1 group-hover:scale-110 transition-transform duration-300">
                {letter.upperChar}
              </div>
              <div className="font-glyph text-xl text-glyph-muted mb-1">
                {letter.lowerChar}
              </div>
              <div className="text-xs text-muted-foreground capitalize">{letter.nameEn}</div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Index;
