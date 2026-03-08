import { Link } from "react-router-dom";
import { type MathSymbol, getCategoryColor } from "@/data/mathSymbols";
import { CopyButton } from "@/components/CopyButton";

interface SymbolCardProps {
  symbol: MathSymbol;
  index: number;
}

export function SymbolCard({ symbol, index }: SymbolCardProps) {
  return (
    <div className="group relative flex flex-col items-center justify-center rounded-xl border border-border bg-card p-5 text-center transition-all duration-300 hover:border-primary/50 card-glow hover:card-glow-hover min-h-[160px]">
      {/* Copy button - top right */}
      <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
        <CopyButton value={symbol.char} size="sm" />
      </div>

      {/* Background echo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden rounded-xl" aria-hidden>
        <span className="font-glyph text-[6rem] text-primary/[0.04] transition-transform duration-500 group-hover:scale-110">
          {symbol.char}
        </span>
      </div>

      <Link to={`/symbol/${symbol.slug}`} className="relative z-10 flex flex-col items-center gap-2">
        <div className="font-glyph text-4xl text-glyph symbol-hero transition-transform duration-300 group-hover:scale-110 leading-none">
          {symbol.char}
        </div>
        <div className="text-sm font-medium text-foreground line-clamp-1 mt-1">
          {symbol.name}
        </div>
        <span className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-semibold text-foreground/90 ${getCategoryColor(symbol.category)} bg-opacity-20`}>
          {symbol.category}
        </span>
        {symbol.latexCode && (
          <code className="text-[10px] text-muted-foreground font-mono-glyph opacity-0 group-hover:opacity-100 transition-opacity">
            {symbol.latexCode.split(" ")[0]}
          </code>
        )}
      </Link>
    </div>
  );
}
