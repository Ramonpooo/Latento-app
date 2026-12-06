import type { Texto } from './tipos'

// Dificultad 2 · Longitud 1. Historia inventada.
export const texto: Texto = {
  id: 'd2-l1',
  dificultad: 2,
  longitud: 1,
  titulo: 'El reloj de la plaza de Santa Lucía',
  cuerpo: `El reloj de la plaza de Santa Lucía lleva más de un siglo marcando la hora, aunque durante muchos años la marcó mal. Lo instaló en 1898 un relojero suizo, Anselm Kübler, que había llegado a la ciudad para reparar el órgano de la catedral y terminó quedándose diecisiete años.

La máquina pesa casi una tonelada y funciona con un sistema de pesas que hay que subir a mano cada ocho días. Su esfera mide dos metros y medio de diámetro, y las agujas son de hierro pintado de negro. Cada hora, un martillo golpea una campana de bronce fundida en la misma ciudad; a las doce, los golpes se oyen desde el puerto, a más de un kilómetro de distancia.

El problema empezó en 1923, cuando un rayo dañó uno de los engranajes. Desde entonces el reloj se adelantaba exactamente siete minutos cada semana. Durante casi cuarenta años, el encargado de subir las pesas aprovechaba la visita para atrasarlo a mano.

En 1962, una estudiante de ingeniería, Mercedes Ibarra, descubrió que el engranaje dañado tenía un diente de menos. Fabricó uno nuevo en el taller de la universidad, y el reloj no ha vuelto a adelantarse desde entonces. El engranaje viejo, con su hueco delator, se exhibe hoy en una vitrina del ayuntamiento, junto a la libreta donde los encargados anotaron, semana tras semana, los siete minutos de diferencia.`,
  preguntas: [
    {
      enunciado: '¿En qué año se instaló el reloj?',
      opciones: ['1889', '1898', '1923', '1962'],
      correcta: 1,
    },
    {
      enunciado: '¿Para qué había llegado Anselm Kübler a la ciudad?',
      opciones: [
        'Para instalar el reloj',
        'Para reparar el órgano de la catedral',
        'Para enseñar en la universidad',
        'Para construir un puente',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos años se quedó Kübler en la ciudad?',
      opciones: ['Siete', 'Doce', 'Diecisiete', 'Cuarenta'],
      correcta: 2,
    },
    {
      enunciado: '¿Cada cuánto hay que subir las pesas del reloj?',
      opciones: ['Cada día', 'Cada tres días', 'Cada ocho días', 'Cada mes'],
      correcta: 2,
    },
    {
      enunciado: '¿Cuánto mide la esfera del reloj?',
      opciones: ['Un metro y medio', 'Dos metros', 'Dos metros y medio', 'Tres metros'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué dañó el engranaje en 1923?',
      opciones: ['Un terremoto', 'Un rayo', 'Una helada', 'Un incendio'],
      correcta: 1,
    },
    {
      enunciado: '¿Cuánto se adelantaba el reloj cada semana?',
      opciones: ['Tres minutos', 'Cinco minutos', 'Siete minutos', 'Diecisiete minutos'],
      correcta: 2,
    },
    {
      enunciado: '¿Cómo se corregía el error antes de 1962?',
      opciones: [
        'No se corregía',
        'El encargado lo atrasaba a mano al subir las pesas',
        'Se paraba el reloj cada domingo',
        'Lo corregía un relojero suizo cada año',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué le pasaba al engranaje dañado?',
      opciones: ['Estaba oxidado', 'Tenía un diente de menos', 'Estaba partido en dos', 'Era demasiado grande'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué estudiaba Mercedes Ibarra?',
      opciones: ['Física', 'Arquitectura', 'Ingeniería', 'Historia'],
      correcta: 2,
    },
  ],
}
