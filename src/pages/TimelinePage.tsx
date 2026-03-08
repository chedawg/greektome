import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { greekLetters } from "@/data/greekLetters";
import { mathSymbols } from "@/data/mathSymbols";
import { latinLetters } from "@/data/latinLetters";

// ═══════ BUILD UNIFIED TIMELINE ═══════

interface TimelineEntry {
  year: string;
  sortYear: number;
  event: string;
  person?: string;
  symbol: string;
  symbolName: string;
  link: string;
  source: "greek" | "math" | "latin";
  color: string;
}

function parseYear(y: string | number): number {
  const s = String(y);
  const match = s.match(/-?\d+/);
  if (!match) return 0;
  let num = parseInt(match[0]);
  if (/BCE|BC/i.test(s)) num = -Math.abs(num);
  return num;
}

function buildTimeline(): TimelineEntry[] {
  const entries: TimelineEntry[] = [];

  // Greek letters
  for (const letter of greekLetters) {
    for (const t of letter.timeline) {
      entries.push({
        year: t.year,
        sortYear: parseYear(t.year),
        event: t.event,
        person: t.person,
        symbol: letter.lowerChar,
        symbolName: letter.nameEn,
        link: `/letter/${letter.slug}`,
        source: "greek",
        color: "hsl(var(--primary))",
      });
    }
  }

  // Math symbols
  for (const sym of mathSymbols) {
    for (const h of sym.history) {
      entries.push({
        year: String(h.year),
        sortYear: parseYear(h.year),
        event: h.context,
        person: h.person,
        symbol: sym.char,
        symbolName: sym.name,
        link: `/symbol/${sym.slug}`,
        source: "math",
        color: "hsl(187 60% 55%)",
      });
    }
  }

  // Latin letters
  for (const lat of latinLetters) {
    for (const h of lat.history) {
      entries.push({
        year: String(h.year),
        sortYear: parseYear(h.year),
        event: h.context,
        person: h.person,
        symbol: lat.lower,
        symbolName: lat.name,
        link: `/latin/${lat.slug}`,
        source: "latin",
        color: "hsl(210 60% 55%)",
      });
    }
  }

  entries.sort((a, b) => a.sortYear - b.sortYear);
  return entries;
}

// ═══════ ERA HELPERS ═══════

interface Era {
  label: string;
  range: [number, number];
}

const ERAS: Era[] = [
  { label: "Ancient (before 500 CE)", range: [-5000, 500] },
  { label: "Medieval (500–1500)", range: [500, 1500] },
  { label: "Early Modern (1500–1800)", range: [1500, 1800] },
  { label: "19th Century", range: [1800, 1900] },
  { label: "20th Century", range: [1900, 2000] },
  { label: "21st Century", range: [2000, 2100] },
];

const SOURCE_FILTERS = [
  { key: "all" as const, label: "All Sources" },
  { key: "greek" as const, label: "Greek Letters" },
  { key: "math" as const, label: "Math Symbols" },
  { key: "latin" as const, label: "Latin Letters" },
];

// ═══════ COMPONENT ═══════

