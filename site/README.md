# Onda landing — Cloudflare Pages

Static, dependency-free landing in `site/` (single `index.html` + `assets/`). See the [root README](../README.md) for local preview and checks.

The verified provisional landing is [onda-25v.pages.dev](https://onda-25v.pages.dev/). The account-required demo is on the [Onda app](https://onda.wonderfulsky-b50ff12c.eastus.azurecontainerapps.io/).

## Screenshots (language-matched, v0.3.2)

`assets/en/*` and `assets/es/*` are straight captures of the real app
(`ondagent/web` served locally against `ondagent/api`), one set per landing language; the
EN/ES toggle swaps the images with the copy. Never edit pixels to translate.

- Demo set per language (DIN-24): `step1-ask` (chat with the Spanish order),
  `step2-quote` (swap panels with the Jupiter quote captured for the walkthrough),
  `step3-confirm` (confirmation card), `step4-slide` (knob mid-gesture),
  `step5-receipt` (simulated receipt). The landing's guided demo steps through
  these illustrative captures of a simulated trade (click / Prev-Next / Play); the hero reuses
  `step3-confirm`. Never pixel-edit a capture; framing crops of full-page
  renders are the only allowed transform.
- App display language: `src/i18n.ts` in `ondagent/web` — `?lang=en` (persisted to
  `onda-app-lang`) or the header ES/EN switch. Display strings only; chat
  orders sent to the parser are always composed in es-AR, and the EN UI
  says so. Recapture by running the app + API locally and screenshotting
  `/?lang=en` and `/?lang=es` after signing into a local paper-only instance, loading a simulated balance and requesting a simulated order,
  freezing the slide knob mid-drag for step 4 before completing the gesture.
