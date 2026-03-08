

## New Symbol Domain & Homepage Enhancements

### Current Coverage
The project has three data collections:
- **Math/Logic Symbols** (~350+): Calculus, Logic, Set Theory, Relations, Operators, Geometry, Proof, Arithmetic, Constants, Algebra, Discrete Math, Category Theory
- **Greek Letters** (24): Full alphabet with STEM usage
- **Latin Letters**: Mathematical uses of a-z, A-Z

### Proposed New Domain: **Musical & Phonetic Notation Symbols**

Actually, staying closer to the STEM focus, the biggest gap is **Physics & Chemistry notation** — unit symbols, physical constants, and chemical notation that use special Unicode characters. However, these overlap heavily with Greek/Latin letters.

The most impactful **new standalone domain** would be:

### **Currency & Numeral Systems** — too niche.

Let me reconsider. The best fit for this educational reference:

### Best Enhancement: **Astronomical & Scientific Notation Symbols**
Symbols like ☉ (Sun), ♁ (Earth), ♃ (Jupiter), ☿ (Mercury) plus scientific constants notation — but these are niche.

### Recommended: Focus on **UX/Feature Enhancements** rather than another symbol domain

Given the library already has 350+ symbols, 24 Greek letters, and Latin letters, the highest-impact next steps are feature enhancements:

---

### Plan: 5 High-Impact Enhancements

#### 1. **Favorites / Bookmarks System**
- Add a heart/star icon to each symbol card
- Store favorites in `localStorage`
- Add a "My Favorites" section on the homepage and a filterable view on the symbols page
- No backend needed

#### 2. **"Related Symbols" Interactive Graph**
- On each symbol detail page, render a small interactive network showing connected symbols (using the existing `relatedSymbols` slugs)
- Clickable nodes that navigate to the related symbol
- Use SVG + framer-motion for a lightweight force-directed mini-graph

#### 3. **Enhanced Quiz Page — Multi-Mode**
- Add quiz modes: "Name → Symbol", "Symbol → LaTeX", "Category Match", "History Match"
- Add difficulty levels and a streak/score counter
- Store high scores in `localStorage`

#### 4. **Copy-Paste Toolbar / Clipboard Palette**
- A floating toolbar or dedicated page where users can build a collection of symbols to copy as a block
- Useful for people composing LaTeX or Unicode math text
- Drag symbols into a "clipboard tray", then copy all at once

#### 5. **Dark/Light Theme Toggle**
- The project uses `next-themes` but doesn't appear to expose a toggle
- Add a theme switcher in the header alongside the language switcher

---

### Implementation Order
1. Theme toggle (small, high visibility)
2. Favorites system (medium, high engagement)
3. Clipboard palette (medium, high utility)
4. Quiz enhancements (larger, high retention)
5. Related symbols graph (larger, high educational value)

Each enhancement uses only existing data and client-side logic — no database changes needed.

