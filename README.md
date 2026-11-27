# Yubo Zhao — Personal Portfolio

An engineering portfolio for software engineering and AI / machine learning work, drawn as an engineer's computation pad: every project is a worked problem, and the first sheet solves one live.

[Live Website](https://personal-website-one-pi-86.vercel.app) · [Architecture](#architecture) · [Run locally](#local-development) · [GitHub](https://github.com/YuboZhao2008) · [Résumé](https://personal-website-one-pi-86.vercel.app/resume.pdf)

![Portfolio homepage on green engineering paper: the name in drafting capitals beside a live regression-gate run that ends in a red BLOCKED stamp](docs/images/portfolio-homepage-2026-11.png)

## Overview

Yubo Zhao is a Software Engineering student at the University of Waterloo. The page is a stack of numbered sheets on a 5 mm grid: a live gate run, profile, experience, ten worked problems, results, a bill of materials, and a sign-off.

Each project is set as **Given / Find / Solution / Limits / Result**, with a status stamp (Built, Prototype, Testbed, Research prototype). Honest limits stay on the page: the Warcraft III project is a testbed, not a trained agent; the MRI classifier is a research prototype, not a diagnostic tool.

Projects, in order: Code Review & Regression Gate Engine, Lecture Tutor, Pinch Pilot, RoomRead, CPU Tensor Storage Diff, Warcraft III Reinforcement Learning Testbed, Brain Tumor MRI Classification, Jarvis, Gesture-Controlled Drawing Interface, Future-Sim.

## Tech Stack

| Area                   | Technologies                                                     |
| ---------------------- | ---------------------------------------------------------------- |
| Framework              | Next.js 16 App Router, React 19                                  |
| Language               | TypeScript with strict checking                                  |
| Styling                | Authored CSS on design tokens, Tailwind CSS 4 preflight, Lucide  |
| Type                   | Barlow Condensed, Barlow, JetBrains Mono (self-hosted WOFF2)     |
| Interaction and motion | React reducers, CSS keyframes, `requestAnimationFrame`           |
| Validation             | `node:test`, ESLint, TypeScript, Playwright Core, axe-core       |

## Highlights

- **Live regression gate (sheet 01):** a sample change passes review, but `POST /tasks {"title": ""}` returns 201 instead of 400, so the run stamps BLOCKED. *Apply fix* reruns it to VERIFIED. Step and Replay walk the run one line at a time.
- **Interactive figures:** citation jumps in a sample lecture (Lecture Tutor), a pinch threshold with a frame-loss safeguard (Pinch Pilot), claim-to-excerpt tracing with contradictions and abstention (RoomRead), shared-storage accounting where 14 MiB of tensors retain 8 MiB (Tensor Storage Diff), and one tick of the observe-and-act loop (Warcraft III). All demo data is synthetic and labelled; the figures illustrate the projects, they do not run them.
- **Bill of materials:** each skill lists the problems that use it; pointing at one circles those problems.
- **Title-block navigation:** a sticky drawing title strip with a live *Sheet nn of 08* counter and a modal sheet index on small screens.
- **Motion:** one authored moment (the gate run writing itself out), stamps that land once, and a desktop drafting crosshair with a mm readout. All of it respects `prefers-reduced-motion` and the footer motion toggle.
- **Works without JavaScript:** every sheet is server-rendered; the gate prerenders in its final BLOCKED state.

## Architecture

```text
src/
├── app/                 Layout, page composition, global CSS, metadata and share-image routes
├── components/
│   ├── pad/             Sheet frame, stamps, title-block nav, crosshair, motion toggle
│   ├── sheets/          One component per sheet
│   ├── problem/         Worked-problem layout for featured and appendix projects
│   └── figures/         Interactive figures (client islands)
├── data/                Typed content: profile.ts, projects.ts, links.ts, site.ts
├── fonts/               Self-hosted WOFF2 files
├── hooks/               useMotionAllowed
├── lib/                 Pure, unit-tested logic for each figure (gate, tensor, pinch, tutor, skills, nav, pad)
└── styles/              tokens.css, base.css and one stylesheet per surface
scripts/
└── check-browser.mjs    Browser, interaction and accessibility checks
```

Server Components render the content. Each figure is a small Client Component whose state lives in a pure reducer under `src/lib/`, so the behaviour is tested without a browser.

## Local Development

Use **Node.js 24** and npm. From the cloned repository:

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). No environment variables or API credentials are required. For local metadata testing, copy [`.env.example`](.env.example) to `.env.local` and set the optional `SITE_URL`. Fonts are bundled, so the build needs no network access.

## Production Build

```sh
npm run build
npm start
```

## Validation

```sh
npm run typecheck
npm run lint
npm run test:unit
npm run build
```

`test:unit` runs the `node:test` suites beside each module in `src/lib/` and `src/data/projects.test.ts` (content integrity: order, scope statements, one reported metric, no per-project links), with coverage.

With a development or production server running, run the browser checks in a second terminal:

```sh
npm run test:browser
```

They cover eleven viewport widths from 320 to 1920 px for overflow, axe-core WCAG A/AA scans, console and network errors, link safety, layout shift, rendering without JavaScript, and each interactive flow (gate fix, citation jump, pinch safeguard, tensor totals, claim tracing, loop tick, bill-of-materials highlight, sheet counter, mobile sheet index). `BASE_URL` defaults to `http://localhost:3000` (the dev server only serves its scripts to that origin). Screenshots are written to the ignored `test-results/`.

The [README screenshot](docs/images/portfolio-homepage-2026-11.png) was captured from a local development build on November 27, 2026, at 1440 × 1000 with reduced motion and no browser chrome.

## Content Management

- [`src/data/projects.ts`](src/data/projects.ts): the ten worked problems. Each has `given`, `find`, `solution`, `limits`, `result`, `tags`, a `status`, a `tier` (`featured` with a `figure`, or `appendix`) and an optional `metric` with its measurement context. Keep the order and scope statements in step with `projects.test.ts`.
- [`src/data/profile.ts`](src/data/profile.ts): profile, education, experience, achievements, skill groups, socials and the `sheets` list that numbers the page.
- [`src/data/site.ts`](src/data/site.ts): title, description and origin handling.

Projects carry no individual links; the portfolio links one GitHub profile. The résumé is served from `public/resume.pdf` at `/resume.pdf`. Link handling is centralized in `src/data/links.ts`. Design decisions are recorded in [`DESIGN.md`](DESIGN.md) and product facts in [`PRODUCT.md`](PRODUCT.md).

## Deployment

The site runs on Vercel with `main` as the production branch. Pushes to `main` trigger production deployments through [Vercel's Git integration](https://vercel.com/docs/git); branch changes use preview deployments. The project uses the repository root, Node.js 24.x, `npm ci`, `npm run build`, and the default [Next.js settings](https://vercel.com/docs/frameworks/full-stack/nextjs).

`SITE_URL` is configured in Vercel's Production environment as `https://personal-website-one-pi-86.vercel.app`. It supplies canonical, sitemap, and sharing-image URLs at build time. It remains optional locally: when unset, those absolute URLs are omitted while the site and `/share-image` still work.
