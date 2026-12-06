import type { Texto } from './tipos'

// Dificultad 3 · Longitud 3. Historia inventada.
export const texto: Texto = {
  id: 'd3-l3',
  dificultad: 3,
  longitud: 3,
  titulo: 'Los hermanos del Cerro Pálido',
  cuerpo: `La madrugada del 9 de noviembre de 1911, Inés Aldama anotó en el cuaderno del observatorio una línea que cambiaría su vida: «Mancha difusa en Andrómeda, no figura en el catálogo. ¿Nebulosa? Verificar mañana». Al día siguiente la mancha se había desplazado ligeramente respecto de las estrellas vecinas. No era una nebulosa: era un cometa, y nadie lo había visto antes.

Para comprender por qué aquel descubrimiento sorprendió tanto, conviene retroceder treinta años. En 1881, el comerciante textil Bernardo Aldama, viudo y aficionado a la astronomía, compró un terreno en lo alto del Cerro Pálido, a dos mil cuatrocientos metros sobre el nivel del mar, donde el aire seco y la ausencia de ciudades cercanas ofrecían cielos excepcionalmente limpios. Allí mandó construir una cúpula de madera y encargó a un taller alemán un telescopio refractor con una lente de veinticuatro centímetros, un instrumento muy notable para un particular.

Bernardo tenía dos hijos. Tomás, el mayor, heredó la pasión de su padre por los cálculos y estudió matemáticas en la capital. Inés, cuatro años menor, no pudo matricularse en la universidad porque, por aquel entonces, las mujeres necesitaban un permiso especial que su padre, por motivos que nunca explicó, se negó a solicitar. Paradójicamente, fue él mismo quien le enseñó a manejar el telescopio y a registrar las observaciones con una precisión casi obsesiva.

Cuando Bernardo murió, en 1903, los hermanos decidieron mantener el observatorio. Se repartieron el trabajo de un modo que reflejaba sus temperamentos: Inés observaba durante la noche, con una paciencia que a Tomás le parecía incomprensible, y Tomás, que prefería dormir, procesaba los datos durante el día. Juntos publicaron diecisiete artículos sobre estrellas variables, aunque todos aparecieron firmados únicamente por él, porque las revistas científicas de la época rara vez aceptaban textos firmados por mujeres.

El cometa de 1911 alteró ese equilibrio. Tomás calculó su órbita en apenas tres semanas y comprobó que se trataba de un cometa periódico que regresaría cada setenta y tres años. Cuando envió la comunicación a la Oficina Astronómica Internacional, incluyó, por primera vez, el nombre de su hermana por delante del suyo. La oficina, siguiendo la costumbre de bautizar los cometas con el apellido de quien los descubre, lo registró como cometa Aldama. Inés, sin embargo, insistió durante el resto de su vida en que se dijera «cometa de Inés Aldama», para que nadie lo atribuyera a su hermano.

El reconocimiento llegó tarde y a medias. En 1915, la Sociedad Astronómica le concedió una medalla, pero la ceremonia se celebró en un salón al que, según el reglamento, no podían entrar mujeres, de modo que fue Tomás quien la recogió en su nombre. Inés escribió en su diario aquella noche una frase breve: «La medalla viajó sin mí; el cometa, al menos, volverá».

Tomás murió en 1938 e Inés en 1950. El observatorio pasó a la universidad, que en 1979 lo restauró y le dio el nombre de ambos hermanos. Cuando el cometa regresó, en 1984, tal como Tomás había predicho, un grupo de astrónomas organizó una observación pública en el Cerro Pálido. Usaron el mismo telescopio de veinticuatro centímetros y, al localizarlo, leyeron en voz alta la anotación de aquella madrugada de 1911. El próximo regreso está previsto para 2057.`,
  preguntas: [
    {
      enunciado: '¿Qué pensó Inés al principio que era la mancha que vio?',
      opciones: ['Una estrella nueva', 'Un planeta', 'Una nebulosa', 'Un defecto de la lente'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué le hizo comprender que se trataba de un cometa?',
      opciones: [
        'Que tenía una cola visible',
        'Que se había desplazado respecto de las estrellas vecinas',
        'Que aparecía en el catálogo con otro nombre',
        'Que cambiaba de color',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué eligió Bernardo el Cerro Pálido para el observatorio?',
      opciones: [
        'Porque era terreno de su familia',
        'Por el aire seco y la ausencia de ciudades cercanas',
        'Porque estaba cerca de la universidad',
        'Porque allí había una cúpula antigua',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué Inés no estudió en la universidad?',
      opciones: [
        'Porque no le interesaba',
        'Porque su padre se negó a pedir el permiso especial que necesitaba',
        'Porque tenía que cuidar el observatorio',
        'Porque suspendió el examen de ingreso',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cómo se repartían el trabajo los hermanos?',
      opciones: [
        'Tomás observaba de noche e Inés calculaba de día',
        'Inés observaba de noche y Tomás procesaba los datos de día',
        'Los dos observaban y calculaban por turnos semanales',
        'Inés escribía los artículos y Tomás los enviaba',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué los diecisiete artículos aparecieron firmados solo por Tomás?',
      opciones: [
        'Porque Inés no quería figurar',
        'Porque Tomás los escribió solo',
        'Porque las revistas rara vez aceptaban textos firmados por mujeres',
        'Por un error de la imprenta',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Cada cuántos años regresa el cometa?',
      opciones: ['Veinticuatro', 'Cuarenta y seis', 'Setenta y tres', 'Ochenta y cuatro'],
      correcta: 2,
    },
    {
      enunciado: '¿Por qué Inés insistía en decir «cometa de Inés Aldama»?',
      opciones: [
        'Porque el nombre oficial era otro',
        'Para que nadie lo atribuyera a su hermano',
        'Porque no le gustaba el apellido',
        'Porque así lo pidió su padre',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué Tomás recogió la medalla en nombre de Inés?',
      opciones: [
        'Porque Inés estaba enferma',
        'Porque Inés no quiso viajar',
        'Porque el reglamento no permitía entrar a mujeres en el salón',
        'Porque la medalla era para los dos',
      ],
      correcta: 2,
    },
    {
      enunciado: 'Si el cometa volvió en 1984, ¿cuándo se espera su próximo regreso?',
      opciones: ['2034', '2047', '2057', '2084'],
      correcta: 2,
    },
  ],
}
