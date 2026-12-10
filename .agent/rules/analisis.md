---
trigger: always_on
---

# Límite de edición del repositorio

Este repositorio es el sitio web de AGIL. Quien trabaja aquí con Antigravity solo publica análisis.

- Modifica **únicamente** archivos dentro de `public/analisis/`. Nunca edites, crees ni borres archivos fuera de esa carpeta (código en `app/`, `components/`, `lib/`, `scripts/`, estilos, `package.json`, `package-lock.json`, `.github/`, `.agent/`, `AGENTS.md`).
- No instales dependencias ni cambies configuración.
- Si una tarea parece requerir cambios fuera de `public/analisis/`, detente y explica qué haría falta para que lo resuelva el responsable del sitio.
- Sigue el formato descrito en `AGENTS.md`, sección "Publicar en Auditorías & Análisis", y en `public/analisis/README.md`.
- Trabaja en una rama nueva y abre un Pull Request hacia `main`. Nunca hagas push directo a `main`.
- Al crear o corregir un `index.html`, cumple las reglas de "Diseño del informe" de `AGENTS.md`: contenido centrado con ancho máximo, fondo en `html, body`, sin portadas de `100vh`, sin rutas locales y responsivo.
