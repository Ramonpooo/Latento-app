# Notas de desarrollo · Latento app

Estado al **5 de diciembre de 2026**. Para retomar el trabajo en la próxima sesión.

## Decisiones tomadas

- **Objetivo**: app web de entrenamiento **autónomo**, para usar en casa, en línea.
  Primer usuario de prueba: Ramón. Después, adultos. Más adelante: panel de seguimiento para el guía.
- **Datos**: solo en local (IndexedDB + exportar/importar JSON). La gestión segura en servidor vendrá después.
- **Primera meta**: una **sesión completa mínima**.
- **Público inicial**: adultos.
- **App separada** del sitio `sitio-web/`, pero muy bien enlazada con Latento.
- **Stack**: Svelte 5 + Vite + TypeScript; SVG para las animaciones; Canvas 2D para los juegos
  (PixiJS si hace falta); `performance.now()` para los tiempos; PWA en GitHub Pages (repo por crear).
- **Estética**: minimalista pero cuidada, con la paleta del sitio de Latento (`src/app.css`).
  Ramón enviará material visual más adelante.
- **Laterespiración**: estilo elegido = **Burbuja**. Patrones disponibles: 4·6, 5·5, suspiro cíclico.
  Sonido suave opcional (desactivado por defecto).

## Lo que existe

- `src/lib/respiracion/`: motor de patrones, sonido y estilos (Burbuja, Loto, Ondas), y el componente `Respiracion.svelte`.
- `src/App.svelte`: página de prototipo para comparar estilos.
- Fundamentos teóricos: `../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.pdf`.

## Cómo se trabajará a partir de ahora

**Ramón define los ejercicios y sus características.** Claude los programa tal como se los pidan,
sin proponer diseños propios salvo que se le pregunte.

## Pendiente

- Especificaciones de los ejercicios (las dará Ramón).
- Estructura de la sesión: meteo personal → respiración → ejercicios → bisagra → cierre
  (solo idea general, sin cerrar).
- Persistencia local de resultados y exportación.
- Repositorio Git y despliegue en GitHub Pages.
- Abrir la app: hace falta `npm run dev` (abrir `index.html` con doble clic da una página en blanco).
  Opción pendiente: compilar en un solo archivo HTML para que funcione con doble clic.
