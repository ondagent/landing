# Contributing

Small, reviewable PRs against `main`.

## Before you open a PR

```bash
node scripts/check-site.mjs
```

CI runs the same check. Open `site/index.html` in a browser (or the local server in the README) in both languages when you touch copy or layout.

For the demo language regression, serve the repository root with `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/scripts/test-demo.html`. The page reports PASS or the first failed assertion; it exercises the real landing page in an iframe.

## Rules of the house

- **Paper trail in the same PR:** bump `VERSION` per semver (copy or design change = minor, fix = patch) and add a `CHANGELOG.md` entry; keep `README.md` and `README.es.md` in sync.
- **The headline stays** unless the project owner changes it: `Invest thoughtfully. Stay in control.` / `Invertí con criterio. Vos tenés el control.` (the check enforces it).
- **Screenshots are real captures** of the app, one set per language; never edit pixels to translate. Framing crops of full-page renders are the only allowed transform. See `site/README.md`.
- **Dependency-free and secret-free:** no build step, no external scripts, no tokens. Every example keeps `EXECUTION_ENABLED=false`; the demo is paper only and the page must say so.
- **No PR merges without the project owner's explicit word** on that PR. No auto-merge, no `--delete-branch`.
