---
name: Dito
description: Warm tactile editorial design system for Dito (por Natan Valladão) — 1-on-1 private English mentoring built around live simulations and weekly visual study sheets.
colors:
  jade: "#3dbe8b"
  ochre: "#f4c653"
  coral: "#f27d63"
  paper: "#f4efe6"
  sheet: "#faf7f2"
  card: "#fffdf9"
  stone: "#eae4d8"
  dark: "#0f171a"
  ink: "#0f171a"
  ink-secondary: "#3d4649"
  muted-serif: "#777368"
  warm-stone: "#8e8a7f"
  on-dark: "#faf7f2"
  on-dark-muted: "#9ba8ac"
  border-subtle: "#ddd6c9"
typography:
  display:
    fontFamily: "Archivo Narrow, sans-serif"
    fontSize: "clamp(4.25rem, 11.5vw, 7.4rem)"
    fontWeight: 700
    lineHeight: 0.88
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Archivo Narrow, sans-serif"
    fontSize: "clamp(2.85rem, 5.4vw, 4.75rem)"
    fontWeight: 700
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Archivo Narrow, sans-serif"
    fontSize: "2.25rem"
    fontWeight: 700
    lineHeight: 0.98
    letterSpacing: "-0.02em"
  editorial-serif:
    fontFamily: "Instrument Serif, Georgia, serif"
    fontSize: "1.5625rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  numeric-display:
    fontFamily: "Archivo Narrow, sans-serif"
    fontSize: "4.5rem"
    fontWeight: 700
    lineHeight: 0.9
    letterSpacing: "-0.03em"
    fontFeature: '"tnum" 1'
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  body-sm:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  cta:
    fontFamily: "Archivo Narrow, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.03em"
  label:
    fontFamily: "Archivo Narrow, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.04em"
rounded:
  tag: "6px"
  badge: "8px"
  control: "10px"
  cta: "12px"
  nav: "14px"
  float-card: "16px"
  media: "18px"
  card: "22px"
  card-lg: "24px"
  stack-card: "28px"
  sheet: "32px"
  pill: "9999px"
spacing:
  2xs: "6px"
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  section-y-mobile: "80px"
  section-y: "112px"
components:
  button-jade:
    backgroundColor: "{colors.jade}"
    textColor: "{colors.ink}"
    typography: "{typography.cta}"
    rounded: "{rounded.cta}"
    padding: "10px 20px 10px 14px"
  button-sweep:
    backgroundColor: "rgba(15, 23, 26, 0.04)"
    textColor: "{colors.ink}"
    typography: "{typography.cta}"
    rounded: "{rounded.cta}"
    padding: "6px 20px 6px 6px"
  button-sweep-hover:
    backgroundColor: "{colors.jade}"
    textColor: "{colors.ink}"
    rounded: "{rounded.cta}"
  nav-pill:
    backgroundColor: "{colors.card}"
    textColor: "{colors.ink}"
    rounded: "{rounded.nav}"
    padding: "8px 8px 8px 16px"
  nav-trigger:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  tag-default:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
    padding: "4px 10px"
  badge-recommended:
    backgroundColor: "{colors.jade}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "6px 14px"
  card-method-jade:
    backgroundColor: "{colors.jade}"
    textColor: "{colors.ink}"
    rounded: "{rounded.stack-card}"
    padding: "48px 56px"
  card-method-ochre:
    backgroundColor: "{colors.ochre}"
    textColor: "{colors.ink}"
    rounded: "{rounded.stack-card}"
    padding: "48px 56px"
  card-method-coral:
    backgroundColor: "{colors.coral}"
    textColor: "{colors.ink}"
    rounded: "{rounded.stack-card}"
    padding: "48px 56px"
  card-pricing-dark:
    backgroundColor: "{colors.dark}"
    textColor: "{colors.on-dark}"
    rounded: "{rounded.card-lg}"
    padding: "40px"
  card-pricing-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card-lg}"
    padding: "40px"
  card-cheatsheet:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "28px"
  card-testimonial:
    backgroundColor: "{colors.sheet}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card}"
    padding: "32px"
  card-mentor-clock:
    backgroundColor: "{colors.stone}"
    textColor: "{colors.ink}"
    rounded: "{rounded.card-lg}"
    padding: "36px"
---

# Design System: Dito

## Overview

**Creative North Star: "The Tactile Desk"**