export default function TimelinePage() {
  const allEntries = useMemo(() => buildTimeline(), []);
  const [sourceFilter, setSourceFilter] = useState<"all" | "greek" | "math" | "latin">("all");
  const [selectedEra, setSelectedEra] = useState<string | null>(null);

  const filtered = useMemo(() => {
    let items = allEntries;
    if (sourceFilter !== "all") {
      items = items.filter((e) => e.source === sourceFilter);
    }
    if (selectedEra) {
      const era = ERAS.find((e) => e.label === selectedEra);
      if (era) {
        items = items.filter((e) => e.sortYear >= era.range[0] && e.sortYear < era.range[1]);
      }
    }
    return items;
  }, [allEntries, sourceFilter, selectedEra]);

  // Group by era
  const grouped = useMemo(() => {
    const map = new Map<string, TimelineEntry[]>();
    for (const era of ERAS) {
      const eraEntries = filtered.filter(
        (e) => e.sortYear >= era.range[0] && e.sortYear < era.range[1]
      );
      if (eraEntries.length > 0) {
        map.set(era.label, eraEntries);
      }
    }
    return map;
  }, [filtered]);

  return (
    <main className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50">
        <div className="mx-auto max-w-4xl px-4 py-10">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary transition-colors mb-4 inline-block">
            ← Home
          </Link>
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-foreground mb-3"
          >
            📜 The Symbol Timeline
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-muted-foreground max-w-2xl"
          >
            A chronological journey through every moment a letter, variable, or symbol was first used
            for a specific purpose — from Phoenician pictograms to modern machine learning notation.
          </motion.p>

          {/* Stats */}
          <div className="flex gap-6 mt-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary font-glyph">{allEntries.length}</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Events</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary font-glyph">~3000 yrs</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Span</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary font-glyph">3</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest">Alphabets</div>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-0 z-20 border-b border-border bg-background/90 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 py-3 flex flex-wrap gap-2 items-center">
          <span className="text-xs text-muted-foreground uppercase tracking-widest mr-2">Source:</span>
          {SOURCE_FILTERS.map((sf) => (
            <button
              key={sf.key}
              onClick={() => setSourceFilter(sf.key)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                sourceFilter === sf.key
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {sf.label}
            </button>
          ))}

          <span className="text-xs text-muted-foreground uppercase tracking-widest ml-4 mr-2">Era:</span>
          <button
            onClick={() => setSelectedEra(null)}
            className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
              !selectedEra
                ? "bg-primary text-primary-foreground"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            All
          </button>
          {ERAS.map((era) => (
            <button
              key={era.label}
              onClick={() => setSelectedEra(selectedEra === era.label ? null : era.label)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all ${
                selectedEra === era.label
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              {era.label.split("(")[0].trim()}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline */}
      <div className="mx-auto max-w-4xl px-4 py-10">
        {filtered.length === 0 && (
          <p className="text-center text-muted-foreground py-20">No events match this filter.</p>
        )}

        {Array.from(grouped.entries()).map(([eraLabel, entries]) => (
          <div key={eraLabel} className="mb-12">
            <motion.h2
              initial={{ opacity: 0, x: -12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-lg font-bold text-foreground mb-6 sticky top-14 z-10 bg-background/90 backdrop-blur-md py-2 border-b border-border"
            >
              {eraLabel}
              <span className="text-sm font-normal text-muted-foreground ml-3">
                ({entries.length} events)
              </span>
            </motion.h2>

            {/* Vertical line */}
            <div className="relative pl-10 md:pl-14">
              <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-border" />

              {entries.map((entry, i) => (
                <motion.div
                  key={`${entry.symbol}-${entry.year}-${i}`}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.3, delay: Math.min(i * 0.03, 0.3) }}
                  className="relative mb-6 group"
                >
                  {/* Dot on line */}
                  <div
                    className="absolute -left-[1.65rem] md:-left-[2.15rem] top-1.5 w-3 h-3 rounded-full border-2 border-background transition-colors"
                    style={{ backgroundColor: entry.color }}
                  />

                  <Link
                    to={entry.link}
                    className="block rounded-xl border border-border bg-card p-4 transition-all duration-200 hover:border-primary/50 card-glow hover:card-glow-hover"
                  >
                    <div className="flex items-start gap-4">
                      {/* Symbol */}
                      <div className="shrink-0 w-12 h-12 rounded-lg bg-secondary flex items-center justify-center font-glyph text-2xl text-glyph group-hover:scale-110 transition-transform">
                        {entry.symbol}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <span className="text-xs font-bold text-primary font-mono">{entry.year}</span>
                          <span className="text-xs text-muted-foreground">·</span>
                          <span className="text-sm font-semibold text-foreground">{entry.symbolName}</span>
                          <span
                            className={`text-[10px] rounded-full px-2 py-0.5 font-medium ${
                              entry.source === "greek"
                                ? "bg-primary/10 text-primary"
                                : entry.source === "math"
                                ? "bg-accent/10 text-accent"
                                : "bg-secondary text-secondary-foreground"
                            }`}
                          >
                            {entry.source}
                          </span>
                        </div>

                        <p className="text-sm text-secondary-foreground leading-relaxed">{entry.event}</p>

                        {entry.person && (
                          <p className="text-xs text-muted-foreground mt-1">
                            — {entry.person}
                          </p>
                        )}
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Footer CTA */}
      <div className="border-t border-border bg-card/50">
        <div className="mx-auto max-w-4xl px-4 py-10 text-center">
          <p className="text-muted-foreground mb-4 text-sm">
            Every symbol has a story. Explore the full library.
          </p>
          <div className="flex justify-center gap-3">
            <Link
              to="/alphabet"
              className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              Greek Letters
            </Link>
            <Link
              to="/symbols"
              className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              Math Symbols
            </Link>
            <Link
              to="/latin"
              className="rounded-full border border-border px-5 py-2 text-sm font-medium text-foreground hover:bg-secondary transition-colors"
            >
              Latin Letters
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
