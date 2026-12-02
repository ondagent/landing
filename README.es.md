[English](README.md) | Español

# Onda Landing

Este repositorio contiene la landing de Onda. Onda está construyendo un asistente de IA para explorar activos, entender decisiones de inversión y mantener el control. La demo requiere cuenta y no usa dinero real. La página es estática (`site/index.html` y `site/assets/`), sin build ni dependencias; solo el workflow de deploy usa un token de Cloudflare (ver [`DEPLOY.md`](DEPLOY.md)).

**Versión 0.4.0** · [Landing provisional](https://onda-25v.pages.dev/) · [App de la demo](https://onda.wonderfulsky-b50ff12c.eastus.azurecontainerapps.io/)

## Cómo se relacionan los tres repositorios

Onda vivía en un monorepo (`meschinidino/agent-trading`, último commit `6c38979`, v0.13.1); ahora son tres repositorios con la historia de cada ruta movida:

| Repositorio | Qué contiene | Versión |
| --- | --- | --- |
| [`ondagent/api`](https://github.com/ondagent/api) | Backend Go, API Node de rollback, Dockerfiles, deploy, specs y el contrato versionado | 0.13.1 |
| [`ondagent/web`](https://github.com/ondagent/web) | Cliente web (la app de la que salen las capturas de la landing) | 0.13.1 |
| [`ondagent/landing`](https://github.com/ondagent/landing) (este) | Esta página estática y su config de Cloudflare Pages | 0.4.0 |

La landing no depende en código de los otros dos: enlaza a la app en vivo y sus capturas son capturas directas de la app real (se recapturan corriendo `ondagent/web` contra `ondagent/api`; ver [`site/README.md`](site/README.md)). Se versiona por separado desde 0.1.0 en este repo (la página salió en el monorepo dentro de su línea 0.3.x, ver el [CHANGELOG](CHANGELOG.md)).

## Verla en local

```bash
git clone https://github.com/ondagent/landing
cd landing
python3 -m http.server 8788 --directory site   # o cualquier servidor estático
```

Abrí http://localhost:8788/. El selector EN/ES cambia textos y capturas juntos.

## Verificación

```bash
node scripts/check-site.mjs
```

Verifica el mensaje y los metadatos bilingües, las aclaraciones de la demo y el alcance de la visión del producto, que existan todos los assets referenciados, que los anchors resuelvan, que la página no cargue scripts externos y que `wrangler.toml` declare `site/` como directorio de salida y `onda` como nombre de proyecto. El CI (`.github/workflows/ci.yml`) lo corre en cada pull request y push a `main`. Alcanza con Node 24+; no hay nada que instalar.

## Landing publicada

La URL provisional verificada es [onda-25v.pages.dev](https://onda-25v.pages.dev/). No hay un dominio propio. El `wrangler.toml` de este repositorio declara `name = "onda"` y `pages_build_output_dir = "site"`; el proyecto de Pages es Direct Upload. Un CI verde en `main` lo publica con `.github/workflows/deploy.yml`, con verificación y vuelta atrás automática; ver [`DEPLOY.md`](DEPLOY.md).

## Contribuir y licencia

Ver [`CONTRIBUTING.md`](CONTRIBUTING.md). Licencia Apache 2.0, ver [`LICENSE`](LICENSE).
