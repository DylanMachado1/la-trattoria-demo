# Demo web · La Trattoria

Demo comercial responsive para La Trattoria (Salto, Uruguay). Es un sitio estático: no necesita Node ni proceso de compilación.

## Ejecutar

Abrí `index.html` en un navegador o subí todos los archivos al directorio público de cualquier hosting estático. Para una vista local con servidor: `npx serve .`

## Editar antes de publicar

- `restaurantConfig.js`: datos de contacto, WhatsApp, mapas, Instagram, reputación y `demoMode`.
- `menuData.js`: los platos y precios de ejemplo. Todo debe ser sustituido por el menú confirmado.
- `galleryData.js` y `reviewsData.js`: imágenes y testimonios de muestra.

Mientras `whatsappNumber`, teléfono, dirección, horarios, enlaces externos y mapas estén vacíos, la interfaz muestra avisos de demo y no inventa información. Antes de publicar, reemplazá `https://example.com/` en `index.html`, `robots.txt` y `sitemap.xml` por el dominio final.

## Entrega y SEO

Incluye metadatos básicos, HTML semántico, imágenes lazy-load, navegación móvil, lightbox, filtros, carrito demostrativo, reserva/pedido por WhatsApp cuando se configure, `robots.txt`, `sitemap.xml` y Schema.org sin datos no confirmados. Antes del lanzamiento, sustituí las imágenes de referencia por fotografía propia optimizada.
