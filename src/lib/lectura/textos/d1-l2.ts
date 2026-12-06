import type { Texto } from './tipos'

// Dificultad 1 · Longitud 2. Historia inventada.
export const texto: Texto = {
  id: 'd1-l2',
  dificultad: 1,
  longitud: 2,
  titulo: 'El faro de la isla Morela',
  cuerpo: `La isla Morela es un pedazo de roca de apenas tres kilómetros de largo, perdido frente a una costa de acantilados. Durante siglos, los marineros la temieron: sus arrecifes, ocultos bajo el agua, hundieron más de cuarenta barcos. Por eso, en 1874, el gobierno decidió construir en su punto más alto un faro de piedra blanca.

La obra tardó seis años. Las piedras llegaban en barca desde el continente, y cada una tenía que subirse a mano por un sendero empinado. Cuando por fin se encendió la lámpara, en el otoño de 1880, su luz podía verse a treinta y siete kilómetros de distancia. Para llegar a ella había que subir ciento cuarenta y siete escalones de caracol.

En 1912 llegó a la isla una nueva guardiana, Elena Varga. Tenía veintiséis años, había sido maestra de escuela y no sabía nadar. Llevaba consigo dos baúles de libros y un gato gris al que llamaba Copérnico. Los pescadores del puerto dudaban de que aguantara un invierno entero sola en la roca. Elena se quedó treinta y un años.

Cada noche, Elena anotaba en un cuaderno el estado del mar, la dirección del viento y los barcos que pasaban. Llegó a llenar sesenta y dos cuadernos. Gracias a ellos, hoy sabemos que el viento del norte soplaba en Morela casi doscientos días al año.

La noche más famosa de su vida fue la del 3 de marzo de 1931. Una tormenta enorme sorprendió a la flota pesquera del puerto. El mecanismo que hacía girar la lámpara se rompió a medianoche, y la luz quedó fija, apuntando hacia un solo lado. Elena subió los ciento cuarenta y siete escalones y, durante seis horas, hizo girar la lámpara a mano, empujando una manivela de hierro. Al amanecer, los veintitrés pescadores que estaban en el mar habían vuelto sanos y salvos.

Copérnico, el gato, vivió diecinueve años. Dicen que en las noches de tormenta dormía siempre en el escalón número cien, a medio camino entre la cocina y la lámpara.

Elena dejó la isla en 1943. El faro siguió funcionando con otros guardianes hasta 1968, año en que fue automatizado y ya no necesitó a nadie que viviera en él. Durante casi treinta años permaneció cerrado.

En 1995, los vecinos del puerto lo convirtieron en un pequeño museo. Allí se pueden ver la manivela de hierro, una fotografía de Elena con Copérnico en brazos y algunos de sus cuadernos. Cada año lo visitan unas doce mil personas, y muchas suben los ciento cuarenta y siete escalones solo para mirar el mar desde donde ella lo miraba.`,
  preguntas: [
    {
      enunciado: '¿En qué año se decidió construir el faro?',
      opciones: ['1847', '1874', '1880', '1912'],
      correcta: 1,
    },
    {
      enunciado: '¿A qué distancia podía verse la luz del faro?',
      opciones: ['17 km', '27 km', '37 km', '47 km'],
      correcta: 2,
    },
    {
      enunciado: '¿Cuántos escalones había que subir para llegar a la lámpara?',
      opciones: ['100', '127', '147', '174'],
      correcta: 2,
    },
    {
      enunciado: '¿A qué se dedicaba Elena Varga antes de llegar a la isla?',
      opciones: ['Era pescadora', 'Era maestra de escuela', 'Era enfermera', 'Era marinera'],
      correcta: 1,
    },
    {
      enunciado: '¿Cómo se llamaba el gato de Elena?',
      opciones: ['Galileo', 'Kepler', 'Copérnico', 'Newton'],
      correcta: 2,
    },
    {
      enunciado: '¿Cuántos años se quedó Elena en la isla?',
      opciones: ['Diecinueve', 'Veintiséis', 'Treinta y uno', 'Sesenta y dos'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué ocurrió con la lámpara la noche del 3 de marzo de 1931?',
      opciones: [
        'Se apagó por falta de combustible',
        'El mecanismo de giro se rompió y la luz quedó fija',
        'Un rayo rompió el cristal',
        'La tormenta inundó la escalera',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos pescadores volvieron sanos y salvos esa noche?',
      opciones: ['Trece', 'Diecinueve', 'Veintitrés', 'Cuarenta'],
      correcta: 2,
    },
    {
      enunciado: '¿Dónde dormía el gato en las noches de tormenta?',
      opciones: [
        'Junto a la lámpara',
        'En la cocina',
        'En el escalón número cien',
        'Sobre los cuadernos de Elena',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Qué pasó con el faro en 1995?',
      opciones: [
        'Fue automatizado',
        'Se convirtió en un museo',
        'Se cerró definitivamente',
        'Se reconstruyó tras una tormenta',
      ],
      correcta: 1,
    },
  ],
}
