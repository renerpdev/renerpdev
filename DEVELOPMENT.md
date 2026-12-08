# RENERPDEV

Portafolio profesional de René Ricardo Pérez. Astro genera las páginas en español e inglés y sus respectivos currículums en HTML estático. Tailwind define la base visual, GSAP y Lenis acompañan el desplazamiento y Three.js renderiza la escena de portada.

## Vista local

Usá Node 22.23.5 y Corepack. Desde esta carpeta, ejecutá:

```sh
nvm use
corepack pnpm install
corepack pnpm dev --host 127.0.0.1 --port 4322
```

Abrí [el portafolio local](http://127.0.0.1:4322/). El currículum en `/curriculum/` es imprimible y se puede guardar como PDF desde el navegador.

## Compilación

```sh
corepack pnpm check
corepack pnpm build
```

El resultado queda en `dist/` y se puede servir desde la raíz de un hosting estático. El contenido se mantiene en `src/data/portfolio.ts` y las etiquetas en `src/data/copy.ts`. El perfil y las recomendaciones se tomaron del portafolio anterior. Los registros de Datys y Caminalta UG se cotejaron con la captura de LinkedIn y el historial de Git. La lista de proyectos incluye el sitio de RENERPDEV y Forma Editor. Las ilustraciones de Garage Booking y TUSSIS se hicieron para este sitio.

La compilación usa archivos locales. La escena 3D se carga cuando su zona se vuelve visible y el navegador permite movimiento. Con movimiento reducido o sin WebGL, la portada muestra un fotograma de la misma escena.

## Producción

Cloudflare Workers Builds compila la rama `main` de `renerpdev/renerpdev` con `corepack pnpm check && corepack pnpm build`. El comando `corepack pnpm run deploy` publica `dist/` en el Worker `renerpdev-portfolio` con `wrangler.jsonc`.

La regla de Cloudflare redirige `www.renerp.dev`, `portfolio.renerp.dev` y las solicitudes HTTP de `renerp.dev` a `https://renerp.dev` conservando ruta y consulta. Ambos alias usan registros A con proxy de Cloudflare. El dominio personalizado del Worker es `renerp.dev`.
