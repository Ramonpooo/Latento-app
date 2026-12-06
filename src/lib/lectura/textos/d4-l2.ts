import type { Texto } from './tipos'

// Dificultad 4 · Longitud 2. Historia inventada.
export const texto: Texto = {
  id: 'd4-l2',
  dificultad: 4,
  longitud: 2,
  titulo: 'La piedra de Tarrasca',
  cuerpo: `Pocas controversias científicas del siglo XIX ilustran tan bien la resistencia a aceptar lo improbable como la que provocó, en el otoño de 1857, la llamada piedra de Tarrasca. La noche del 21 de octubre, varios pastores de esa aldea montañesa afirmaron haber visto «una bola de fuego más brillante que la luna» atravesar el cielo de norte a sur, seguida, segundos después, de un estampido semejante al de un cañonazo. A la mañana siguiente, un labrador, Gaspar Iriarte, halló en un barbecho un fragmento de roca oscura, de unos tres kilogramos y medio, todavía tibio al tacto y semienterrado en un cráter de escasa profundidad.

El párroco, hombre ilustrado y aficionado a la mineralogía, envió la piedra a la Academia de Ciencias de la capital, acompañada de los testimonios firmados por siete vecinos. La respuesta, redactada por el académico Valentín Orúe, resultó desdeñosa: el fragmento, sostenía, no era sino una escoria volcánica arrastrada por las lluvias, y la «bola de fuego», un rayo globular magnificado por la superstición campesina. Orúe ni siquiera consideró necesario examinar la piedra con detenimiento. Conviene recordar que, por entonces, buena parte de la comunidad científica seguía considerando inverosímil que cayeran piedras del cielo, y que los relatos de testigos sin formación eran recibidos con una desconfianza casi automática, tanto más cuanto más espectacular era lo que describían.

La cuestión habría quedado zanjada de no ser por la tenacidad de Clemente Sáez, un químico de provincias que, intrigado por la descripción, solicitó una muestra. Su análisis, publicado en 1861, reveló dos rasgos difícilmente compatibles con la hipótesis volcánica: una corteza vítrea de apenas un milímetro de espesor, característica de la fusión superficial durante una entrada atmosférica, y una proporción de hierro y níquel metálicos que ninguna roca terrestre conocida presentaba. Sáez, prudente, no afirmó en ningún momento que la piedra hubiera caído del cielo; se limitó a señalar que la explicación de la Academia no daba cuenta de los datos y a pedir que otros laboratorios repitieran el análisis.

Orúe replicó, primero, que la muestra podía haber sido contaminada; después, que Sáez carecía de autoridad para contradecir a la Academia. No fue hasta 1868, tras la caída —bien documentada esta vez— de otro meteorito en un país vecino, cuando la Academia admitió, en una nota breve y sin firma, que la piedra de Tarrasca era «con toda probabilidad, de origen celeste». Hoy se exhibe en el Museo de Ciencias Naturales, junto a una copia de los testimonios de los siete vecinos.`,
  preguntas: [
    {
      enunciado: '¿Qué ilustra, según el texto, la controversia de la piedra de Tarrasca?',
      opciones: [
        'La rivalidad entre químicos y mineralogistas',
        'La resistencia a aceptar lo improbable',
        'El atraso de las aldeas de montaña',
        'La importancia de los párrocos en la ciencia',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿En qué dirección atravesó el cielo la bola de fuego?',
      opciones: ['De este a oeste', 'De oeste a este', 'De norte a sur', 'De sur a norte'],
      correcta: 2,
    },
    {
      enunciado: '¿Cuánto pesaba aproximadamente el fragmento hallado?',
      opciones: ['Medio kilogramo', 'Un kilogramo y medio', 'Tres kilogramos y medio', 'Siete kilogramos'],
      correcta: 2,
    },
    {
      enunciado: '¿Cuántos vecinos firmaron los testimonios?',
      opciones: ['Tres', 'Cinco', 'Siete', 'Veintiuno'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué explicación dio Valentín Orúe?',
      opciones: [
        'Que era un fragmento de un cometa',
        'Que era escoria volcánica y la bola de fuego un rayo globular',
        'Que era una falsificación del párroco',
        'Que era un resto de un cañón',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué revela sobre Orúe el hecho de que no examinara la piedra con detenimiento?',
      opciones: [
        'Que no tenía tiempo',
        'Que ya había estudiado piedras idénticas',
        'Que había descartado la hipótesis antes de comprobarla',
        'Que confiaba plenamente en el párroco',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿En qué año publicó Clemente Sáez su análisis?',
      opciones: ['1857', '1861', '1865', '1868'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué indicaba la corteza vítrea de un milímetro?',
      opciones: [
        'Que la piedra había estado en un volcán',
        'Que se había fundido en superficie al entrar en la atmósfera',
        'Que había sido pulida por el agua',
        'Que estaba contaminada',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué argumentos usó Orúe para responder a Sáez?',
      opciones: [
        'Que el análisis tenía errores de cálculo',
        'Que la muestra podía estar contaminada y que Sáez carecía de autoridad',
        'Que el hierro y el níquel eran comunes en la región',
        'Que la piedra se había perdido',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué llevó finalmente a la Academia a aceptar el origen celeste de la piedra?',
      opciones: [
        'Un nuevo análisis de Sáez',
        'La muerte de Orúe',
        'La caída bien documentada de otro meteorito en un país vecino',
        'La presión de los vecinos de Tarrasca',
      ],
      correcta: 2,
    },
  ],
}
