English | [Español](README.es.md)

# Onda Landing

This repository holds Onda’s landing page. Onda is building an AI assistant to help people explore assets, understand investment decisions and stay in control. The demo requires an account and uses no real money. The page is static (`site/index.html` and `site/assets/`), with no build step or dependencies; only the deploy workflow uses a Cloudflare token (see [`DEPLOY.md`](DEPLOY.md)).

**Version 0.4.0** · [Provisional landing](https://onda-25v.pages.dev/) · [Demo app](https://onda.wonderfulsky-b50ff12c.eastus.azurecontainerapps.io/)

## How the three repositories relate

Onda used to live in one monorepo (`meschinidino/agent-trading`, last commit `6c38979`, v0.13.1); it is now three repositories with the history of each moved path preserved:

| Repository | What it holds | Version |
| --- | --- | --- |
| [`ondagent/api`](https://github.com/ondagent/api) | Go backend, Node rollback API, Dockerfiles, deploy, specs and the versioned contract | 0.13.1 |
| [`ondagent/web`](https://github.com/ondagent/web) | Web client (the app the landing screenshots come from) | 0.13.1 |
| [`ondagent/landing`](https://github.com/ondagent/landing) (this one) | This static page and its Cloudflare Pages config | 0.4.0 |

The landing has no code dependency on the other two: it links to the live app and its screenshots are straight captures of the real app (recaptured by running `ondagent/web` against `ondagent/api`; see [`site/README.md`](site/README.md)). It is versioned independently, starting at 0.1.0 in this repository (the page was released inside the monorepo as part of its 0.3.x line, see the [CHANGELOG](CHANGELOG.md)).

## Preview locally

```bash
git clone https://github.com/ondagent/landing
cd landing
python3 -m http.server 8788 --directory site   # or any static server
```

Open http://localhost:8788/. The EN/ES switch swaps copy and screenshots together.

## Check

```bash
node scripts/check-site.mjs
```

Verifies bilingual positioning and metadata, the demo disclosures and roadmap boundaries, that every referenced asset exists, that anchors resolve, that the page loads no external scripts, and that `wrangler.toml` declares `site/` as its output directory and `onda` as its project name. CI (`.github/workflows/ci.yml`) runs it on every pull request and push to `main`. Node 24+ is enough; there is nothing to install.

## Published landing

The verified provisional URL is [onda-25v.pages.dev](https://onda-25v.pages.dev/). There is no custom domain. This repository’s `wrangler.toml` declares `name = "onda"` and `pages_build_output_dir = "site"`; the Pages project is Direct Upload. A green CI run on `main` publishes it through `.github/workflows/deploy.yml` with verification and automatic rollback; see [`DEPLOY.md`](DEPLOY.md).

## Contributing and license

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Licensed under the Apache License 2.0, see [`LICENSE`](LICENSE).
