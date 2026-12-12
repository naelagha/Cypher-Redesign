# Cypher Urban Roastery — Design System

> The codified visual DNA of Cypher. This is the source of truth for applying the brand
> anywhere — new sections, new pages, new ventures, print, or spin-off products.
> **Principle: more screen-print, less SaaS. Every surface should read as a printed poster, a
> ticket, or a struck stamp — never a web form.**

---

## 1. Brand DNA — what Cypher's artwork actually is

Cypher's real artwork (coffee bags, murals, Instagram @by_cypher) is **vintage print craft**, not
tech. Five motifs recur, and every design decision should trace back to at least one:

1. **Vintage engraving / etched line-art** — bags look like engraved banknotes, apothecary
   labels, and Art Deco travel posters: fine parallel line-work, arched frames, radiating sun-rays.
2. **Risograph screen-print color-blocking** — flat, saturated spot colors butted against each
   other with visible halftone dot shading and slight mis-registration offset.
3. **Letterpress / ticket-stamp** — hard registration-offset shadows, heavy keylines, inked
   labels, and "pressed-in" active states, like a rubber stamp struck on uncoated paper.
4. **Bilingual bold typography** — Arabic + English set together, Arabic as a confident design
   element (not an afterthought), heavy condensed display caps.
5. **Seals, rosettes & botanical coffee-cherry motifs** — circular stamps/medallions, scalloped
   edges, and engraved coffee branches as ornament.

**The anti-pattern (what "SaaS" means here):** thin-stroke icons, soft drop-shadows, rounded pill
buttons, range sliders, gradient fills, segmented toggles, floating cards with `shadow-lg`, arrow
affordances on buttons. If a control looks like a design-system component, it's wrong for Cypher.

---

## 2. Color

CSS variables live in `src/index.css` (`:root`). Use the token, not the hex.

| Token | Hex | Role |
|---|---|---|
| `--cypher-green` | `#00B18F` | Primary spot — teal/mint. Subscriptions, "go", active stamps. |
| `--cypher-cobalt` | `#334FB4` | Secondary spot — savings/hero panels, cool blocks. |
| `--cypher-gold` | `#F6B50B` | Accent — big savings numbers, highlights, sun-rays. |
| `--cypher-cherry` | `#E23A2E` | Hot accent — coffee-cherry red, urgency, mis-registration echo. |
| `--cypher-purple` | `#9A5FC0` | Rare 5th spot — use sparingly for variety. |
| `--cypher-cream` | `#F4EBDB` | Primary paper. Page and panel base. |
| `--cypher-paper` | `#FBF5EA` | Lighter paper — insets, control chips. |
| `--cypher-ink` | `#000000` | Keylines, stamps, pressed states, type. |
| `--cypher-panel` | `#202223` | Dark charcoal poster bands (Academy, reviews). |
| `--cypher-body` | `#45494B` | Body copy on cream. |
| `--cypher-muted` | `#868785` | Captions, footnotes. |

**Rules:** spot colors are flat — no gradients. Shade only with halftone dots. One dominant spot
per block. Red is the mis-registration echo color, used at low opacity behind headlines.

---

## 3. Typography

| Face | Variable | Use |
|---|---|---|
| Archivo Black | `--font-display` / `.font-display` | Headlines, display caps. Tight tracking, uppercase. |
| Assistant | `--font-sans` | Body, UI. |
| IBM Plex Mono | `--font-mono` / `.font-stamp` | Stamp labels, ticket text, machine names, eyebrows. Uppercase, `tracking-[.03em]`. |
| Cairo | `--font-arabic` / `.font-arabic` | Arabic bilingual kickers. |

**Patterns:** headlines are Archivo Black uppercase with a hard silk-screen offset `text-shadow`
(see `.cypher-print-*` h1/h2 rules). Eyebrows are the `ArabicKicker` component — Arabic in a spot
color + `/` + English label in mono. Control labels and ticket text are always `.font-stamp`
uppercase.

---

## 4. The letterpress component language (the core "apply anywhere" kit)

These are the reusable pieces. Reach for them before hand-rolling anything.

### Shadows & keylines — the letterpress signature
- **Hard offset shadow** (never soft): `shadow-[Npx_Npx_0_rgba(0,0,0,0.9)]`. N scales with
  element weight — chips `2px`, cards `3px`, panels `4–5px`.
- **Heavy keyline:** `border-2 border-black` (not hairline, not `border`).
- **Pressed / struck-stamp active state:** invert fill to ink or spot color, then
  `translate-x-[2px] translate-y-[2px] shadow-none` — the element presses *into* the page.
- **Risograph registration shadow** (on dark blocks): hard offset in a *spot color*, e.g.
  `shadow-[3px_3px_0_#00B18F]`, to mimic a second-ink misprint.

### Utility classes (`src/index.css`)
- `.cypher-stamp-btn` — canonical letterpress button base (keyline + hard shadow + pressed
  `:active`). Set fill/text with Tailwind.
- `.cypher-pressable` — adds just the pressed-on-active behavior to any bordered element
  (chips, tabs, tickets).

### Components
- **`<StampButton>`** (`src/components/StampButton.tsx`) — the canonical CTA. Props: `tone`
  (`ink`|`green`|`cobalt`|`gold`|`cream`), `as` (`a`|`button`), `size`. No arrow — ever.
- **`<EngravedDivider>`** (`src/components/EngravedDivider.tsx`) — thin engraved rule with a
  center coffee-cherry/rosette motif to separate sections into one printed sheet.
- **`<ProductStage>`** — engraved arch + sun-rays + halftone backdrop behind product images.
  `stageAccentFor(id)` gives a stable per-product accent.
- **`PrintAccents`**: `SparkleMark`, `BotanicalCoffeeBranch`, `PrintRosetteSeal`, `ScallopEdge`.
- **`RoasterStamp`**: `RoasterStamp`, `StampTag`, `ArabicKicker`.
- **Page print layer:** wrap a page root in `.cypher-print-home` (or `-product`/`-quiz`,
  `.cypher-subscription`) to get paper tooth, halftone on color blocks, dashed ticket dividers,
  double-rule poster frames, and silk-screen headline offsets automatically.

---

## 5. Controls — the de-SaaS playbook (reference implementation: ROI calculator)

| SaaS control | Cypher replacement |
|---|---|
| Range slider | Stamped number chips (`.cypher-pressable`, hard shadow, pressed active) |
| Segmented toggle | Inked tabs — pressed/inverted when active |
| Plan/option cards | Printed **ticket** cards — dashed header rule, machine-name in mono, hard shadow |
| Pill button + arrow | `<StampButton>` — solid fill, keyline, hard shadow, no arrow |
| `shadow-lg` floating card | `border-2 border-black` + hard offset shadow |

---

## 6. Applying to a new surface — checklist
1. Base on `--cypher-cream`; add the page print layer class.
2. One dominant spot color per block; shade with halftone only.
3. Headlines: Archivo Black uppercase + silk-screen offset. Eyebrow: `ArabicKicker`.
4. Every button is a `<StampButton>`. Every selectable control gets `.cypher-pressable`.
5. Separate major sections with `<EngravedDivider>`.
6. Add one seal/rosette or botanical branch per section as ornament.
7. Final check: would it look at home as a silk-screened poster or a cinema ticket? If it looks
   like a dashboard, it's not done.
