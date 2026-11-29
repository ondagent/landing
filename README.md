English | [Español](README.es.md)

# Onda Landing

**Your own personal broker.** This repository is the public landing page of Onda, a natural-language investing agent that buys tokenized stocks and ETFs (xStocks) from a crypto wallet behind a confirmation gate. It is a single static page (`site/index.html` plus screenshots in `site/assets/`), published on Cloudflare Pages as the project **`onda`**. No build step, no dependencies, no secrets.

**Version 0.1.0** · Live app the page links to: https://onda.wonderfulsky-b50ff12c.eastus.azurecontainerapps.io/ · Internal demo, **paper execution only** (`EXECUTION_ENABLED=false`).

## How the three repositories relate

Onda used to live in one monorepo (`meschinidino/agent-trading`, last commit `6c38979`, v0.13.1); it is now three repositories with the history of each moved path preserved:

| Repository | What it holds | Version |
| --- | --- | --- |
| [`ondagent/api`](https://github.com/ondagent/api) | Go backend, Node rollback API, Dockerfiles, deploy, specs and the versioned contract | 0.13.1 |
| [`ondagent/web`](https://github.com/ondagent/web) | Web client (the app the landing screenshots come from) | 0.13.1 |
| [`ondagent/landing`](https://github.com/ondagent/landing) (this one) | This static page and its Cloudflare Pages config | 0.1.0 |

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

Verifies the headline, that every referenced asset exists, that anchors resolve, that the page loads no external scripts, and that `wrangler.toml` still publishes `site/` as project `onda`. CI (`.github/workflows/ci.yml`) runs it on every pull request and push to `main`. Node 24+ is enough; there is nothing to install.

## Deploy (Cloudflare Pages, project `onda`)

> **Not executed from this repository yet.** Production keeps deploying from the original monorepo until the project owner says otherwise. These are the steps that will apply from here.

```bash
npx wrangler login                                   # the account owner only: opens a browser
npx wrangler pages deploy site --project-name onda   # from the root of this repository
```

The first deploy creates the `onda` project if it does not exist yet and prints `https://onda.pages.dev`; later deploys reuse it. `wrangler.toml` in this repository declares `name = "onda"` and `pages_build_output_dir = "site"`. No build command, no environment variables, no secrets. Alternative without the CLI: Pages dashboard, Create, Upload assets, upload the `site/` folder. To move deploys to Git integration, connect this repository in the dashboard with build output directory `site` and an empty build command. Rollback is selecting the previous deployment in the Pages dashboard.

## Contributing and license

See [`CONTRIBUTING.md`](CONTRIBUTING.md). Licensed under the Apache License 2.0, see [`LICENSE`](LICENSE).
