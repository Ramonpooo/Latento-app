# Notas de desarrollo · Latento app

Estado al **28 de diciembre de 2026**. Para retomar el trabajo en la próxima sesión.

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
- **Laterespiración** (6 dic, especificación de Ramón): solo el estilo **Ondas** (se quitaron Burbuja, Loto y los
  patrones 4·6 / 5·5 / suspiro). Sesión guiada por instrucciones: fosas nasales → aire que entra → aire que sale →
  aparecen las ondas → 10 respiraciones «Inhala · siente el aire que entra / Exhala · siente el aire que sale»
  mirando las ondas → «Cierra los ojos» y otras 10 guiadas por un tono suave, campanita al final →
  «¿Lograste mantenerte en las sensaciones o estuviste pensando?» (escala 1–5) → «¿Quieres volverlo a intentar?».
  Ritmo: lo marcan las ondas, ajustable antes de empezar (6–14 s por respiración, 10 por defecto), sin cifras;
  la frase del ajuste es «Respira a tu ritmo, cómodo. Elige el ritmo de tu respiración.».
  Encima de las ondas, centradas, aparecen una a una (una por respiración, en bucle):
  «Mantente atento.» «Tranquilo.» «Muy atento.» «Muy tranquilo.»

- **Latencias como etiquetas** (28 dic, decisión de Ramón): focalizada, sostenida, alternante y dividida dejan de ser
  ejercicios del menú; son etiquetas con icono de los ejercicios reales. El menú muestra los cuatro iconos con una
  pequeña leyenda. Los dos ejercicios de lectura trabajan focalizada + sostenida; Laterespiración, sostenida. «Lectura» pasa a llamarse
  **«Lectura a velocidad impuesta»** (el id y la dirección siguen siendo `lectura`).

- **Tablas de Schulte** (28 dic, decisión de Ramón): dos ejercicios separados, clásica (focalizada) y alternante
  (alternante), con 4 niveles y ajustes libres; el cronómetro solo se ve al final. Al fallar: aviso breve, se cuenta
  el error y se sigue. Coste de cambio = tiempo alternando − tiempo de una tabla previa con las mismas fichas sin
  alternar (se puede desactivar). Aparcado: varias tablas en serie (sostenida) y doble tarea con sonidos (dividida).

- **Memoria de números** (28 dic, especificación de Ramón): un número aparece un tiempo limitado y se escribe de memoria.
  Todo se ajusta a mano, **sin niveles ni indicar si es básico o avanzado** (vendrá después), y es **una sola
  realización**, sin encadenar rondas. Al terminar se muestra el número correcto. Ajustes: 1–30 cifras, todo a la vez
  o cifra por cifra, 0,1–60 s en pantalla, 0–60 s de espera, responder igual / al revés / de menor a mayor.
  Etiqueta: memoria de trabajo.
- **Etiqueta «Memoria de trabajo»** (28 dic, aprobada por Ramón): quinta capacidad, aparte de las cuatro latencias, que
  siguen siendo un grupo cerrado sobre la atención. Por eso no lleva la palabra «Latención».

- **La cocina** (28 dic, especificación de Ramón): Latención dividida. Todo se ajusta a mano, sin niveles, y cada parte se
  puede apagar por separado. Ambientación inicial que se puede saltar. Tres tareas a la vez:
  - **Sartenes** (1–8): se retira cada plato en su punto. Lo quemado se cuenta y entra otro, sin cortar la partida.
  - **Sazón** (0–7 ingredientes por plato, de 1–7 disponibles en el estante): se toca un frasco y luego la sartén; sin frasco en la mano, se retira. Un plato
    está al 100 % si sale en su punto y con todos sus ingredientes; si falta alguno, cuenta en proporción.
  - **Receta** leída, escuchada (voz del navegador) o ambas: a propósito, no tiene relación con los platos. La partida dura
    lo que dura la receta. Al final, preguntas (1–10). Velocidad y cantidad de detalles ajustables.
  El chisporroteo es solo ambiente: no avisa de nada. Las 15 recetas (5 por cantidad de detalles) las escribió Claude; **pendiente de que Ramón las revise**.
  Idea para más adelante: ocultar los ingredientes que faltan, para tener que recordarlos.

- **Tu libreta** (28 dic, idea de Ramón; antes, Latendario, pero no es un calendario): actividad sugerida al inicio de la
  sesión, junto a Laterespiración; no es un ejercicio y no lleva etiquetas de capacidades. Propone una plantilla (día,
  semana o mes) para copiarla y llenarla en las notas, en la agenda o cuaderno que la persona ya usa, o en una libreta
  nueva. **Tono: invitar, nunca imponer** una organización («si crees que puede ayudarte»; tomar solo lo que sirva). Para lo que ya
  pasó hay **recuentos** breves, para no abrumarse por haber perdido el registro. La app no guarda ni pide lo escrito.
  Plantillas redactadas por Claude a partir de las fichas de Ramón; **pendiente de que Ramón las revise**, igual que el nombre.
  Más adelante: plan de entrenamiento personalizado con registro de los días en que se llenó la libreta y se hicieron
  los ejercicios (necesita persistencia local).

