# Auditorías & Análisis

Cada carpeta aquí es una publicación que aparece en `/es/analisis`.

```
public/analisis/<slug>/
├── index.html   # el informe, se muestra tal cual (obligatorio)
├── meta.json    # título, fecha y resumen (obligatorio)
├── thumb.jpg    # miniatura ~1200 px, máx. 1 MB (obligatorio; también .png/.webp)
└── ...          # imágenes, PDF, CSV que use el informe (opcional)
```

`meta.json`:

```json
{
  "title": "¿Dónde quedó cada peso en la Secretaría de Salud?",
  "date": "2026-12-10",
  "summary": "Resumen de una o dos frases para la tarjeta (opcional)."
}
```

- `<slug>`: minúsculas, números y guiones (`gasto-salud-2026`). Es la URL: `/es/analisis/gasto-salud-2026`.
- Para ocultar una publicación sin borrarla: `"draft": true`. (El HTML sigue accesible por su ruta directa; bórralo si debe dejar de existir.)
- Revisa todo con `npm run analisis` antes de subir.
- Publica con un Pull Request hacia `main`. Solo se aceptan cambios dentro de esta carpeta.

Límites: `index.html` 5 MB · miniatura 1 MB · 10 MB por archivo · 20 MB por carpeta.
