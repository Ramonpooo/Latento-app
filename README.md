# Latento · App de entrenamiento

Aplicación web de entrenamiento autónomo del programa Latento (refuerzo cognitivo).
Fundamentos: `../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.pdf`.

Stack: Svelte 5 + Vite + TypeScript. Datos solo en local (por ahora).

```bash
npm install      # una vez
npm run dev      # desarrollo: abre http://localhost:5173
npm run build    # versión estática en dist/
npm run check    # verificación de tipos
```

## Estructura

- `src/App.svelte` — navegación por hash: `#/` menú, `#/respiracion`, `#/guia`, `#/libreta`, `#/libreta/ejercicios`, `#/ejercicio/<id>`
- `src/lib/ejercicios.ts` — **catálogo del menú**: nombre, imagen, capacidades que trabaja y si está disponible.
  También define las capacidades (`CAPACIDADES`: nombre, leyenda, icono): las cuatro latencias y la memoria
  de trabajo. Son etiquetas, no ejercicios.
  Para añadir o quitar un ejercicio, editar solo esta lista.
- `src/lib/Etiquetas.svelte` — iconos de las capacidades de un ejercicio (con o sin nombre)
- `src/lib/menu/Menu.svelte` — menú: Laterespiración y Tu libreta destacadas arriba + leyenda de capacidades + cuadrícula de ejercicios
- `src/lib/pantallas/` — `EnConstruccion.svelte` (ejercicios aún no programados), `Volver.svelte`
- `src/lib/lectura/` — 00 · Lectura, en dos modos (mismo componente, prop `modo`)
  - `PantallaLectura.svelte`: ajustes → lectura en pantalla negra, una línea → cuestionario → resultado.
    `modo="fijo"` (Lectura a velocidad impuesta): la línea cambia sola a intervalos regulares (50–1000 ppm).
    `modo="libre"` (Lectura a tu ritmo): el lector pasa de línea con clic / espacio; se mide su velocidad.
  - `motor.ts`: límites (1–10 palabras por línea, 50–1000 ppm), intervalo por línea, tamaño de letra fijo
  - `SelectorTexto.svelte`: elegir dificultad (1–4) × longitud (1–4)
  - `Cuestionario.svelte`: una pregunta por pantalla, opciones mezcladas en cada intento, corrección al final
  - `textos/`: **banco de 16 textos inventados** (`d<dificultad>-l<longitud>.ts`), 10 preguntas cada uno.
    Criterios de dificultad y longitudes objetivo en `textos/index.ts`.
- `src/lib/schulte/` — Tabla de Schulte y Tabla de Schulte alternante (mismo componente, prop `modo`)
  - `motor.ts`: **los 4 niveles de cada ejercicio** (`NIVELES`), secuencias y colocación de las fichas
  - `PantallaSchulte.svelte`: ajustes → instrucción → tabla → resultado (el tiempo solo se ve al final)
- `src/lib/memoria/` — Memoria de números y Memoria de patrones (una sola realización por vez)
  - `motor.ts`: límites de los ajustes (cifras, tiempos, esperas), número al azar y corrección
  - `PantallaMemoria.svelte`: ajustes → número → espera → respuesta → resultado
  - `PantallaPatrones.svelte`: lo mismo, con cuadrados encendidos en una malla · `reloj.ts`: esperas medidas en fotogramas
- `src/lib/sart/` — Todos menos el 3 (tarea SART: tocar con cada dígito, menos con uno)
  - `motor.ts`: límites de los ajustes, secuencia de dígitos, atribución de los toques y resumen
  - `PantallaSart.svelte`: ajustes → sesión → resultado · `Grafica.svelte`: tiempo de respuesta con los errores marcados
- `src/lib/stroop/` — Color o palabra (tarea Stroop): `motor.ts` (colores, sesión, coste de interferencia) y `PantallaStroop.svelte`
- `src/lib/nback/` — Pasos atrás (tarea N-Back, de posición, de letra o doble): `motor.ts` y `PantallaNBack.svelte`
- `src/lib/cocina/` — La cocina: retirar cada plato en su punto, sazonarlo y retener una receta (una realización por vez)
  - `motor.ts`: límites de los ajustes, tiempos de los platos y estado de los fogones
  - `Sarten.svelte`: la figura · `sonido.ts`: chisporroteo de ambiente
  - `recetas.ts`: **las 15 recetas inventadas** (5 por cantidad de detalles, 10 preguntas cada una) · `voz.ts`: lectura en voz alta
  - `Ambiente.svelte`: la llegada a la cocina · `Ingrediente.svelte`: iconos de los frascos
  - `PantallaCocina.svelte`: ajustes → ambiente → cocina → preguntas → resultado por fogón
- `src/lib/respiracion/` — 0 · Laterespiración guiada
  - `guion.ts`: **el guion** (pasos 1–11 como línea de tiempo: instrucciones, 10 respiraciones con ojos abiertos,
    10 con ojos cerrados) y el ritmo ajustable de las ondas. Para cambiar textos o duraciones, editar aquí.
  - `PantallaRespiracion.svelte`: ajustes (ritmo con vista previa) → sesión guiada → pregunta 1–5 → ¿otra vez?
  - `Ondas.svelte`: la figura (anillos SVG; recibe `v` = llenado 0..1 y `t`)
  - `sonido.ts`: tono suave que sigue la respiración (ojos cerrados) y campanita final
