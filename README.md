# Inmobiliaria Valencia — Web académica

Sitio multipágina con propiedades, obra nueva, tienda (carrito y pago de prueba), contacto con mapa, minijuego, páginas legales y banner de cookies.

## Cómo verla en local

1. Descarga el ZIP del repositorio.
2. Abre `index.html` en el navegador.

## Despliegue con Cloudflare Pages (rúbrica conectividad)

1. Entra en [Cloudflare Pages](https://pages.cloudflare.com/).
2. Conecta el repositorio de GitHub: `jlarasanchez270-bit/inmobiliaria-web`.
3. Configuración:
   - Framework preset: **None**
   - Build command: *(vacío)*
   - Output directory: `/` o déjalo vacío (sitio estático en la raíz)
4. Deploy. Obtendrás una URL pública tipo `https://inmobiliaria-web.pages.dev`.
5. Cada `git push` a `main` actualiza la web automáticamente.

## Enlace del repositorio

https://github.com/jlarasanchez270-bit/inmobiliaria-web

## Cumplimiento orientativo de rúbrica

- Tienda con carrito, pago modo prueba y confirmación de pedido
- Contacto: validación, antispam (honeypot), mensaje de confirmación, datos y mapa
- Minijuego jugable en móvil con instrucciones
- Aviso legal, privacidad, cookies + banner aceptar/rechazar
- Casilla de privacidad y condiciones de venta
- Responsive, coherencia visual, favicon
- SEO básico (title + description, un H1)
- Código en GitHub listo para conectar a Cloudflare Pages
