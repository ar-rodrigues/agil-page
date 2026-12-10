<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Publicar en Auditorías & Análisis (/analisis)

Si tu tarea es crear, corregir o retirar una publicación de análisis, **solo puedes modificar archivos dentro de `public/analisis/`**. No toques nada fuera de esa carpeta (código, estilos, `package.json`, configuración, `.github/`). Si crees que hace falta un cambio fuera, detente y pídeselo al responsable del sitio. Los cambios fuera de `public/analisis/` hacen fallar la revisión automática y no se podrán publicar.

Cada publicación es una carpeta `public/analisis/<slug>/`:

| Archivo | Obligatorio | Notas |
|---|---|---|
| `index.html` | sí | El informe completo. Se muestra tal cual dentro de la página; puede usar CDNs (ECharts, Chart.js, Tailwind). Máx. 5 MB. |
| `meta.json` | sí | `{ "title": "...", "date": "AAAA-MM-DD", "summary": "..." }`. `summary` y `"draft": true` son opcionales. No agregues otros campos. |
| `thumb.jpg` | sí | Miniatura (también `.png` o `.webp`), ~1200 px de ancho, máx. 1 MB. |
| otros | no | Imágenes, PDF o CSV que use el informe, con rutas relativas (`grafica1.png`, no `/grafica1.png`). Máx. 10 MB por archivo y 20 MB por carpeta. |

Reglas:
- `<slug>`: solo minúsculas, números y guiones, sin acentos (ej. `gasto-salud-2026`). Es la dirección: `/es/analisis/<slug>`.
- El informe debe ser autocontenido: nada de rutas absolutas a archivos locales (`C:\...`, `/home/...`).
- Para retirar una publicación sin borrarla, pon `"draft": true` en su `meta.json`.
- Antes de terminar, ejecuta `npm run analisis` y corrige cualquier error que muestre.
- Trabaja en una rama nueva y abre un Pull Request hacia `main`; no hagas push directo a `main`.

## Diseño del informe (para que se vea bien dentro del sitio)

El informe se muestra dentro de la página del sitio, en un marco de ~1300 px de ancho que crece a la altura del contenido, sobre fondo oscuro (#0a0a0a). Para que se vea bien:

- **Centrado y con ancho máximo**: el contenido principal debe ir centrado (`max-width: 1100–1200px; margin: 0 auto;`). Nada de columnas fijas pegadas a la izquierda.
- **Fondo de página completo**: define el color de fondo en `html, body` (no solo en una tarjeta), para que no queden franjas blancas o de otro color alrededor. Si el diseño es oscuro, usa un fondo oscuro en `body`.
- **Sin portadas de pantalla completa**: no uses `height: 100vh`, `min-height: 100vh` ni `min-h-screen` en portadas o cierres; dejan huecos enormes. Usa la altura del contenido con `padding` (para PDF, ponlo solo dentro de `@media print`).
- **Documento limpio**: el archivo empieza con `<!DOCTYPE html>`, con un solo `<html>`, `<head>` y `<body>`; nada antes del DOCTYPE.
- **Sin rutas de tu computadora**: nada de `file:///`, `C:\...` ni `/home/...`. Imágenes, PDF y CSV van dentro de la carpeta con ruta relativa; los enlaces externos, con URL pública.
- **Responsivo**: debe verse bien desde 360 px de ancho (celular) sin scroll horizontal. Tablas anchas dentro de un contenedor con `overflow-x: auto`.