Dito's visual language behaves like a working mentor's desk laid out in crisp paper stock, annotated cheat sheets, and high-contrast study tabs. Rather than borrowing the stiff dark-academia museum clichés of classical language courses or the red-white-blue franchise tropes of mass English schools, the system stacks warm linen and cotton paper sheets over deep petrol-ink showcase bands and punches through with three vivid study-card colors.

Every structural transition feels physical: full-width rounded cotton sheets slide up over sticky warm linen and petrol-ink bands, perimeter proof cards lean slightly at rest like pinned notes, and primary actions answer pointer interaction with a slight leftward tilt and jade ink sweep. Typography carries the intellectual rigor of the brand—tight, bold condensed display headlines split mid-phrase by relaxed editorial serif commentary, anchored in clean, readable sans-serif body copy.

**Key Characteristics:**
- Layered tactile paper architecture alternating warm linen (`#f4efe6`), cotton sheets (`#faf7f2`), and deep petrol-ink (`#0f171a`) contrast bands.
- Expressive condensed grotesque (`Archivo Narrow`) broken inline by `Instrument Serif`, grounded in `Hanken Grotesk`.
- High-contrast triad accents (`#3dbe8b` jade, `#f4c653` ochre, `#f27d63` coral) always paired with deep petrol-ink (`#0f171a`) foregrounds.
- Geometric **Speech-Cut D** brand mark and monoline editorial spot illustrations (`#fffdf9` fills, `#0f171a` round strokes) paired with authentic human portraiture.
- Purposeful, reduced-motion-safe physicality: sticky overlapping sections, pointer-fine hover tilts, jade clip-path CTA sweeps, and tactile active press compression.

## Colors

The palette pairs sun-warmed paper neutrals and deep petrol ink with a confident, ink-grounded triad so study materials and primary actions read immediately without sacrificing editorial warmth.

### Primary
- **Studio Jade** (`#3dbe8b`): Primary action fill (`ActionButton` jade variant), animated sweep reveal fill, text selection highlight, keyboard `:focus-visible` ring, favicon tile background, method step 01 surface, flagship plan badge (`Mais escolhido`) and `+` inclusion markers, showcase progress ring stroke, and hero Linguaskill proof card.

### Secondary
- **Solar Ochre** (`#f4c653`): Method step 02 live-simulation card surface, hero Cambridge FCE proof card, and exam review highlight label inside the dark showcase.

### Tertiary
- **Living Coral** (`#f27d63`): Method step 03 post-class visual guide card surface, completing the three-step weekly loop coding.

### Neutral
- **Warm Linen Paper** (`#f4efe6`): Default document canvas (`html`/`body`), hero backdrop, method and testimonial section grounds, Essencial pricing card surface, navigation menu trigger fill, and testimonial tag background.
- **Cotton Sheet** (`#faf7f2`): Elevated overlapping rounded section bands (Intro, Planos, Footer), testimonial cards, and the centerpiece sample cheat-sheet card floating over the dark showcase.
- **Sunlit Card Stock** (`#fffdf9`): Crisp elevated UI surfaces—floating pill nav container, expanded menu popover, dark-showcase topic tags, hero cheat-sheet perimeter card, method SVG interior fills, and translucent diagonal hero ribbons (`65%` opacity).
- **Warm Stone** (`#eae4d8`): Grounded secondary container fill for the hero pricing card, the initial-call callout strip, and the footer live clock/availability card.
- **Deep Petrol-Ink Surface** (`#0f171a`): High-contrast dark editorial bands (Showcase), flagship Plano Completo card, footer mentor card, primary CTA arrow square, and expanded menu backdrop (`30%` opacity).
- **Petrol Ink** (`#0f171a`): Primary typography, icon strokes, Speech-Cut D mark, and monoline illustration strokes across all light and triad-colored surfaces.
- **Slate Charcoal** (`#3d4649`): Secondary body paragraphs, subtitles, captions, and footer links on light surfaces.
- **Muted Editorial Stone** (`#777368`): Contrast-calibrated inline `Instrument Serif` phrases, Essencial audience line, live clock `BRT` suffix, footer byline, and non-included `–` markers on light surfaces.
- **Warm Stone Serif** (`#8e8a7f`): Inline `Instrument Serif` mid-sentence accents exclusively on dark petrol-ink (`#0f171a`) surfaces (`para a mesa`, `com o Natan.`).
- **Cotton on Dark** (`#faf7f2`): Primary headings, body items, and fine ring strokes on dark petrol-ink surfaces (also applied at `12%` opacity for dark dividers/borders and `40%` for dark link underlines).
- **Cool Mist on Dark** (`#9ba8ac`): Secondary descriptions, pricing cadence text, and mentor bio on `#0f171a` surfaces.
- **Linen Hairline** (`#ddd6c9`): Crisp `1px` borders and horizontal dividers on light cards and footer bars, plus `2px` underline accents beneath inline serif phrases.

