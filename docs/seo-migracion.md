# Revisión antes de publicar · SEO 2027

## Qué cambia
- 17 URLs indexables y 4 páginas adicionales (3 legales noindex y 404 real).
- HTML real sin ejecución de JavaScript, 7 páginas de servicios y contenido propio.
- Canonical, título, descripción, Open Graph y breadcrumbs específicos.
- Sitemap XML generado desde la estructura real y robots.txt servido como texto.
- Datos estructurados de organización, profesional y servicios. Sin dirección, coordenadas, horarios ni teléfono ficticios. El perfil de negocio en Google se configurará con datos reales.
- Imágenes originales conservadas; variantes WebP y srcset, fuentes locales, carga diferida y dimensiones reservadas.
- Botones WhatsApp con prefijo español, enlaces telefónicos y email, navegación móvil y FAQ nativas.
- Conserva tres revistas, testimonios originales, biografía, formación y precios del duelo. Añade tres borradores de artículos originales para la revisión de Ili.
- No se ejecutan Analytics, scripts de seguimiento ni cookies de marketing. Hay borradores de aviso/privacidad que requieren validación de la titular antes de producción, sin reproducir datos identificativos personales del código antiguo. La página de cookies refleja la versión sin rastreadores.

## Revisión necesaria por parte de Ili antes de producción
- Confirmar que los siete servicios y modalidades descritos siguen en vigor, las condiciones de alojamiento/guardería, el ámbito territorial y el apoyo en medicación/transporte, con las autorizaciones y condiciones aplicables.
- Confirmar precios, packs y modalidad de las sesiones de duelo (no se anuncia online sin confirmación).
- Validar textos de las tres nuevas guías y su publicación bajo la marca.
- Confirmar actualización de testimonios y permiso para imágenes, testimonios y diplomas; también revisar los datos personales ya presentes en los archivos legales antiguos del repositorio público. La nueva web no reproduce esos datos en páginas HTML. Completar el aviso y la privacidad con la información que proceda tras verificarlo. No se ha realizado una revisión jurídica.
- Revisar contactos, correo, perfiles sociales y enlaces a Heyzine.
- Se omiten las cifras antiguas de animales atendidos, porcentaje de repetición y años de experiencia hasta que Ili las confirme. El formulario previo de newsletter era un flujo de email manual; ahora se explica correctamente como solicitud de novedades, no una suscripción automática.
- No se han contratado herramientas ni creado cuentas de Google. No se garantiza primera posición ni indexación inmediata.

## Actualización de revisión legal (29/12/2026)
- La titularidad, los datos fiscales reutilizados y el domicilio profesional han sido confirmados por Raúl; no se muestran datos identificativos fuera del aviso legal.
- Las tarifas de duelo son precios finales; el contacto se gestiona por WhatsApp y correo.
- Política de privacidad ampliada (finalidades, bases, conservación, proveedores, derechos y transferencias), aviso legal y cookies revisados como borradores.
- Confirmar la autorización/inscripción aplicable a guardería y alojamiento y validar las prácticas reales de tratamiento y contratos de proveedores (incluidas las garantías de transferencias). Los datos fiscales y el domicilio se incorporan mediante variables privadas de Vercel: `ILI_LEGAL_NIF`, `ILI_LEGAL_ADDRESS` y, si procede, `ILI_LEGAL_REGISTRATION`. Activar `ILI_LEGAL_REVIEWED=true` únicamente tras el visto bueno final. No guardar datos identificativos en GitHub.

## Checklist Vercel
1. Abrir la Preview de la rama seo-2027. Comprobar escritorio, móvil, enlaces y archivos generados. Revisar que el entorno Preview tiene noindex.
2. Confirmar configuración del proyecto: Astro, Node >=22.12, npm ci, build npm run build, salida dist. La rama de producción sigue siendo main.
3. Tras aprobación explícita, merge y verificar que producción sirve HTML incluido en el código fuente; comprobar /robots.txt, /sitemap.xml y una URL inexistente (404). Comprobar versión con/sin www y HTTPS, redirecciones canónicas y CSP. Probar WhatsApp y correo sin enviar datos no solicitados.
4. Si hay problemas, revertir el despliegue o el merge; no borrar el dominio ni el proyecto existente.

## Google y seguimiento
1. Crear o usar una cuenta de Google del negocio.
2. Verificar propiedad de dominio en Google Search Console mediante TXT en DNS. Enviar https://www.iliasistentadeanimales.es/sitemap.xml e inspeccionar portada y URLs prioritarias. Revisar cobertura e impresiones.
3. Crear y verificar Perfil de Empresa solo si cumple requisitos; indicar la zona real de servicio y no inventar una dirección pública. Solicitar reseñas genuinas sin incentivos.
4. Opcional: configurar Bing Webmaster Tools. Analytics solo tras configurar una medición y consentimiento adecuados.
5. Cada mes: impresiones y clics, consultas de marca/no marca, páginas indexadas, errores, clics/contactos reales. Priorizar búsquedas relevantes por servicio/ubicación.

## Pruebas automáticas
`npm run build` comprueba cada página, títulos y descripciones únicos, canonicals, un H1, contenido HTML, imágenes y enlaces internos, JSON-LD parseable, formatos de WhatsApp, robots.txt y coherencia del sitemap.
