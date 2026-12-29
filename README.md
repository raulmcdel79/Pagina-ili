# Ili · Asistencia a tutores de animales domésticos

Sitio público multipágina de Ili. Generado en HTML estático con Astro para Vercel. No utiliza un router SPA ni necesita JavaScript para navegar, leer contenidos o abrir preguntas frecuentes.

## Desarrollo
- Node.js ≥ 22.12; npm 9.6.5 o superior.
- `npm ci`
- `npm run dev` genera variantes WebP y abre el servidor local.
- `npm run build` genera las páginas en `dist/` y ejecuta verificaciones SEO.
- `npm run preview` sirve el resultado de la compilación.

## Dónde editar
- `src/data/services.ts`: servicios, necesidades, contenidos y FAQ.
- `src/data/editorial.ts`: testimonios, revista y artículos.
- `src/data/site.ts` y `constants/contact.ts`: identidad, contacto y enlaces reales.
- `src/pages/`: rutas HTML de la web. Los enlaces no dependen de JavaScript.
- `src/layouts/Base.astro`: cabecera, pie y metadatos por página.
- `src/styles/global.css`: diseño, paleta y adaptación móvil.
- `public/imagenes/`: originales; no se modifican. Las variantes `public/opt/` se generan durante el build.
- Los componentes React de la antigua SPA que siguen en la raíz son históricos y no se montan en producción. Las páginas legales de la fase informativa no muestran identificadores fiscales ni domicilio. Los diplomas ya publicados se conservan.

## Publicación
La fase informativa es el modo predeterminado: mantiene las páginas de las propuestas, la revista, los artículos y la información de contacto editorial. No muestra precios ni datos fiscales y no contiene un sistema para contratar o pagar. Incluye un enlace general de contacto por WhatsApp, sin mensaje de reserva preconfigurado.

La activación comercial requiere completar y revisar previamente la situación fiscal y administrativa, y configurar en el entorno privado de producción `ILI_COMMERCIAL_ENABLED=true`, `ILI_LEGAL_REVIEWED=true`, `ILI_LEGAL_NIF`, `ILI_LEGAL_ADDRESS` e `ILI_LEGAL_REGISTRATION`. Los datos fiscales de configuración no se incorporan al repositorio público. La compilación impide una activación incompleta. Revisar también los textos legales antes del cambio.

Mantener la rama de producción `main` hasta revisar la propuesta y su Preview en Vercel. La configuración de Vercel genera `dist` con URLs limpias, sin fallback SPA. No requiere claves de Gemini, API, ni servicios de Google.

Antes del merge, consultar [plan de migración SEO](docs/seo-migracion.md). Las páginas no legales están incluidas en el sitemap de producción; las páginas legales y el error 404 son noindex. En un build con VERCEL_ENV=preview todas las páginas llevan noindex.
