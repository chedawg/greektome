import { useParams, Link } from "react-router-dom";
import { greekLetters } from "@/data/greekLetters";
import { DomainTag, FormulaBlock, AudioButton } from "@/components/LetterDetail";

export default function LetterPage() {
  const { slug } = useParams<{ slug: string }>();
  const letter = greekLetters.find((l) => l.slug === slug);

  if (!letter) {
    return (
      <main className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground mb-4">Letter not found</p>
          <Link to="/alphabet" className="text-primary hover:underline">Back to alphabet</Link>
        </div>
      </main>
    );
  }

  // Find prev/next for navigation
  const idx = greekLetters.findIndex((l) => l.slug === slug);
  const prev = idx > 0 ? greekLetters[idx - 1] : null;
  const next = idx < greekLetters.length - 1 ? greekLetters[idx + 1] : null;

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-2xl px-4 py-10">
        {/* Navigation */}
        <div className="flex items-center justify-between mb-8">
          <Link to="/alphabet" className="text-sm text-muted-foreground hover:text-primary transition-colors">
            ← All letters
          </Link>
          <div className="flex gap-3 text-sm">
            {prev && (
              <Link to={`/letter/${prev.slug}`} className="text-muted-foreground hover:text-primary transition-colors">
                ← {prev.nameEn}
              </Link>
            )}
            {next && (
              <Link to={`/letter/${next.slug}`} className="text-muted-foreground hover:text-primary transition-colors">
                {next.nameEn} →
              </Link>
            )}
          </div>
        </div>

        {/* Hero card */}
        <div className="rounded-xl border border-border bg-card p-8 card-glow mb-8 animate-fade-in-up">
          <div className="text-center mb-6">
            <div className="font-glyph text-7xl text-glyph mb-2">{letter.upperChar}</div>
            <div className="font-glyph text-5xl text-glyph-muted mb-1">{letter.lowerChar}</div>
            {letter.variants && (
              <div className="text-sm text-muted-foreground mt-1">
                Variants: {letter.variants}
              </div>
            )}
          </div>

          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-foreground capitalize">{letter.nameEn}</h1>
            <div className="flex items-center justify-center gap-3 mt-2 text-sm">
              <span className="text-muted-foreground">/{letter.ipa}/</span>
              <span className="rounded-md bg-secondary px-2 py-0.5 text-secondary-foreground text-xs font-medium">
                {letter.phoneticHint}
              </span>
            </div>
          </div>

          <div className="flex justify-center mb-6">
            <AudioButton letter={letter} />
          </div>

          {/* Domain tags */}
          <div className="flex flex-wrap gap-2 justify-center">
            {letter.domainTags.map((tag) => (
              <DomainTag key={tag} tag={tag} />
            ))}
          </div>
        </div>

        {/* Typical uses */}
        <section className="rounded-xl border border-border bg-card p-6 card-glow mb-6 animate-fade-in-up" style={{ animationDelay: "100ms" }}>
          <h2 className="text-lg font-semibold text-foreground mb-4">Typical Uses</h2>
          <ul className="space-y-2">
            {letter.typicalUses.map((use) => (
              <li key={use} className="flex items-start gap-2 text-sm text-secondary-foreground">
                <span className="text-primary mt-0.5">›</span>
                {use}
              </li>
            ))}
          </ul>
        </section>

        {/* Formula examples */}
        <section className="rounded-xl border border-border bg-card p-6 card-glow animate-fade-in-up" style={{ animationDelay: "200ms" }}>
          <h2 className="text-lg font-semibold text-foreground mb-4">Example Formulas</h2>
          <div className="grid gap-3">
            {letter.formulaExamples.map((formula) => (
              <FormulaBlock key={formula} formula={formula} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
