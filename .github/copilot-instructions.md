# Ili · Guía de mantenimiento de la web multipágina

- Framework principal: Astro en modo estático; Vercel sirve el HTML generado en dist.
- Utilizar src/pages para rutas reales; no restablecer el antiguo router SPA ni una reescritura universal.
- Las páginas relevantes tienen title, descripción, H1 y canonical propios. Base.astro centraliza los metadatos y datos estructurados.
- No añadir nombres, direcciones, reseñas, tarifas, horarios, experiencia cuantitativa, servicios o ubicaciones no verificados.
- Mantener la identidad, las fotos originales y el contacto centralizado en constants/contact.ts y src/data/site.ts.
- No introducir scripts de analítica ni cookies opcionales sin consentimiento y revisión de privacidad.
- No publicar datos de ejemplo en JSON-LD. El marcado Organization y Service evita inventar una sede física y no promete resultados enriquecidos.
- Nuevas rutas indexables: actualizar src/pages/sitemap.xml.ts y las pruebas (o derivar las rutas de los módulos de datos). Las páginas legales y 404 permanecen fuera del sitemap.
- Enlaces internos con rutas absolutas desde raíz, sin fragmentos como sustituto de páginas.
- Conservar los assets originales en public/imagenes; el script optimize-images genera variantes optimizadas.
- Respetar accesibilidad: encabezados, alt, foco visible, navegación sin JS, contraste y preferencias de movimiento.
- Ejecutar npm ci y npm run build antes de proponer cambios. No hacer merge a main sin aprobación.
