[English](README.md) | Español

# Onda Landing

**Your own personal broker.** (*Tu broker personal.*) Este repositorio es la landing pública de Onda, un agente inversor en lenguaje natural que compra acciones y ETFs tokenizados (xStocks) desde una wallet cripto detrás de una compuerta de confirmación. Es una sola página estática (`site/index.html` y capturas en `site/assets/`), publicada en Cloudflare Pages como el proyecto **`onda`**. Sin build, sin dependencias, sin secretos.

**Versión 0.1.0** · App en vivo a la que enlaza: https://onda.wonderfulsky-b50ff12c.eastus.azurecontainerapps.io/ · Demo interna, **solo ejecución paper** (`EXECUTION_ENABLED=false`).

## Cómo se relacionan los tres repositorios

Onda vivía en un monorepo (`meschinidino/agent-trading`, último commit `6c38979`, v0.13.1); ahora son tres repositorios con la historia de cada ruta movida:

| Repositorio | Qué contiene | Versión |
| --- | --- | --- |
| [`ondagent/api`](https://github.com/ondagent/api) | Backend Go, API Node de rollback, Dockerfiles, deploy, specs y el contrato versionado | 0.13.1 |
| [`ondagent/web`](https://github.com/ondagent/web) | Cliente web (la app de la que salen las capturas de la landing) | 0.13.1 |
| [`ondagent/landing`](https://github.com/ondagent/landing) (este) | Esta página estática y su config de Cloudflare Pages | 0.1.0 |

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

Verifica el titular, que existan todos los assets referenciados, que los anchors resuelvan, que la página no cargue scripts externos y que `wrangler.toml` siga publicando `site/` como proyecto `onda`. El CI (`.github/workflows/ci.yml`) lo corre en cada pull request y push a `main`. Alcanza con Node 24+; no hay nada que instalar.

## Deploy (Cloudflare Pages, proyecto `onda`)

> **Todavía no se ejecuta desde este repositorio.** Producción sigue desplegando desde el monorepo original hasta que el dueño del proyecto diga otra cosa. Estos son los pasos que aplicarán desde acá.

```bash
npx wrangler login                                   # solo el dueño de la cuenta: abre el navegador
npx wrangler pages deploy site --project-name onda   # desde la raíz de este repositorio
```

El primer deploy crea el proyecto `onda` si todavía no existe e imprime `https://onda.pages.dev`; los siguientes lo reutilizan. `wrangler.toml` declara `name = "onda"` y `pages_build_output_dir = "site"`. Sin comando de build, sin variables de entorno, sin secretos. Alternativa sin CLI: dashboard de Pages, Create, Upload assets, subir la carpeta `site/`. Para pasar a integración con Git, conectá este repo en el dashboard con directorio de salida `site` y comando de build vacío. El rollback es elegir el deployment anterior en el dashboard de Pages.

## Contribuir y licencia

Ver [`CONTRIBUTING.md`](CONTRIBUTING.md). Licencia Apache 2.0, ver [`LICENSE`](LICENSE).
