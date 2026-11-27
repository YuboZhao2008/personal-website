# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: technical recruiters and engineering hiring managers screening Yubo Zhao for software engineering and AI / machine learning co-op roles. They arrive from a résumé, LinkedIn or an application link, give the page a short first scan, and decide whether to read deeper or move on. Secondary: engineers doing an interview-prep read who want to judge how the work was built.

## Product Purpose

A personal engineering portfolio for Yubo Zhao (1A Software Engineering, University of Waterloo, class of 2031). It exists to raise the odds of being shortlisted for SWE and AI/ML co-op roles by showing systems-level engineering judgement through real projects, competitive results and a downloadable résumé. Success: a reviewer can tell within one scroll what Yubo builds, how technically deep it is, and how to get in touch.

## Positioning

Work across the boundary between models, perception, interfaces and state: evidence-gated code review tooling, provenance-first research systems, RL environment infrastructure, vision-based input devices, memory tooling for PyTorch. Each project is described with its mechanism and its honest limits (prototype, testbed, not a diagnostic tool), which is what separates it from inflated student portfolios.

## Operating Context

- Read on desktop by recruiters between other candidates; also opened on phones from LinkedIn.
- Contact paths: email, LinkedIn, résumé PDF at `/resume.pdf`, and one general GitHub profile link (https://github.com/YuboZhao2008). Project cards carry no individual repository links.
- Availability / co-op term is intentionally not shown.

## Capabilities and Constraints

- Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, lucide-react. Browser checks in `scripts/check-browser.mjs` (playwright-core + axe-core).
- Content lives in `src/data/profile.ts`.
- Projects, in priority order: Code Review & Regression Gate Engine (new), Lecture Tutor (new), Pinch Pilot (new), RoomRead, CPU Tensor Storage Diff (new), Warcraft III Reinforcement Learning Testbed, Brain Tumor MRI Classification, Jarvis, Gesture-Controlled Drawing Interface, Future-Sim.
- Experience, Honours and Skills sections keep their current factual content.

## Brand Commitments

- Name: Yubo Zhao; initials mark "YZ".
- Voice: precise engineering language, strong systems vocabulary, only true facts. No invented metrics, users, benchmarks or outcomes.
- Keep honest scope statements: the Warcraft III project is a testbed, not a trained agent; the MRI project is a research prototype, not a diagnostic tool; the regression gate demo blocks a change whose blank title returns HTTP 201 instead of 400.

## Evidence on Hand

- Competitive results: IOAI 2025 Team Canada; FTC World Championship qualifier three consecutive seasons, 2nd place globally 2024 (team result); VEX IQ Robotics Skills 1st (team, middle school division); Euclid 86/100 (2026), CSMC 48/60 (2025), Sir Isaac Newton Physics top 5% globally.
- Experience: ML / Quantitative Research Intern, Shaanxi Shun Yicheng Investment Management, July–August 2025.
- Gesture drawing interface: ≈98% test accuracy on the project's test split (the only reported project metric).
- Résumé: `public/resume.pdf`.
- Absent and must not be fabricated: user counts, performance benchmarks, model metrics for the MRI project, trained RL policy results, project screenshots for the new projects.

## Product Principles

1. Mechanism over adjectives: every claim names how the system works.
2. Honest limits are a feature; caveats stay visible.
3. Fast first scan: name, focus and strongest proof are readable without scrolling.
4. Interactivity demonstrates engineering thinking, never decoration for its own sake.
5. One contact path per channel, always reachable.

## Accessibility & Inclusion

WCAG 2.2 AA. Motion respects `prefers-reduced-motion` and the site's own motion toggle; all interactive demos are keyboard operable. Existing axe-core checks in `scripts/check-browser.mjs` must keep passing.
