// Static check for the landing: no build step, no dependencies.
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const html = readFileSync(join(root, "site/index.html"), "utf8");
const errors = [];
const expect = (ok, message) => { if (!ok) errors.push(message); };

const count = (pattern) => html.split(pattern).length - 1;
const heading = html.match(/<h1>(.*?)<\/h1>/s)?.[1] ?? "";
const hero = html.match(/<div class="wrap hero">.*?<div class="principles">/s)?.[0] ?? "";
const title = html.match(/<title[^>]*>[^<]+<\/title>/)?.[0] ?? "";
const roadmap = html.match(/<section id="next">.*?<\/section>/s)?.[0] ?? "";
const limit = roadmap.match(/<p\b[^>]*id="roadmap-limit"[^>]*>[^<]*<\/p>/)?.[0] ?? "";
for (const [lang, headline, product, metadata, limitText] of [
  ["en", ["Invest thoughtfully.", "Stay in control."], "Investing with an AI assistant", ["AI assistant", "explore assets", "investment decision", "stay in control", "simulated", "without real money"], "provisional limit of USD 15, review before opening to the public"],
  ["es", ["Invertí con criterio.", "Vos tenés el control."], "Inversión con un asistente de IA", ["asistente de IA", "explorar activos", "decisiones de inversión", "mantener el control", "simulada", "sin dinero real"], "límite provisional de USD 15, revisar antes de abrir al público"],
]) {
  expect(headline.every((line) => heading.includes(`data-${lang}="${line}"`)), `missing ${lang} hero message`);
  expect(title.includes(`data-${lang}="Onda — ${product}"`), `missing ${lang} product title`);
  expect(hero.includes(`data-${lang}="${product}"`), `missing ${lang} product descriptor in the hero`);
  expect(limit.includes(limitText) && !html.replace(limit, "").includes(limitText), `keep the ${lang} provisional limit only in the roadmap note`);
  for (const attr of ['name="description"', 'property="og:description"', 'property="og:title"']) {
    const meta = html.match(new RegExp(`<meta ${attr} [^>]+>`))?.[0] ?? "";
    const localized = meta.match(new RegExp(`data-${lang}-content="([^"]+)"`))?.[1] ?? "";
    expect(attr === 'property="og:title"' ? localized === `Onda — ${product}` : metadata.every((word) =>
      localized.includes(word)), `missing ${lang} positioning or simulation disclosure in ${attr}`);
    if (lang === "en") expect(meta.endsWith(` content="${localized}">`), `stale English fallback for ${attr}`);
  }
}
expect(count("USD 15") === 3, "the limit must appear only in the localized roadmap note and its English fallback");
expect(!/PAPER\s*(?:·|\/)\s*DEVNET|EXECUTION_ENABLED/.test(html), "do not surface environment badges or config in the landing copy");
expect(roadmap.includes('data-en="Not available in the demo" data-es="No disponible en la demo"'), "label the roadmap as unavailable in both languages");
for (const [en, es] of [["Verified accounts", "Cuentas verificadas"], ["Wallet", "Billetera"], ["Transfers and swaps", "Transferencias e intercambios"], ["Shared ideas", "Ideas compartidas"]]) {
  expect(roadmap.includes(`data-en="${en}" data-es="${es}"`), `missing roadmap item: ${en}`);
}
const demoLinks = [...html.matchAll(/<a [^>]*href="https:\/\/onda\.wonderfulsky-b50ff12c\.eastus\.azurecontainerapps\.io\/"[^>]*>/g)];
expect(demoLinks.length === 3, "all three demo CTAs must keep the existing destination");
for (const [link] of demoLinks) {
  const noteId = link.match(/aria-describedby="([^"]+)"/)?.[1];
  const note = html.match(new RegExp(`<p class="demo-note" id="${noteId}"[^>]*>`))?.[0] ?? "";
  expect(link.includes('data-en="Explore the demo" data-es="Explorar la demo"'), "use the bilingual demo CTA");
  expect(/data-en="[^"]*simulated[^"]*no real money/i.test(note) && /data-es="[^"]*simulada[^"]*sin dinero real/i.test(note), "each demo CTA must describe the simulation in both languages");
}
expect(html.includes('id="demo-disclaimer-title"') && html.includes("No real money moves and no transactions are sent to a blockchain.") &&
  html.includes("No se mueve dinero real ni se envían transacciones a una blockchain."), "keep the demo's no-execution disclaimer in both languages");
expect(!/US\$25|US\$50/.test(html), "stale US$25/US$50 limits are still in the copy");
for (const suffix of ["", "-alt", "-label", "-content", "-src"]) {
  const en = count(`data-en${suffix}="`), es = count(`data-es${suffix}="`);
  expect(en === es, `unpaired data-en${suffix}/data-es${suffix}: ${en} vs ${es}`);
}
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
