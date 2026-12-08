# Trazo — estudio digital (sitio de ejemplo)

Landing de una página para un estudio digital ficticio. Está inspirada en las técnicas
de qxenith, pero tiene concepto, diseño y código propios.

**Concepto:** una línea de metro de cuatro colores recorre la página. Cada sección es
una estación que se enciende cuando la línea llega a ella con el scroll.

## Arrancar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start   # producción
```

## Stack

- **Next.js 16** (App Router) + **React 19** con React Compiler
- **Tailwind CSS v4** (tokens en `src/app/globals.css`)
- **GSAP 3** + ScrollTrigger + `@gsap/react` (`useGSAP` limpia las animaciones solo): todo lo ligado al scroll
- **Motion** (`motion/react`): interfaz, transiciones entre estados y gestos (detalle de proyectos)
- `simple-icons` para los logos de herramientas
- Fuentes con `next/font`: Bricolage Grotesque, Instrument Serif y Geist Mono

## Estructura

```
src/
  app/
    layout.tsx        metadata, fuentes, menú, estela de tinta
    page.tsx          orden de las secciones
    globals.css       paleta, rieles de la línea, estaciones, animaciones de entrada
  lib/
    site.ts           ← nombre, correo, URL, colores de las líneas y menú
    projects.ts       ← proyectos y su caso de estudio
    gsap.ts           registro de plugins de GSAP
    metro.ts          geometría de la línea (rutas a 45°, paralelas, esquinas redondeadas)
  components/
    hero/             persianas 3D con el titular repartido entre las lamas
    MetroLine.tsx     línea que se dibuja con el scroll y enciende estaciones
    Menu.tsx          píldora que se transforma en panel
    InkTrail.tsx      estela del ratón en <canvas>
    RevealObserver.tsx  aparición de elementos [data-reveal]
    sections/         Servicios, Manifiesto, Proyectos (túnel), Proceso, Herramientas, Contacto, Footer
```

## Técnicas principales

| Efecto | Cómo funciona |
|---|---|
| Persianas del hero | Cada lama pinta la composición completa y se desplaza `-i × 100%` para mostrar solo su franja. Un bucle de `gsap.ticker` lleva cada lama a su ángulo con un muelle y escribe el `transform` directamente, sin re-renders de React. Al hacer clic se lanza una onda desde el punto pulsado. |
| Línea de metro | Lee las posiciones reales de los elementos `[data-station]`, las une con tramos de 45° (`lib/metro.ts`) y anima `stroke-dashoffset`. La punta llega a cada estación justo cuando esta cruza el 62 % de la pantalla. |
| Detalle de proyecto | `<dialog>` nativo (foco, Escape y fondo inerte). La ilustración vuela desde la tarjeta hasta el panel con `animate()` de Motion (solo transformaciones) y vuelve al cerrar. No usamos `layoutId` porque las tarjetas viven en un carril que GSAP desplaza y fija. |
| Túnel de proyectos | ScrollTrigger con `pin` + `scrub` mueve el carril en horizontal, y `containerAnimation` inclina cada tarjeta. En móvil queda un carrusel nativo con scroll-snap. |
| Manifiesto | Las palabras pasan de opacidad 0,14 a 1 con un ScrollTrigger con `scrub`. |
| Menú | Timeline de GSAP que anima tamaño y `border-radius` desde la píldora hasta el panel. |

## Añadir una estación

Pon `<span data-station className="station at-rail" style={{"--c": color}} />` dentro
del contenedor que envuelve a `<MetroLine />` (en `page.tsx`). La línea la incluye sola,
en orden de aparición. `at-rail` / `at-rail-alt` eligen entre los dos rieles. La estación
se posiciona respecto al `.shell` más cercano, así que no la metas dentro de un elemento
`relative` ni con `transform`.

## Accesibilidad y rendimiento

- Todo el contenido está en el HTML desde el principio (bueno para SEO). Las animaciones solo lo acompañan.
- El hero tiene un `<h1>` real oculto visualmente; las lamas son `aria-hidden`.
- Con `prefers-reduced-motion` se desactivan el hover del hero, la estela, el túnel y la cinta de logos.
- Enlace "Saltar al contenido", foco gestionado en el menú y cierre con Escape.

## Personalizar

1. `src/lib/site.ts`: nombre, correo (ahora `hola@ejemplo.com`), URL y colores.
2. `sections/Projects.tsx`: proyectos reales. Cambia las ilustraciones de `ProjectArt.tsx` por imágenes con `next/image`.
3. Textos de cada sección en su archivo dentro de `sections/`.

## Motion AI Kit (gratis)

El proyecto incluye la skill `/motion` (`.claude/skills/motion`), el agente
`motion-reviewer` (`.claude/agents`) y el servidor MCP gratuito de Motion (`.mcp.json`).
Se activan al abrir Claude Code dentro de esta carpeta (la primera vez pide aprobar
el servidor MCP). Sirven para que el asistente consulte la documentación actual
de Motion antes de escribir animaciones.
