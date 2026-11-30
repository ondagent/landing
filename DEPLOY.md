# Deploying the landing

The landing is the Cloudflare Pages project `onda` (Direct Upload, no Git integration), served at https://onda-25v.pages.dev/. There is no custom domain.

## Flow

1. A pull request runs **CI** (`Static site check`, `Deploy script rehearsal`). Both are required to merge into `main` (ruleset "Require landing CI on main").
2. When CI succeeds on a push to `main`, **Deploy to Cloudflare Pages** runs in the `production` environment (main only) and calls `scripts/cloudflare-cd.sh`:
   - reads the current production deployment id (the rollback target; fails closed if it cannot);
   - uploads `site/` to the throwaway branch `ci-verify` and checks that the preview serves the same `index.html` byte for byte, plus both screenshot sets;
   - uploads to `main` (production), checks the unique deployment URL and then the public host (12 tries, then a second check after a pause);
   - on any production failure, rolls back to the previous deployment through the Pages API and exits red.
3. One deploy at a time (`onda-landing-deploy` concurrency group, no cancellation).

Cloudflare has no OIDC federation for the API, so the workflow needs one scoped API token (see below). Because the Pages project is Direct Upload it cannot be switched to Git integration; creating a Git-connected project would give a new `*.pages.dev` host, so this repository keeps the existing project and publishes from Actions instead.

## One-time setup (the repository owner)

In the GitHub repository, environment `production` (deployment branches: `main`):

| Kind | Name | Value |
| --- | --- | --- |
| Secret | `CLOUDFLARE_API_TOKEN` | Cloudflare API token with **Account → Cloudflare Pages → Edit** only, on this account only |
| Variable | `CLOUDFLARE_ACCOUNT_ID` | `d1df996c440290b47fc65100f3ef891f` (not a secret) |

Optional: add a required reviewer to the environment so every deploy waits for approval.

## Manual operations

- **Redeploy or publish a commit on main:** Actions → Deploy to Cloudflare Pages → Run workflow, optionally with `sha`.
- **Roll back by hand:** Cloudflare dashboard → Workers & Pages → onda → Deployments → pick the previous one → *Rollback to this deployment*; or `POST /accounts/<id>/pages/projects/onda/deployments/<deployment_id>/rollback`. Revert the commit on `main` afterwards so the next deploy does not republish the bad one.
- **Pause CD without deleting anything:** disable the workflow in Actions, or delete the API token in Cloudflare.
- **Local rehearsal of the script:** `bash scripts/test-cloudflare-cd.sh` (stubbed wrangler and curl).
