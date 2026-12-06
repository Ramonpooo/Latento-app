import type { Texto } from './tipos'

// Dificultad 3 · Longitud 2. Historia inventada.
export const texto: Texto = {
  id: 'd3-l2',
  dificultad: 3,
  longitud: 2,
  titulo: 'El recetario cifrado de fray Anselmo',
  cuerpo: `Cuando en 1987 se restauró la biblioteca del monasterio de San Prudencio, apareció detrás de una estantería un cuaderno encuadernado en piel de cabra que nadie había catalogado. Tenía ciento doce páginas escritas con una caligrafía apretada y regular, pero el texto resultaba incomprensible: las palabras parecían latinas y, sin embargo, ninguna existía en latín. En la primera página, en cambio, se leía con claridad una fecha, 1743, y una firma: frater Anselmus, coquinarius, es decir, fray Anselmo, el cocinero.

Durante casi veinte años el cuaderno pasó de mano en mano entre especialistas. Unos lo consideraban un tratado de alquimia; otros, el diario secreto de un monje descontento. Fue Lucía Benavente, una profesora de matemáticas aficionada a los acertijos, quien en 2006 propuso una explicación más modesta y, a la postre, correcta.

Benavente observó que ciertas «palabras» se repetían con una frecuencia sospechosa, siempre al comienzo de los párrafos y casi siempre seguidas de números. Supuso que eran verbos en imperativo, como los que abren las instrucciones de una receta: toma, mezcla, cuece. A partir de ahí descubrió que fray Anselmo había empleado un método sencillo: escribía cada palabra al revés y sustituía todas las vocales por la siguiente en el orden a, e, i, o, u. «Tome», por ejemplo, se convertía en una secuencia irreconocible.

El contenido resultó menos misterioso de lo que se esperaba, pero no menos valioso. El cuaderno reunía ochenta y tres recetas, entre ellas un pan de castañas, una conserva de membrillo con pimienta y un licor de hierbas que todavía hoy se fabrica en la comarca, aunque con una fórmula distinta. Varias recetas incluían notas al margen sobre los gustos de los monjes —«al prior no le agrada el comino»— y sobre los años de mala cosecha, en los que el cocinero sustituía la harina de trigo por la de bellota.

¿Por qué cifró fray Anselmo sus recetas? Las actas del monasterio ofrecen una pista: en 1741, dos años antes de la fecha del cuaderno, un cocinero del monasterio vecino había sido acusado de copiar los dulces de San Prudencio para venderlos en el mercado. Al parecer, el fraile prefirió no correr riesgos.`,
  preguntas: [
    {
      enunciado: '¿Dónde se encontró el cuaderno?',
      opciones: [
        'Dentro de un cofre en la cocina',
        'Detrás de una estantería de la biblioteca',
        'Bajo el suelo de la capilla',
        'En el archivo de la catedral',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué fecha aparecía en la primera página?',
      opciones: ['1741', '1743', '1787', '1987'],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué el texto resultaba incomprensible?',
      opciones: [
        'Estaba en un idioma desconocido de Oriente',
        'La tinta se había borrado',
        'Las palabras parecían latinas pero no existían en latín',
        'Estaba escrito en notación musical',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿A qué se dedicaba Lucía Benavente?',
      opciones: [
        'Era historiadora del arte',
        'Era profesora de matemáticas',
        'Era bibliotecaria del monasterio',
        'Era cocinera',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué pista llevó a Benavente a pensar que se trataba de recetas?',
      opciones: [
        'Unos dibujos de alimentos en los márgenes',
        'Palabras repetidas al comienzo de los párrafos, seguidas de números',
        'Manchas de aceite en las páginas',
        'La firma de un cocinero conocido',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿En qué consistía el método de cifrado?',
      opciones: [
        'Cambiar cada letra por un número',
        'Escribir las palabras al revés y sustituir cada vocal por la siguiente',
        'Escribir solo las consonantes',
        'Mezclar latín y griego',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántas recetas reunía el cuaderno?',
      opciones: ['Cuarenta y tres', 'Sesenta y ocho', 'Ochenta y tres', 'Ciento doce'],
      correcta: 2,
    },
    {
      enunciado: 'Según las notas al margen, ¿qué no le agradaba al prior?',
      opciones: ['El ajo', 'El comino', 'La pimienta', 'El anís'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué hacía el cocinero en los años de mala cosecha?',
      opciones: [
        'Compraba harina en el mercado',
        'Dejaba de hacer pan',
        'Sustituía la harina de trigo por la de bellota',
        'Usaba harina de castaña en todas las recetas',
      ],
      correcta: 2,
    },
    {
      enunciado: 'Según el texto, ¿por qué es probable que fray Anselmo cifrara sus recetas?',
      opciones: [
        'Porque el prior le prohibió escribirlas',
        'Porque eran fórmulas de alquimia',
        'Porque dos años antes habían acusado a un cocinero vecino de copiar los dulces del monasterio',
        'Porque quería venderlas en el mercado',
      ],
      correcta: 2,
    },
  ],
}