### Named Rules
**The Surface-Matched Serif Rule.** Never use Warm Stone (`#8e8a7f`) for editorial serif accents on light paper, sheet, or stone surfaces. Use Muted Editorial Stone (`#777368`) on light grounds and reserve `#8e8a7f` strictly for `#0f171a` dark surfaces so every inline break holds legible contrast.

**The Triad-on-Ink Rule.** Studio Jade (`#3dbe8b`), Solar Ochre (`#f4c653`), and Living Coral (`#f27d63`) always carry Petrol Ink (`#0f171a`) text, badges, and strokes—never white or light cotton text.

## Typography

**Display Font:** `Archivo Narrow` (weights `600`, `700`; fallback `sans-serif`) — shipped exclusively at Bold (`700`) across headings, CTAs, tags, prices, and numeric markers.
**Editorial Serif Accent Font:** `Instrument Serif` (weight `400`, normal and italic; fallback `Georgia, serif`) — used mid-sentence inside headings, hero subline, testimonial quotes, and scenario prompts.
**Body Font:** `Hanken Grotesk` (weights `400`, `500`, `600`, `700`; fallback `system-ui, sans-serif`) — clean geometric-humanist sans for all prose, checklists, and UI metadata.

**Character:** Tight, vertical editorial compression meets calm literary poise. Condensed uppercase-ready headlines set the pace, while `Instrument Serif` breaks in mid-thought to create a conversational Brazilian-Portuguese cadence without needing decorative kickers.

### Hierarchy
- **Display** (`700`, `clamp(4.25rem, 11.5vw, 7.4rem)`, line-height `0.88`, tracking `-0.04em`): Hero H1 exclusively, stacked in short balanced lines (`text-balance`).
- **Headline** (`700`, `clamp(2.85rem, 5.4vw, 4.75rem)`, line-height `0.94`, tracking `-0.03em`): Section H2s across Intro, Showcase (`52px`–`84px`), Method, Pricing, Testimonials, and Mentor Footer (`clamp(2.5rem, 4vw, 3.35rem)`).
- **Title** (`700`, `2.25rem` / `36px`, line-height `0.98`, tracking `-0.02em`): Card H3 headings across Pricing (`36px`), Showcase (`30px`–`34px`), and Method steps (`clamp(2.25rem, 3.8vw, 3.4rem)`), plus floating nav drawer links (`32px`–`42px`).
- **Editorial Serif** (`400`, `1.5625rem` / `25px` default, line-height `1.2`, tracking `-0.01em`): Hero subline (`clamp(1.5rem, 3vw, 2.05rem)`), inline H2 phrases (inheriting heading scale), pricing audience lines (`25px`), showcase scenario prompts (`23px`–`25px`, italic for English dialogue), and student blockquotes (`24px`–`26px`, line-height `1.28`).
- **Numeric Display** (`700`, `4.5rem` / `72px` desktop / `56px` mobile, line-height `0.9`, tracking `-0.03em`, `tabular-nums`): Monthly tier prices (`R$ 600`, `R$ 350`), live mentor clock (`56px`–`68px`), and step indices (`01`–`03`).
- **Body** (`400`, `1.0625rem` / `17px`, line-height `1.55`–`1.65`): Primary narrative copy constrained to `52ch`–`58ch` (up to `540px` in asymmetric intro column); `16px` inside checklist items.
- **Body Small** (`400`–`500`, `0.875rem` / `14px`, line-height `1.5`): Showcase card descriptions, footer contact links, availability note, and `13px` supporting micro-captions.
- **CTA** (`700`, `1.0625rem` / `17px`, line-height `1`, tracking `0.03em`, uppercase): Primary and secondary `ActionButton` labels.
- **Label** (`700`, `0.75rem` / `12px`, line-height `1`, tracking `0.04em`–`0.05em`, uppercase): Topic tags, `Mais escolhido` pill badge, `EXEMPLO DE MATERIAL` label, and `15px` floating nav trigger.