- **Memoria de patrones** (28 dic, especificación de Ramón): se encienden cuadrados de una malla y se reproducen tras una
  espera elegida. Mismos criterios que Memoria de números: ajustes manuales, sin niveles, una sola realización y
  solución al final. Ajustes: malla de 2×2 a 8×8, cuadrados encendidos, 0,1–60 s en pantalla, 0–60 s de espera.

- **Todos menos el 3** (28 dic, aprobada por Ramón; tarea SART): Latención sostenida. Se toca con cada dígito, menos con el
  prohibido (se puede elegir cuál). Ajustes manuales, sin niveles, una sola realización. Los errores se muestran solo al
  final, salvo que se active el aviso: lo que se entrena es darse cuenta uno mismo y volver. Medidas: prohibidos
  frenados, números sin respuesta, tiempo medio y su variación (desviación estándar), y gráfica de la sesión.

- **Color o palabra** (28 dic, pedida por Ramón; tarea Stroop): Latención focalizada. Se responde al color de la tinta (o a la
  palabra). Medida: coste de interferencia = tiempo medio en conflicto − tiempo medio cuando coinciden (solo aciertos).
- **Pasos atrás** (28 dic, pedida por Ramón; tarea N-Back): Memoria de trabajo. De 1 a 6 pasos; posición, letra o las dos a la
  vez. Se dan las coincidencias detectadas y los toques de más.
- Los dos siguen los criterios de siempre: ajustes manuales, sin niveles, una sola realización, errores al final salvo que se
  active el aviso. **Nombres propuestos por Claude, pendientes de que Ramón los confirme.**
- **Siguiente paso** (28 dic): Ramón y sus amigos usarán la app; los próximos ajustes saldrán de sus comentarios.

## Próximo: sesiones personalizadas (discutido el 28 dic, sin programar)
**En pausa:** Ramón probará antes los ejercicios para decidir cómo evaluar su dificultad y diversidad; sus amigos juegan y opinan.

Idea de Ramón:
- El usuario elige tiempo disponible, intensidad (tranquilo, exigente, al límite) y qué entrenar (puntos débiles, fuertes o ambos).
- La sesión se ajusta a sus datos anteriores. Todo en local.
- Una primera sesión estándar recorre todos los ejercicios en su versión más corta y fija el punto de partida.
- Pequeños gráficos de perfil cognitivo.

Propuestas de Claude, **pendientes de que Ramón las decida**:
- Orden: 1) guardar resultados con sus ajustes, 2) primera sesión y perfil, 3) sesiones personalizadas.
- Guardado local: varios perfiles por dispositivo, sin contraseña; pantalla «Mi progreso»; descargar, recuperar y borrar los datos.
- Primera sesión de unos 20 min (estimación), de una vez o en dos partes; una sola lectura; ensayo breve antes de cada
  ejercicio; varios intentos en las memorias (excepción a «una sola realización»).
- Intensidad como aciertos esperados: 90 / 80 / 65 % (valores por probar).
- Hace falta una escala interna de dificultad por ejercicio para poder compararlos; se calibraría con el uso.
- El punto de partida se afina en las 3 primeras sesiones, por el efecto de la práctica.
- Perfil con barras horizontales por capacidad y zona de incertidumbre, mejor que radar. Nombre: «Tu perfil», no «diagnóstico».

- **Cómo entrenar** y plantilla **Mis ejercicios de hoy** (28 dic, idea de Ramón): pauta breve y nada técnica mientras no haya
  sesiones personalizadas. Cuántos ejercicios según el tiempo, empezar con los valores iniciales y cambiar una sola cosa
  cada vez según cómo se sintió. La plantilla está en Tu libreta y es el primer paso de la guía (se planea con ella).
  La guía anuncia que más adelante se podrá crear una cuenta y guardar los progresos (petición de Ramón). Ojo: lo primero
  previsto es un perfil local, no una cuenta en línea; al hacerlo, explicar la diferencia. Textos de Claude, **pendientes de que Ramón los revise**.
  Al cambiar el nombre de un ajuste, revisar `src/lib/guia/consejos.ts`.

## Lo que existe

- **Publicada** (6 dic): https://ramonpooo.github.io/Latento-app/ · repo `Ramonpooo/Latento-app`, se despliega sola en cada push a `main`.

- **Menú de ejercicios** (6 dic): Laterespiración en un rectángulo grande arriba ("Te sugerimos empezar aquí"),
  debajo cuadros con espacio para imagen (vacío por ahora). Los ejercicios no programados llevan a "en construcción".
- **00 · Lectura v1** (6 dic, especificación de Ramón): fondo negro, texto blanco en una línea que cambia a intervalos
  regulares; ajustables palabras por línea (1–10) y velocidad (50–1000 ppm), también durante la lectura;
  velocidad medida en ppm discreta en la esquina; cuestionario de 10 preguntas y resultado.
  Su texto de prueba (el faro) es ahora el d1-l2 del banco. **Más adelante**: calcular el nivel lector y sugerir una velocidad/complejidad cómoda y otra retadora.
