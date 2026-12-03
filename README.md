# Portfolio de Eynor

Portfolio personal construido con React, Vite y CSS nativo.

## Desarrollo

```sh
pnpm install
pnpm dev
```

## Estructura

- `src/model`: contenido de proyectos, herramientas, agentes y certificaciones.
- `src/intents`: acciones e intenciones de usuario (MVI).
- `src/ui`: componentes y composición de vistas por sección.
- `src/styles`: estilos globales y estilos de secciones.
- `src/assets`: recursos visuales locales.

Los proyectos se editan en `src/model/projects.js`.

## GitHub Pages

El despliegue se construye automáticamente desde la rama `main`. En **Settings → Pages**, selecciona **GitHub Actions** como origen. Vite usa la ruta base `/Porfile/` para el sitio del repositorio.
