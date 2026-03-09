

# Rebrand: "STEM Symbols" to "Geek to Me"

## What changes

The brand name "STEM Symbols" appears in the footer across all 9 i18n files, plus a hardcoded reference in `Index.tsx`. The HTML `<title>` and OG meta tags also need updating.

## Changes by file

### 1. `index.html`
- Update `<title>` from "Every symbol in STEM from 𝛼 to ∞" to "Geek to Me — Every symbol in STEM from 𝛼 to ∞"
- Update `og:title` and `twitter:title` similarly
- Update `meta description`, `og:description`, `twitter:description` to a proper tagline instead of the URL

### 2. `src/i18n/en.ts` (and all 8 other locale files)
- Change `footer.brand` from `"STEM Symbols"` to `"Geek to Me"` in all 9 files: en, zh, es, fr, de, it, ja, ko, hi

### 3. `src/pages/Index.tsx`
- Line 819: Update the hardcoded footer tagline from `∀ x ∈ STEM : ∃ symbol ∈ GreekToMe` to `∀ x ∈ STEM : ∃ symbol ∈ GeekToMe`

### 4. `src/components/BrandTicker.tsx`
- Check for any brand name references and update if present

**Total: ~12 small edits across 11 files. No structural or logic changes.**