### Named Rules
**The Naked Condensed Break Rule.** Section headings never carry an eyebrow or kicker above them. Visual rhythm comes from entering directly in bold `Archivo Narrow` and shifting mid-sentence into regular `Instrument Serif` colored to match the surface.

**The Tabular Precision Rule.** Every live or comparative numeral—prices, step indices, and the live `BRT` clock—applies `font-variant-numeric: tabular-nums` so columns stay rock-steady and price readouts never wrap (`whitespace-nowrap`).

## Layout

Dito uses a single-column vertical editorial narrative built from overlapping full-width sheets centered inside disciplined desktop measure containers (`max-width: 1160px` for Method, Pricing, and Testimonials; `1200px` for Intro; `1280px` for Footer; `1320px` for Dark Showcase; `680px` centered thesis column in Hero). Horizontal padding scales smoothly from `20px` on mobile (`390px` Instagram in-app viewport parity) to `40px`–`56px` on tablets (`sm: 640px`, `md: 768px`) and `96px`–`112px` on wide desktop (`lg: 1024px`, `xl: 1280px`).

Vertical rhythm alternates generous `80px` mobile / `112px` desktop section padding with intentional negative top overlaps (`-32px` on Intro over Hero; `-24px` on Method over Dark Showcase) so each rounded sheet physically tucks over the previous band. Sticky layering activates at `lg` (`1024px+`): the Hero stays pinned at `top: 0` (when `motion-safe`) while the Intro sheet glides over it; the Dark Showcase runs inside a `155vh` pinned track with a `1fr / 1.12fr / 1fr` asymmetric three-card grid; the three Method cards stack vertically at stepped sticky offsets (`96px`, `120px`, `144px`). Desktop-only floating perimeter cards (`lg+`, `aria-hidden="true"`) frame the hero thesis without ever colliding with mobile viewports, where the center column claims full focus.

## Elevation & Depth

Depth is built first through **tonal paper layering** and rounded sheet overlap, reinforced selectively by **soft, petrol-ink-tinted ambient shadows** on elements that float above the canvas or anchor a key decision. Flat editorial cards (`Plano Essencial`, `Depoimentos`, and the split Footer cards) sit flush with their sheet and separate solely through tonal contrast and `1px` `#ddd6c9` hairlines. Hard offset shadows are never used.

### Shadow Vocabulary
- **Floating Nav Pill** (`box-shadow: 0 12px 32px rgba(15, 23, 26, 0.10)`): Suspends the persistent centered navigation capsule above scrolling bands.
- **Primary Jade CTA** (`box-shadow: 0 10px 24px rgba(15, 23, 26, 0.12)`): Lifts primary WhatsApp actions above both light sheets and dark cards.
- **Hero Perimeter Cards** (`box-shadow: 0 14px 30px rgba(15, 23, 26, 0.08)`): Soft ambient float beneath the five tilted desktop context cards.
- **Stacking Method Cards** (`box-shadow: 0 14px 36px rgba(15, 23, 26, 0.08)`): Defines edge separation as ochre and coral cards slide over jade.
- **Flagship Dark Pricing Anchor** (`box-shadow: 0 20px 50px rgba(15, 23, 26, 0.16)`): Anchors the recommended `#0f171a` Plano Completo card beside the flat Essencial card.
- **Expanded Navigation Popover** (`box-shadow: 0 24px 60px rgba(15, 23, 26, 0.20)`): Separates the open menu sheet above the `30%` dark scrim.
- **Showcase Centerpiece Card** (`box-shadow: 0 24px 60px rgba(0, 0, 0, 0.32)`): Elevates the cotton-sheet cheat-sheet example above the dark petrol-ink showcase band.

### Named Rules
**The Layered-Sheet Ambient Rule.** Separate resting editorial sections with paper color shifts, rounded sheet overlaps, and `1px` `#ddd6c9` hairlines—reserve ambient shadows strictly for floating chrome, stacking surfaces, hero perimeter cards, and the flagship dark pricing anchor.

## Shapes

Form language is soft-rectangular and tactile: every container scales its corner radius proportionally to its physical footprint, from tight `6px` tags and `8px` button arrow badges up to `12px` CTAs, `14px` floating nav chrome, `22px`–`24px` content cards, `28px` stacking method panels, and `32px` full-width overlapping section sheets (`24px` on mobile). Full pills (`9999px`) are reserved exclusively for the `Mais escolhido` pricing badge and scrollbar thumb.