- `src/lib/guia/` — Cómo entrenar: cuántos ejercicios hacer y cómo ajustarlos (`consejos.ts`: los textos)
- `src/lib/libreta/` — Tu libreta: plantillas para organizar el día, la semana o el mes (actividad de inicio, no ejercicio)
  - `plantillas.ts`: **las seis plantillas** (día, semana y mes × «ahora» y «ya pasó») y su versión en texto para copiar
  - `Hoja.svelte`: la plantilla dibujada como hoja · `PantallaLibreta.svelte`: elegir → copiar → invitación a llenarla
- Imágenes de los ejercicios: ponerlas en `public/` y escribir la ruta en `imagen` dentro de `ejercicios.ts`

## Publicación

https://ramonpooo.github.io/Latento-app/ — se publica sola en cada push a `main`
(`.github/workflows/pages.yml`: revisa tipos, compila y despliega en GitHub Pages).
Si una publicación falla, se ve en la pestaña **Actions** del repositorio.

Estado, decisiones y pendientes de desarrollo: [`NOTAS-DESARROLLO.md`](NOTAS-DESARROLLO.md).

## Mapa de proyectos de Ramón

> Este bloque es **igual en los tres repositorios** (página personal, sitio de Latento, app de Latento).
> Si cambia algo de la arquitectura, actualízalo en los tres.

| Proyecto | Qué es | Repositorio GitHub | Carpeta local | Dirección pública |
|---|---|---|---|---|
| **Página personal** | CV, apuntes, investigación, simulaciones, clases particulares | [`Ramonpooo/pagina-personal-ramon`](https://github.com/Ramonpooo/pagina-personal-ramon) | `~/Documentos/SecondBrain/Projects/pagina-personal-ramon` | https://ramonpooo.github.io/pagina-personal-ramon/ |
| **Latento · sitio web** | Espacio de autodescubrimiento sobre atención/TDAH, fundamentos, el programa | [`Ramonpooo/Latento`](https://github.com/Ramonpooo/Latento) | `~/Documentos/SecondBrain/Projects/TDCCP/sitio-web` | https://ramonpooo.github.io/Latento/ |
| **Latento · app** | App de entrenamiento autónomo (refuerzo cognitivo): Laterespiración, ejercicios… | [`Ramonpooo/Latento-app`](https://github.com/Ramonpooo/Latento-app) | `~/Documentos/SecondBrain/Projects/TDCCP/latento-app` | https://ramonpooo.github.io/Latento-app/ |
| Latento · documentos | Manifiesto, fundamentos en LaTeX, Latendario, notas de investigación | *(no está en git)* | `~/Documentos/SecondBrain/Projects/TDCCP/` (resto de carpetas) | — |

```
                 ramonpooo.github.io   (dominio de GitHub Pages de la cuenta Ramonpooo)
                 │   la raíz "/" da 404: no existe un repo "ramonpooo.github.io"
                 │
     ┌───────────┴────────────────┬────────────────────────────┐
     │                            │                            │
 /pagina-personal-ramon/      /Latento/                   /Latento-app/
 Página personal  ◄─────────► Sitio de Latento  ───────────►  App de Latento
 (HTML estático)   enlaces    (HTML estático)     enlaces     (Svelte + Vite)
                   cruzados                       (vuelta: por hacer)
```

### ¿Por qué parecen "la misma página"?

No lo son: son **repositorios independientes**. GitHub Pages publica cada repositorio de la
cuenta `Ramonpooo` en `https://ramonpooo.github.io/<nombre-del-repo>/`, así que todos comparten
el mismo dominio aunque no compartan código ni historial. Separarlos más adelante es sencillo:
basta con dar a un repo su propio dominio (archivo `CNAME` + DNS) y actualizar los enlaces
cruzados. Nada más depende de que vivan bajo el mismo dominio.

### Relaciones entre proyectos

- **Página personal → Latento**: enlace "Proyecto Latento" en el menú de todas las páginas
  y tarjeta en la portada (`index.html`, sección `#latento`).
- **Latento → página personal**: enlace en el pie de todas las páginas y en `proyecto.html` (equipo).
- **Latento → app**: enlace "Ejercicios" en el menú de todas las páginas y destacado en la portada.
- **App → Latento**: la app es independiente pero debe enlazar al sitio
  (enlace aún por hacer). Comparten paleta de colores (`sitio-web/assets/style.css` ↔ `latento-app/src/app.css`).
- **Fundamentos → sitio y app**: los documentos LaTeX de `TDCCP/ManifiestoYfundamentos/`
  son la fuente del contenido teórico de ambos.

### Si los enlaces cambian

Las direcciones están escritas a mano en el HTML. Para encontrarlas todas:
`grep -rn "ramonpooo.github.io" .` dentro de cada repositorio.