- **00 · Lectura a tu ritmo** (6 dic, especificación de Ramón): gemelo del anterior; el lector pasa a la línea
  siguiente con un clic (o espacio). Mismas preguntas. Se mide su velocidad real en ppm.
- **Imágenes del menú** (6 dic): Laterespiración = ondas animadas; Lectura (los dos modos) = foto de Ramón, **sustituida el 28 dic
  por dos iconos** (`lectura-impuesta.svg`, `lectura-libre.svg`) porque rompía con el estilo; la foto ya no se usa
  (`public/imagenes/lectura.jpg`, reducida desde `TDCCP/Media/EntrenamientoLectura.png`); Latención dividida,
  sostenida, focalizada y alternante = iconos de atención propios de Latento (los mismos de la ficha del sitio).
- **Banco de textos** (6 dic, luz verde de Ramón para que Claude los escriba): 16 historias inventadas,
  4 dificultades × 4 longitudes (≈200/400/600/1000 palabras), 10 preguntas cada una. Las preguntas de los
  niveles 3–4 incluyen causa e inferencia. Las opciones se mezclan en cada intento.
- `src/lib/respiracion/`: Laterespiración guiada (ver arriba).
- Fundamentos teóricos: `../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.pdf`.

## Cómo se trabajará a partir de ahora

**Ramón define los ejercicios y sus características.** Claude los programa tal como se los pidan,
sin proponer diseños propios salvo que se le pregunte.

## Referencias para ejercicios futuros

- **Focus Pro** — https://www.adhdfocuspro.com/es (elegida por Ramón, 28 dic). Ejercicios clásicos de psicología cognitiva,
  con seguimiento del progreso. Sirve de inspiración: las tareas son conocidas, pero textos, imágenes y diseño son suyos.
  Correspondencia orientativa con nuestras etiquetas (propuesta por Claude):
  - Focalizada: Stroop, Flanker, Simon, Schulte hexagonal (Schulte ya la tenemos).
  - Sostenida: CPT (rendimiento continuo), SART (pulsar con cada dígito menos con el 3), tiempo de reacción.
  - Alternante: Task Switching, WCST (clasificar cartas cuando cambia la regla).
  - Dividida: MOT (seguir varios objetos en movimiento).
  - Memoria de trabajo: N-Back, Corsi (cubos en secuencia), Digit Span (parecido a Memoria de números).
  - Sin etiqueta nuestra: inhibición (Go/No-Go, señal de stop), planificación (Torre de Londres, rotación mental),
    ritmo y percepción del tiempo.

## Pendiente

- **Fundamentos: investigar más sobre la memoria de trabajo** y añadirla a
  `../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.tex` (idea de Ramón, 28 dic). Posible enfoque:
  «Atención y memoria», como complemento de las cuatro latencias. Hoy el documento solo la menciona de paso.
  Puntos por aclarar: relación entre atención y memoria de trabajo; diferencia con la memoria a corto plazo
  (repetir igual frente a responder al revés u ordenar); qué mejora de verdad al entrenarla y cuánto se transfiere.
- Especificaciones de los ejercicios (las dará Ramón).
- *Movimiento consciente* y *Cognición y matemáticas* **no aparecen en el menú de esta primera versión** (decisión de
  Ramón, 28 dic). Para volver a mostrarlos, añadirlos a la lista de `src/lib/ejercicios.ts`.
- **Movimiento consciente** (aplazado, 28 dic): lo diseñarán a detalle Laila y Ramón. Intención de Ramón: que trabaje
  la Latención dividida. Ideas de partida propuestas por Claude, **sin decidir**:
  - «Capas»: marcar el paso → sumar un gesto lento de brazos → contar las notas agudas sin dejar de moverse →
    al final, decir cuántas y qué parte se perdió. Consigna: sentirlo todo como un solo movimiento.
  - Límite técnico: la app guía el cuerpo, pero no lo ve; solo mide lo que se toca o se responde en pantalla.
  - Prever una versión sentada, para personas con dificultades de equilibrio.
  - Por decidir: ¿lento y sentido, o rítmico y coordinado? ¿Basta con lo que cuente la persona o se mide algo?
- **Cognición y matemáticas** (aplazado, 28 dic): lo diseñarán a detalle Laila y Ramón. Aún sin ideas concretas; punto de
  partida en los fundamentos, sección «Cognición y matemáticas».
- Laterespiración: guardar la respuesta de la escala 1–5 (necesita persistencia local); sonidos de Laila.
- Lectura: textos del banco aprobados por Ramón (6 dic). Siguiente: calcular el nivel lector y sugerir
  velocidad/complejidad cómoda y retadora (necesita guardar resultados).
- (Aparcado) Estructura de la sesión: meteo personal → respiración → ejercicios → bisagra → cierre
  (solo idea general, sin cerrar).
- Persistencia local de resultados y exportación.
- ~~Enlazar la app desde el sitio de Latento (y la app al sitio)~~ → hecho (28 dic).