Two geometric signatures recur across the site: subtle editorial card tilts (`-3deg` to `+3deg` at rest on desktop hero perimeter and showcase cards; `-1.5deg` hover tilt on CTAs) and the **Speech-Cut D** brand mark (`64×64` single even-odd vector path carving an angular speech notch from the left stem of a bold geometric `D`, echoed at `14px` radius in the jade-and-ink favicon). Method step illustrations share a consistent `180×150` monoline vocabulary (`#fffdf9` fills, `4.5px`–`6px` `#0f171a` rounded strokes), and background hero ribbons angle at `18deg` in translucent `#fffdf9`.

## Components

### Buttons
Tactile, directional link-buttons pairing an icon badge with uppercase condensed type and pointer-fine physical feedback.
- **Shape:** Gently rounded rectangle (`12px` radius) housing a `36px × 36px` rounded (`8px`) arrow badge on the left and uppercase `17px` bold `Archivo Narrow` label (`0.03em` tracking).
- **Primary (`jade`):** Studio Jade (`#3dbe8b`) background, Petrol Ink (`#0f171a`) text, dark `#0f171a` arrow badge with `#3dbe8b` arrow (`16px`), padding `10px 20px 10px 14px`, ambient shadow (`0 10px 24px rgba(15, 23, 26, 0.12)`). Used for all primary WhatsApp booking actions.
- **Secondary (`sweep`):** Subtle ink tint (`rgba(15, 23, 26, 0.04)`) background, `#0f171a` text, padding `6px 20px 6px 6px`, with an inset `#3dbe8b` sweep layer clipped initially around the left arrow square (`inset(6px calc(100% - 42px) 6px 6px round 8px)`).
- **Hover / Active / Focus:** On hover-capable fine pointers, both variants tilt `-1.5deg` (plus `-1px` lift on `jade`), slide the arrow `+3px` right (`240ms cubic-bezier(0.23, 1, 0.32, 1)`), and expand the `sweep` clip-path to full `inset(0 0 0 0 round 12px)` over `340ms`. Pressing compresses to `scale(0.97)` over `150ms`; `:focus-visible` draws a `2px solid #3dbe8b` outline with `3px` offset. Under `prefers-reduced-motion: reduce`, all transforms collapse to `none`.

### Chips & Tags
Compact uppercase labels that categorize domain context or flag a sample artifact without visual noise.
- **Style:** `6px` rounded rectangle (`padding: 4px 10px`), `12px` bold uppercase `Archivo Narrow` (`0.04em` tracking) on `#0f171a` ink. Surface adapts to host context: `#f4efe6` (`paper`) on cotton sheets, `#fffdf9` (`card`) on dark showcase cards, and `#3dbe8b` (`jade`) for plan callout tags (`PLANO COMPLETO`).
- **Status Pill Variant:** Full pill (`9999px` radius, `padding: 6px 14px`, `0.05em` tracking) in `#3dbe8b` with `#0f171a` text exclusively for the flagship `Mais escolhido` badge.

### Cards / Containers
Modular editorial containers that range from flat hairline-bounded reading sheets to color-coded sticky panels.
- **Corner Style:** `16px` for hero floating perimeter cards, `22px` for showcase and testimonial cards, `24px` for pricing and footer cards, `28px` for desktop stacking method cards (`24px` mobile).
- **Background & Border:** Flat light cards use `#faf7f2` (`sheet`) or `#f4efe6` (`paper`) with a `1px` `#ddd6c9` (`border-subtle`) border; grounded metadata blocks use `#eae4d8` (`stone`) borderless; dark anchor cards use `#0f171a` (`dark`) with `rgba(250, 247, 242, 0.12)` internal dividers; method steps use full-bleed `#3dbe8b`, `#f4c653`, and `#f27d63` fills.
- **Shadow & Motion:** Flat at rest for static reading cards; ambient shadows for floating, stacking, centerpiece, and dark anchor cards. Showcase cards lift `-4px` on pointer-fine hover (`280ms cubic-bezier(0.23, 1, 0.32, 1)`).
- **Internal Padding:** `16px` on compact hero float cards, `24px`–`28px` on showcase cards, `28px`–`40px` on testimonial, footer, and pricing cards, and `28px` mobile up to `48px × 56px` desktop on stacking method cards.

