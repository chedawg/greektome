import { Link } from "react-router-dom";
import { type MathSymbol, getCategoryColor } from "@/data/mathSymbols";

interface SymbolCardProps {
  symbol: MathSymbol;
  index: number;
}

export function SymbolCard({ symbol, index }: SymbolCardProps) {
  return (
    <Link
      to={`/symbol/${symbol.slug}`}
      className="group relative rounded-lg border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover"
      style={{ animationDelay: `${index * 20}ms` }}
    >
      <div className="font-glyph text-4xl text-glyph mb-2 transition-transform duration-300 group-hover:scale-110">
        {symbol.char}
      </div>
      <div className="text-sm font-medium text-foreground mb-2 line-clamp-1">
        {symbol.name}
      </div>
      <span
        className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-medium text-foreground/90 ${getCategoryColor(symbol.category)} bg-opacity-20`}
      >
        {symbol.category}
      </span>
    </Link>
  );
}
