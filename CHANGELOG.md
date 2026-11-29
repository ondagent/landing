# Changelog

Release notes for `ondagent/landing` (Spanish, the project's working language). **Version: 0.1.0**, the first version of this repository. The landing page was developed in the original monorepo (`meschinidino/agent-trading`), whose release numbers (0.3.0 to 0.5.5 for the landing work below) belonged to the whole product, not to the landing; its own line starts here at 0.1.0 and is not derived from them.

## [0.1.0] - 2026-11-29

### Added
- **Repositorio propio para la landing (split del monorepo):** `site/` y `wrangler.toml` pasaron a `ondagent/landing` con la historia de sus archivos. Nuevos: `VERSION`, README EN/ES, CONTRIBUTING, CI y `scripts/check-site.mjs` (titular, assets, anchors, sin scripts externos, `wrangler.toml` publicando `site/` como proyecto `onda`).
- Notas de deploy a Cloudflare Pages (`wrangler pages deploy site --project-name onda`) y de rollback. Documentadas, no ejecutadas: producción sigue desplegando desde el monorepo original.

### Changed
- Los dos enlaces "Ver el código" / pie de página apuntan ahora a la organización `github.com/ondagent` en lugar de `meschinidino/agent-trading`. El resto del copy, el titular "Your own personal broker." / "Tu broker personal." y las capturas no cambian.

## Historia previa en el monorepo (referencia, no son versiones de este repo)

- **Demo guiada de 5 pasos (DIN-24, monorepo 0.5.1):** la landing recorre las capturas reales (clic, Prev/Next, Play).
- **Sincronización con el estado del MCP (DIN-33, monorepo 0.5.5).**
- **Paleta V1 Lima domado (DIN-21, monorepo 0.4.1).**
- **Capturas por idioma (monorepo 0.3.2):** `site/assets/en` y `site/assets/es` son capturas reales de la app, una por idioma.
- **Copy rápido (monorepo 0.3.1):** el titular pasó a una sola idea, "Your own personal broker." / "Tu broker personal.".
- **Landing pública (monorepo 0.3.0):** página estática sin dependencias, EN primario con selector ES.
