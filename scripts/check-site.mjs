// Static check for the landing: no build step, no dependencies.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "site/index.html"), "utf8");
const errors = [];
const expect = (ok, message) => { if (!ok) errors.push(message); };

expect(html.includes('<h1 data-en="Simulated investing." data-es="Inversión simulada.">Simulated investing.</h1>'), "hero headline 'Simulated investing.' is missing or changed");
expect(html.includes('<link rel="canonical" href="https://onda-25v.pages.dev/">'), "canonical URL must name the verified provisional landing");
expect(!html.includes("onda.pages.dev"), "unrelated Pages host found in site/index.html");
expect(/<html[^>]*lang="/.test(html), "<html> needs a lang attribute");
expect(/<title(?:\s[^>]*)?>[^<]+<\/title>/.test(html), "missing <title>");
expect(!/<script[^>]+\bsrc=/i.test(html), "external scripts are not allowed (the page is dependency-free)");
expect(!/http:\/\/(?!www\.w3\.org|localhost|127\.0\.0\.1)/.test(html), "insecure http:// link found");
expect(!/\/Users\/|\.capy|C:\\\\Users/.test(html), "personal-machine path found in site/index.html");

for (const tag of ["div", "section", "figure", "main", "header", "footer", "nav", "script", "style"]) {
  const open = (html.match(new RegExp(`<${tag}[\\s>]`, "gi")) ?? []).length;
  const close = (html.match(new RegExp(`</${tag}>`, "gi")) ?? []).length;
  expect(open === close, `unbalanced <${tag}>: ${open} opening vs ${close} closing`);
}

const refs = new Set();
for (const m of html.matchAll(/(?:src|data-en-src|data-es-src|content|href)="(assets\/[^"]+)"/g)) refs.add(m[1]);
expect(refs.size > 0, "no local assets referenced");
for (const ref of refs) expect(existsSync(join(root, "site", ref)), `missing asset: site/${ref}`);

const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));
for (const m of html.matchAll(/href="#([^"]+)"/g)) expect(ids.has(m[1]), `anchor #${m[1]} has no matching id`);

const wrangler = readFileSync(join(root, "wrangler.toml"), "utf8");
expect(/^name\s*=\s*"onda"/m.test(wrangler), 'wrangler.toml must name the Pages project "onda"');
expect(/^pages_build_output_dir\s*=\s*"site"/m.test(wrangler), 'wrangler.toml must declare the output directory "site"');

const version = readFileSync(join(root, "VERSION"), "utf8").trim();
expect(/^\d+\.\d+\.\d+$/.test(version), "VERSION must be semver");
expect(readFileSync(join(root, "CHANGELOG.md"), "utf8").includes(`[${version}]`), "CHANGELOG.md has no entry for VERSION");

if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join("\n"));
  process.exit(1);
}
console.log(`ok: landing ${version}, ${refs.size} local assets present`);
