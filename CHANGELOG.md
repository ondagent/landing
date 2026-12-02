# Changelog

Release notes for `ondagent/landing` (Spanish, the project's working language). **Version: 0.5.0**. The landing page was developed in the original monorepo (`meschinidino/agent-trading`), whose release numbers (0.3.0 to 0.5.5 for the landing work below) belonged to the whole product, not to the landing; its own line starts here at 0.1.0 and is not derived from them.

## [0.5.0] - 2026-12-02

### Changed
- El recorrido ES/EN describe el primer paso sin sugerir un requisito de idioma y aclara que no se usa dinero real ni se muestra un precio en vivo. El selector conserva el paso activo y el estado de reproducción al cambiar los textos y las capturas.

## [0.4.0] - 2026-12-02

### Changed
- El titular, el hero y los metadatos ES/EN presentan a Onda como un asistente de IA para explorar activos, entender decisiones de inversión y mantener el control.
- El CTA conserva su destino y aclara que la demo es simulada y no usa dinero real. La visión del producto queda en una sección aparte, con el límite provisional aclarado únicamente para los planes de transferencias, intercambios y copia de ideas compartidas.

## [0.3.0] - 2026-12-02

### Changed
- La landing ES/EN separa lo que existe de lo que se está construyendo: la cuenta con verificación y sesiones, Mi Wallet devnet, Recibir con faucet y Enviar/Swap aparecen como **próximamente**, en una sección propia, y se aclara que la demo pública solo ofrece la compra simulada contra saldo de paper.
- Badge **PAPER · DEVNET** visible en el hero (con «sin dinero real · ejecución apagada») y en el pie, además del pill del encabezado.
- El límite de monto pasa a la nota exacta de Anexo B.1: «límite provisional de USD 15, revisar antes de abrir al público», aplicado a transferencias, swaps y copy-sharing sobre un mismo contador diario. Se eliminan los topes US$25/US$50.
- El aviso deja de ser «demo de trading simulado» y pasa a **demo interna con ejecución apagada (`EXECUTION_ENABLED=false`)**: sin dinero real, sin rendimientos ni ganancias, sin transacciones en blockchain.
- `scripts/check-site.mjs` valida las dos notas del límite, el badge de red, el aviso de ejecución apagada, el estado «próximamente» en ambos idiomas y que no queden los topes viejos.

## [0.2.1]

### Added
- CI/CD de la landing: el CI exige el check del sitio y el ensayo del script de deploy; al mergear en main, `Deploy to Cloudflare Pages` publica en el proyecto `onda`, verifica un preview y luego producción, y vuelve a la versión anterior si falla. Runbook en `DEPLOY.md`.

## [0.2.0]

### Changed
- La landing ES/EN y sus metadatos presentan la inversión simulada: US$10 de SPYx como ejemplo, cotización de Jupiter separada de la operación simulada y cuenta requerida para abrir la demo.
- El recorrido conserva las capturas ilustrativas. La conexión MCP se describe como manual, con Streamable HTTP y token de Onda; el usuario confirma en Onda.
- La documentación enlaza la URL provisional verificada, sin dar por confirmado el mecanismo de publicación.

### Fixed
- En móvil, el desplazamiento horizontal se limita a la fila de pasos; el recorrido ya no ensancha toda la página.

## [0.1.0] - 2026-11-29

### Added
- **Repositorio propio para la landing (split del monorepo):** `site/` y `wrangler.toml` pasaron a `ondagent/landing` con la historia de sus archivos. Nuevos: `VERSION`, README EN/ES, CONTRIBUTING, CI y `scripts/check-site.mjs` (titular, assets, anchors, sin scripts externos, `wrangler.toml` publicando `site/` como proyecto `onda`).
- Notas de deploy a Cloudflare Pages (`wrangler pages deploy site --project-name onda`) y de rollback. Registradas al separar el repositorio.

### Changed
- Los dos enlaces "Ver el código" / pie de página apuntan ahora a la organización `github.com/ondagent` en lugar de `meschinidino/agent-trading`. El resto del copy, el titular "Your own personal broker." / "Tu broker personal." y las capturas no cambian.

## Historia previa en el monorepo (referencia, no son versiones de este repo)

- **Demo guiada de 5 pasos (DIN-24, monorepo 0.5.1):** la landing recorre las capturas reales (clic, Prev/Next, Play).
- **Sincronización con el estado del MCP (DIN-33, monorepo 0.5.5).**
- **Paleta V1 Lima domado (DIN-21, monorepo 0.4.1).**
- **Capturas por idioma (monorepo 0.3.2):** `site/assets/en` y `site/assets/es` son capturas reales de la app, una por idioma.
- **Copy rápido (monorepo 0.3.1):** el titular pasó a una sola idea, "Your own personal broker." / "Tu broker personal.".
- **Landing pública (monorepo 0.3.0):** página estática sin dependencias, EN primario con selector ES.
