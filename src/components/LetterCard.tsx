import { Link } from "react-router-dom";
import { type GreekLetter, getDomainColor } from "@/data/greekLetters";

interface LetterCardProps {
  letter: GreekLetter;
  index: number;
}

export function LetterCard({ letter, index }: LetterCardProps) {
  return (
    <Link
      to={`/letter/${letter.slug}`}
      className="group relative rounded-lg border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
      style={{ animationDelay: `${index * 30}ms` }}
    >
      <div className="font-glyph text-4xl text-glyph mb-1 transition-transform duration-300 group-hover:scale-110">
        {letter.upperChar}
      </div>
      <div className="font-glyph text-2xl text-glyph-muted mb-2">
        {letter.lowerChar}
      </div>
      <div className="text-sm font-medium text-foreground capitalize mb-2">
        {letter.nameEn}
      </div>
      <div className="flex flex-wrap gap-1 justify-center">
        {letter.domainTags.slice(0, 2).map((tag) => (
          <span
            key={tag}
            className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium text-foreground/90 ${getDomainColor(tag)} bg-opacity-20`}
          >
            {tag}
          </span>
        ))}
      </div>
    </Link>
  );
}
