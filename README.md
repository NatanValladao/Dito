# Dito

Live site: [natanvalladao.com.br](https://natanvalladao.com.br)
Case study: [Portfolio](https://natan-valladao-portfolio.natan-valladao.workers.dev/work/dito)

![Dito desktop hero](https://natan-valladao-portfolio.natan-valladao.workers.dev/images/dito-desktop-hero.png)

Marketing site for Dito, my private English mentoring practice in Brazil. The interface is written in Brazilian Portuguese for working professionals preparing for international calls, presentations, and Cambridge or IELTS exams.

Instead of generic course grids, the page lays out real meeting scenarios, a 155vh pinned weekly study cheat sheet that students keep open during calls, and named exam results.

## Architecture decisions

- **Static export with zero hosting cost:** Configured Next.js 16 with `output: "export"` and `images: { unoptimized: true }` so the build writes static files to `./out` for Cloudflare Workers Static Assets with no server runtime or monthly bills. Reasoning is recorded in [ADR-0001](docs/adr/0001-static-export-cloudflare-workers-assets.md).
- **Custom SVGs and tokens over stock imagery:** Brand marks, method illustrations (`src/components/MethodIllustrations.tsx`, `public/images/method-01.svg` through `method-03.svg`), and the Jade, Ochre, Coral, and Petrol Ink palette are built directly into the codebase so sections load fast and match the weekly PDF study sheets.
- **Typed copy with built-in tests:** Page copy and scenarios live in `src/lib/content.ts` and are checked by `src/lib/content.test.ts` using Node's native test runner (`node --experimental-strip-types --test`).

## Key files

- `src/app/page.tsx` and `src/app/layout.tsx`: page composition, fonts, metadata, `robots.ts`, and `sitemap.ts`
- `src/components/HeroFloatCards.tsx`: perimeter proof cards around the hero headline
- `src/components/ShowcaseSection.tsx` and `src/components/SheetSection.tsx`: dark petrol-ink pinned preview of a real weekly cheat sheet
- `src/components/MethodDeck.tsx`: three-step method breakdown with custom SVG artwork
- `src/components/MentorClock.tsx`: live Brazil (BRT) mentor clock
- `src/components/MotionProvider.tsx`: Lenis smooth scrolling and Motion setup

## Stack

Next.js 16, React 19, TypeScript 5, Tailwind CSS v4, Motion, Lenis, Cloudflare Workers Static Assets.

## Run locally

```bash
npm install
npm run dev
```

Verification and static build:

```bash
npm run typecheck
npm test
npm run lint
npm run build
```

Built by [Natan Valladão](https://natan-valladao-portfolio.natan-valladao.workers.dev).
