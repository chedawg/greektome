import { Link } from "react-router-dom";
import { greekLetters } from "@/data/greekLetters";
import { LetterCard } from "@/components/LetterCard";

export default function AlphabetPage() {
  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-2 inline-block">
              ← Home
            </Link>
            <h1 className="text-3xl font-bold text-foreground">Greek Alphabet</h1>
            <p className="text-muted-foreground mt-1">24 letters · tap a card to explore</p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {greekLetters.map((letter, i) => (
            <LetterCard key={letter.slug} letter={letter} index={i} />
          ))}
        </div>
      </div>
    </main>
  );
}
