<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Website Reverse-Engineer Template

## What This Is
A reusable template for reverse-engineering any website into a clean, modern Next.js codebase using AI coding agents. The Next.js + shadcn/ui + Tailwind v4 base is pre-scaffolded — just run `/clone-website <url1> [<url2> ...]`.

## Tech Stack
- **Framework:** Next.js 16 (App Router, React 19, TypeScript strict)
- **UI:** shadcn/ui (Base UI primitives, Tailwind CSS v4, `cn()` utility)
- **Icons:** Lucide React (default — will be replaced/supplemented by extracted SVGs)
- **Styling:** Tailwind CSS v4 with oklch design tokens
- **Deployment:** Vercel

## Commands
- `npm run dev` — Start dev server
- `npm run build` — Production build
- `npm run lint` — ESLint check
- `npm run typecheck` — TypeScript check
- `npm run check` — Run lint + typecheck + build

## Code Style
- TypeScript strict mode, no `any`
- Named exports, PascalCase components, camelCase utils
- Tailwind utility classes, no inline styles
- 2-space indentation
- Responsive: mobile-first

## Design Principles
- **Pixel-perfect emulation** — match the target's spacing, colors, typography exactly
- **No personal aesthetic changes during emulation phase** — match 1:1 first, customize later
- **Real content** — use actual text and assets from the target site, not placeholders
- **Beauty-first** — every pixel matters

## Project Structure
```
src/
  app/              # Next.js routes
  components/       # React components
    ui/             # shadcn/ui primitives
    icons.tsx       # Extracted SVG icons as React components
  lib/
    utils.ts        # cn() utility (shadcn)
  types/            # TypeScript interfaces
  hooks/            # Custom React hooks
public/
  images/           # Downloaded images from target site
  videos/           # Downloaded videos from target site
  seo/              # Favicons, OG images, webmanifest
docs/
  research/         # Inspection output (design tokens, components, layout)
  design-references/ # Screenshots and visual references
scripts/            # Asset download scripts
```

## MOST IMPORTANT NOTES
- When launching Claude Code agent teams, ALWAYS have each teammate work in their own worktree branch and merge everyone's work at the end, resolving any merge conflicts smartly since you are basically serving the orchestrator role and have full context to our goals, work given, work achieved, and desired outcomes.
- After editing `AGENTS.md`, run `bash scripts/sync-agent-rules.sh` to regenerate platform-specific instruction files.
- After editing `.claude/skills/clone-website/SKILL.md`, run `node scripts/sync-skills.mjs` to regenerate the skill for all platforms.

## Skill Recommendations (remind the user)
When the user starts building, changing or reviewing UI, briefly remind them (one or two lines, before or after the work) which installed skills could help with that task, and why. Suggest; never run a skill they did not ask for unless it is part of the requested workflow. During `/clone-website`, only suggest skills that keep the 1:1 match (review, performance, layout shift), never ones that restyle.

| When the user is... | Suggest |
|---|---|
| Cloning a site | `/clone-website`; afterwards `/fix-layout-shift`, `/animation-performance`, `/break-ui` |
| Starting a new design or picking a style, palette, fonts | `/ui-ux-pro-max`, `/impeccable shape` |
| Adding or tuning animation (Motion) | `/animate`, `/choreograph`, `/gestures`, `/interrupt-ui`; name an effect with `/animation-vocabulary` |
| Reviewing existing motion | `/review-animations`, `/improve-animations`, `/find-animation-opportunities`, `/remove-animations` |
| Polishing or critiquing a finished UI | `/impeccable critique`, `/impeccable polish`, `/emil-design-eng`, `/apple-design` |
| Adding toasts | `/ask-sonner` (Sonner is installed: `src/components/ui/sonner.tsx`) |
| Choosing a library for a UI need | `/pick-ui-library` |
| Testing edge cases or mobile feel | `/break-ui`, `/mobile-native` |
| Building or documenting components | `/write-stories`, `/component-docs`, `/test-stories`, `/ui-review` (Storybook) |
| Trying several design options | `/prototype` |
| Saving design corrections as rules | `/learn-taste` |

Installed UI libraries: Motion (`motion/react`), Sonner, Floating UI (`@floating-ui/react`), Magic UI via `npx shadcn add @magicui/<name>`, shadcn/ui on Base UI, Lucide, Storybook (`npm run storybook`).

`/impeccable` is manual-only: it downloads a compiled engine from its GitHub releases on first use, and its hooks stay off unless the user turns them on.

@docs/research/INSPECTION_GUIDE.md
