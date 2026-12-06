# Notas de desarrollo · Latento app

Estado al **6 de diciembre de 2026**. Para retomar el trabajo en la próxima sesión.

## Decisiones tomadas

- **Objetivo**: app web de entrenamiento **autónomo**, para usar en casa, en línea.
  Primer usuario de prueba: Ramón. Después, adultos. Más adelante: panel de seguimiento para el guía.
- **Datos**: solo en local (IndexedDB + exportar/importar JSON). La gestión segura en servidor vendrá después.
- ~~Primera meta: sesión completa mínima~~ → **aparcada** (6 dic). Nueva meta: **menú de ejercicios**,
  luego desarrollar a fondo la respiración y un primer ejercicio.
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
- **Menú de ejercicios** (6 dic): Laterespiración en un rectángulo grande arriba ("Te sugerimos empezar aquí"),
  debajo cuadros con espacio para imagen (vacío por ahora). Los ejercicios no programados llevan a "en construcción".
- **00 · Lectura v1** (6 dic, especificación de Ramón): fondo negro, texto blanco en una línea que cambia a intervalos
  regulares; ajustables palabras por línea (1–10) y velocidad (50–1000 ppm), también durante la lectura;
  velocidad medida en ppm discreta en la esquina; cuestionario de 10 preguntas y resultado.
  Su texto de prueba (el faro) es ahora el d1-l2 del banco. **Más adelante**: calcular el nivel lector y sugerir una velocidad/complejidad cómoda y otra retadora.
- **00 · Lectura a tu ritmo** (6 dic, especificación de Ramón): gemelo del anterior; el lector pasa a la línea
  siguiente con un clic (o espacio). Mismas preguntas. Se mide su velocidad real en ppm.
- **Banco de textos** (6 dic, luz verde de Ramón para que Claude los escriba): 16 historias inventadas,
  4 dificultades × 4 longitudes (≈200/400/600/1000 palabras), 10 preguntas cada una. Las preguntas de los
  niveles 3–4 incluyen causa e inferencia. Las opciones se mezclan en cada intento.
- `src/lib/respiracion/PantallaRespiracion.svelte`: prototipo para comparar estilos (se abre desde el menú).
- Fundamentos teóricos: `../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.pdf`.

## Cómo se trabajará a partir de ahora

**Ramón define los ejercicios y sus características.** Claude los programa tal como se los pidan,
sin proponer diseños propios salvo que se le pregunte.

## Pendiente

- Especificaciones de los ejercicios (las dará Ramón).
- Imágenes de cada ejercicio (espacio ya reservado en el menú).
- Desarrollar a fondo Laterespiración.
- Lectura: revisar los textos del banco con Ramón; después, calcular el nivel lector y sugerir
  velocidad/complejidad cómoda y retadora (necesita guardar resultados).
- (Aparcado) Estructura de la sesión: meteo personal → respiración → ejercicios → bisagra → cierre
  (solo idea general, sin cerrar).
- Persistencia local de resultados y exportación.
- Repositorio Git y despliegue en GitHub Pages.
- Abrir la app: hace falta `npm run dev` (abrir `index.html` con doble clic da una página en blanco).
  Opción pendiente: compilar en un solo archivo HTML para que funcione con doble clic.
