# Observatorio de Transparencia — AGIL Solutions

Este documento describe la arquitectura, integración y operación del **Observatorio de Transparencia** dentro del sitio web de AGIL (`consulting-page`).

---

## 1. Visión General

El Observatorio es el módulo del portal de AGIL destinado a investigaciones públicas abiertas de auditoría forense, trazabilidad presupuestal e inteligencia de datos gubernamentales.

- **Investigación activa inicial**: *¿A dónde va el dinero del INE? (2020–2026)* — Auditoría interactiva sobre $27,820 MDP ejercidos, más de 125,000 contratos públicos, financiamiento a partidos políticos, tabulador salarial de 2,536 cargos y análisis de viáticos.
- **Repositorio de datos y pipelines de auditoría**: [https://github.com/ar-rodrigues/ine-transparencia-2020-2026](https://github.com/ar-rodrigues/ine-transparencia-2020-2026)

---

## 2. Arquitectura de Rutas y Componentes

### 2.1 Enrutamiento (`app/[locale]/`)
1. **Inicio (`app/[locale]/page.tsx`)**:
   - Incluye `<ObservatorySection />` entre las secciones de Proceso y Contacto.
   - Presenta un extracto de alto nivel con métricas clave (79.3% en personal/partidos, 98.7% adjudicación directa, 2,536 puestos).
   - Botón de acción principal: *"Explorar tablero interactivo"*.
2. **Catálogo del Observatorio (`app/[locale]/observatorio/page.tsx`)**:
   - Página dedicada con listado de investigaciones activas y próximas investigaciones sectoriales.
   - Enlace directo al código abierto y datos en GitHub.
3. **Ruta directa del tablero (`app/[locale]/observatorio/ine/page.tsx`)**:
   - Vista a pantalla completa (`100vw`, `100vh`) sin cabeceras redundantes ni doble scrollbar.
   - Dispone de un botón flotante minimalista (`✕ Cerrar`) para volver al catálogo.

### 2.2 Componente Modal (`components/observatory/ObservatoryModal.tsx`)
- **Apertura fluida**: Despliega un overlay a pantalla completa con animación suave de opacidad y escala (`cubic-bezier(0.16, 1, 0.3, 1)`).
- **Cero doble scrollbar**: Bloquea el scroll tanto en `document.documentElement` como en `document.body`, evitando cualquier salto o scrollbar secundario.
- **Comunicación bidireccional (PostMessage)**:
  - Al presionar <kbd>ESC</kbd> en la ventana padre, se cierra el modal.
  - Al presionar <kbd>ESC</kbd> dentro del `<iframe>` del tablero (donde el foco del teclado pertenece al iframe), `app.js` envía un evento `AGIL_CLOSE_MODAL` a la ventana padre, cerrando la visualización con elegancia.
- **Estilo del disparador**: Respeta la identidad de marca del botón *"Diagnóstico"* (`border-radius: 999px`, fondo dorado, borde sutil dorado `rgba(201, 168, 76, 0.45)` y tipografía Inter semibold).

---

## 3. Alojamiento de Archivos Estáticos (`public/tableros/ine/`)

El tablero interactivo se aloja de forma estática y desacoplada dentro de `public/tableros/ine/`:

```
public/tableros/ine/
├── index.html                 # Estructura HTML con Parallax y Scrollytelling de 9 pasos
├── app.js                     # Motor interactivo ECharts, filtros, paginación, modales y postMessage
├── styles.css                 # Estilos oscuros luxury (#080808, dorados, scrollbars finos)
├── mexico.geojson             # GeoJSON optimizado de la República Mexicana para el mapa coroplético
├── catalogo_descargas_b2.json # Manifiesto con URLs presignadas para descarga de datos procesados
└── datos_b2/                  # Capa de datos agregados (JSON) para consultas locales instantáneas
    └── 03_datos_agregados/
        ├── contrataciones/
        ├── financiamiento_partidos/
        ├── personal_y_nomina/
        ├── presupuesto/
        ├── publicidad_oficial/
        ├── resumen_ejecutivo/
        └── viaticos/
```

---

## 4. Internacionalización (i18n)

Los textos del observatorio están completamente tipados y sincronizados en los archivos de traducción:
- `messages/es.json` (`landing.observatory` y enlaces de navegación).
- `messages/en.json` (`landing.observatory` en inglés británico/americano neutro).

---

## 5. Scrollbar Unificado

En `app/globals.css`, el scrollbar de todo el sitio web de AGIL fue unificado con el estilo de lujo del observatorio:
- Ancho: `8px`.
- Fondo / pista: `#0a0a0a`.
- Deslizador: `rgba(201, 168, 76, 0.35)` con hover a `0.70`.
- Soporte para Firefox: `scrollbar-width: thin` y `scrollbar-color`.

---

## 6. Procedimiento para Agregar Nuevos Tableros en el Futuro

1. Colocar los archivos estáticos del nuevo especial en `public/tableros/<nombre_especial>/`.
2. Asegurar que el script del nuevo especial emita el evento `AGIL_CLOSE_MODAL` al presionar <kbd>ESC</kbd> cuando esté incrustado:
   ```javascript
   window.addEventListener("keydown", (e) => {
     if (e.key === "Escape" && window.parent && window.parent !== window) {
       window.parent.postMessage({ type: "AGIL_CLOSE_MODAL" }, "*");
     }
   });
   ```
3. Agregar la tarjeta correspondiente en `app/[locale]/observatorio/page.tsx` usando el componente:
   ```tsx
   <ObservatoryModal
     buttonText="Abrir tablero interactivo"
     src="/tableros/<nombre_especial>/index.html"
     className={styles.obsPrimaryBtn}
   />
   ```
4. Actualizar las cadenas correspondientes en `messages/es.json` y `messages/en.json`.