### Navigation
Single persistent floating capsule centered at the top of the viewport (`top: 20px` mobile / `28px` desktop) keeping navigation quiet while leaving the entire hero canvas open.
- **Shell:** Sunlit card stock (`#fffdf9`), `14px` radius, `1px` `rgba(221, 214, 201, 0.7)` border, `0 12px 32px rgba(15, 23, 26, 0.10)` shadow, padding `8px 8px 8px 16px`. Houses the `24px` Speech-Cut D mark + lowercase `22px` bold `Archivo Narrow` `dito` wordmark and a `10px`-rounded `#f4efe6` toggle button (`Menu` + 2×2 `MenuDots` SVG, toggling to `Fechar` + `CloseIcon`).
- **Popover Panel:** Centered below the bar (`12px` offset, `min(92vw, 540px)`), `#fffdf9` fill, `22px` radius, `1px` `#ddd6c9` border, `0 24px 60px rgba(15, 23, 26, 0.20)` shadow over a `30%` `#0f171a` backdrop. Animates from `transformOrigin: top center` (`scale 0.95 -> 1`, `y -6 -> 0`, `220ms cubic-bezier(0.23, 1, 0.32, 1)`). Contains `32px`–`42px` condensed anchor rows (revealing an italic-free `Instrument Serif` `ir →` cue on hover), a primary `jade` WhatsApp CTA, and direct phone contact. Pressing `Escape` closes the panel and returns focus to the trigger.

### Signature Components
- **Sample Cheat-Sheet Centerpiece Card (`ShowcaseSection`):** A rotated (`+1.5deg` desktop) `#faf7f2` cotton sheet floating between two dark scenario cards inside the `#0f171a` pinned band. Pairs `EXEMPLO DE MATERIAL` (`#f4efe6`) and `PLANO COMPLETO` (`#3dbe8b`) tags over a `#ddd6c9`-divided 3-row quick-reference table (`Evite traduzir literal` / `Use na call` / `Para ganhar tempo`) so prospects inspect real weekly deliverables before reading prices.
- **Circular Jade Scroll Ring (`ShowcaseSection`):** A `54px × 54px` minimal SVG mouse-and-ring indicator beneath the desktop dark showcase (`#faf7f2` at `22%` track, `#3dbe8b` `2.4px` progress arc animated by a `stiffness: 120, damping: 26, mass: 0.4` spring; renders as a calm static `38%` arc when reduced motion is enabled).
- **Live Mentor BRT Clock (`MentorClock`):** Mounted inside the `#eae4d8` warm stone footer card, displaying real-time `America/Sao_Paulo` 24-hour time in `56px`–`68px` bold tabular `Archivo Narrow` paired with a `28px`–`34px` `Instrument Serif` `#777368` `BRT` unit (`--:--` SSR placeholder updated every 30s on client).

## Do's and Don'ts

### Do:
- **Do** alternate `#f4efe6` (`paper`), `#faf7f2` (`sheet`), and `#0f171a` (`dark`) bands with `24px`/`32px` overlapping rounded edges to preserve the tactile stacked-sheet architecture.
- **Do** break bold condensed `Archivo Narrow` headings mid-sentence with regular `Instrument Serif` using `#777368` (`muted-serif`) on light grounds and `#8e8a7f` (`warm-stone`) on dark grounds.
- **Do** pair `#3dbe8b`, `#f4c653`, and `#f27d63` fills exclusively with `#0f171a` (`ink`) text, icons, and monoline strokes.
- **Do** apply `font-variant-numeric: tabular-nums` to all prices, step indices, and live clock values.
- **Do** gate hover tilts, lifts, and clip-path sweeps behind `@media (hover: hover) and (pointer: fine)` and neutralize all motion transforms under `@media (prefers-reduced-motion: reduce)`.
- **Do** label any illustrative teaching artifact visibly as an example (`EXEMPLO DE MATERIAL`) and keep icon chrome strictly to custom inline SVG paths.

### Don't:
- **Don't** place white or `#faf7f2` text on `#3dbe8b` (`jade`), `#f4c653` (`ochre`), or `#f27d63` (`coral`) surfaces.
- **Don't** use `#8e8a7f` (`warm-stone`) for serif accents on light paper or cotton sheets—it drops below target light-surface contrast.
- **Don't** place eyebrows, kickers, or badge pills above section display headings; headings start naked.
- **Don't** introduce hard offset shadows, US/UK flag clichés, dark-academia gold gradients, emoji icons, or third-party stock icon packs.
- **Don't** invent lead-capture forms, fake urgency timers, or unverified client logo walls—conversion flows directly into WhatsApp via `ActionButton`.
