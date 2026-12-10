---
description: Publicar un nuevo análisis en /analisis a partir de un archivo HTML
---

1. Pide al usuario: el archivo HTML del informe, el título, la fecha (AAAA-MM-DD, por defecto hoy), un resumen corto opcional y la imagen de miniatura.
2. Crea una rama nueva desde `main` llamada `analisis/<slug>`.
3. Elige un `<slug>` a partir del título: minúsculas, sin acentos, palabras separadas por guiones (ej. `gasto-salud-2026`). Verifica que no exista ya `public/analisis/<slug>/`.
4. Crea `public/analisis/<slug>/` con:
   - `index.html`: el informe sin cambios de contenido. Si referencia imágenes u otros archivos locales, cópialos a la misma carpeta y usa rutas relativas.
   - `thumb.jpg` (o `.png`/`.webp`): la miniatura, ~1200 px de ancho y menos de 1 MB.
   - `meta.json`: `{ "title": "...", "date": "AAAA-MM-DD", "summary": "..." }`.
5. Revisa el `index.html` contra las reglas de "Diseño del informe" de `AGENTS.md` (centrado, fondo en `html, body`, sin `100vh`, sin rutas locales, responsivo) y ajústalo si hace falta, sin cambiar el contenido.
6. No modifiques nada fuera de `public/analisis/`.
7. Ejecuta `npm run analisis` y corrige los errores que aparezcan.
8. Ejecuta `npm run dev` y revisa `http://localhost:3000/es/analisis` y `http://localhost:3000/es/analisis/<slug>`.
9. Haz commit, sube la rama y abre un Pull Request hacia `main` con el título de la publicación. Espera a que pase la revisión automática "validar" y revisa el enlace de vista previa de Vercel antes de hacer merge.
