# AS-Portfolio — SYSTEM OS // Zero-Trust Mainframe

Dual-mode personal portfolio and interactive security-operations campaign for **Shaik Abdul Sammed** (3rd-year B.Tech CSE, RGUKT RK Valley; Anomaly Detection Project Trainee, Zetheta Algorithms).

- **Live site:** https://shaik-abdul-sammed.github.io/AS-portfolio/
- **Repository:** https://github.com/Shaik-Abdul-Sammed/AS-portfolio

## Dual-Mode Architecture

1. **Recruiter HUD (default, 15-second scan)** — Name, role, CGPA, Zetheta Algorithms experience, SIH 2025 & 2026 Top 50, GSSoC 2025, one-click Copy Email, Resume PDF, GitHub, LinkedIn, LeetCode, HackerRank, WhatsApp, featured case studies with inline SVG architecture diagrams, and secondary archive ledger. Press **`H`** anywhere to return to Recruiter HUD.
2. **Play OS Campaign (5 sectors)** — Skippable boot sequence, Sector Map, **Gatekeeper CI/CD Triage** (8 supply-chain events + Daily Seed challenge + achievements + local leaderboard), **CRIMENEXUS Link Analysis** (keyboard-accessible SVG knowledge graph), **SchemeSetu Multilingual Router** (Telugu/English/Hindi), **Archive Vault**, and **Final Debrief** with Share/Print summary. Press **`/`** or **`Ctrl+K`** to open the Command Palette / Terminal.

## Scripts

```bash
npm run dev          # Local Vite dev server
npm run sync         # Fetch public GitHub repos -> src/data/github.generated.json
npm test -- --run    # Run Vitest link-integrity, progression & component tests
npm run build        # Verify FEATURED repos (--check) and build production dist/
npm run preview      # Preview production build
```

## Auto-Sync & Security

- `scripts/sync-github.mjs` uses Node 18+ built-in `fetch` and optional `process.env.GITHUB_TOKEN` (never hardcoded; `.env.example` contains empty values only).
- `.github/workflows/deploy.yml` runs daily at `06:00 IST` (`cron: '30 0 * * *'`), on push to `main`, and on `workflow_dispatch`: `npm ci` → `npm run sync` → `npm test -- --run` → `npm run build` → GitHub Pages deploy under `/AS-portfolio/`.
- If GitHub API is rate-limited or unreachable, the committed `src/data/github.generated.json` snapshot keeps builds green.

## License

ISC
