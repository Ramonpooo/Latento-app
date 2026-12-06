import type { Texto } from './tipos'

// Dificultad 3 · Longitud 1. Historia inventada.
export const texto: Texto = {
  id: 'd3-l1',
  dificultad: 3,
  longitud: 1,
  titulo: 'La calle que no existía',
  cuerpo: `En 1934, el cartógrafo Octavio Real terminó el plano más minucioso que se había hecho de la ciudad de Bellavista: cuarenta y dos hojas grabadas en cobre, con cada farol, cada fuente y cada callejón. Escondida entre ellas, sin embargo, había una mentira deliberada. Entre la plaza del Mercado y el antiguo convento de las Clarisas, Real dibujó una callejuela de apenas sesenta metros a la que llamó calle del Silencio.

No era un descuido. Los cartógrafos de la época solían inventar pequeños detalles para descubrir a quien copiara su trabajo sin permiso: si la calle ficticia aparecía en otro mapa, el plagio quedaba demostrado.

Tres años después, una editorial rival publicó un plano de bolsillo. Allí estaba, intacta, la calle del Silencio. Real ganó el juicio, pero lo más curioso vino después: en 1952, al urbanizar el solar baldío que había entre la plaza y el convento, el ayuntamiento consultó los planos oficiales, encontró el nombre y lo adoptó. La calle inventada existe hoy, con sus sesenta metros y una placa de cerámica azul.`,
  preguntas: [
    {
      enunciado: '¿Cuántas hojas tenía el plano de Octavio Real?',
      opciones: ['Doce', 'Veinticuatro', 'Cuarenta y dos', 'Sesenta'],
      correcta: 2,
    },
    {
      enunciado: '¿Entre qué dos lugares dibujó Real la calle ficticia?',
      opciones: [
        'Entre la catedral y el río',
        'Entre la plaza del Mercado y el convento de las Clarisas',
        'Entre la estación y el ayuntamiento',
        'Entre dos fuentes del centro',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué inventó Real la calle del Silencio?',
      opciones: [
        'Por un error al grabar el cobre',
        'Para homenajear a las monjas del convento',
        'Para descubrir a quien copiara su mapa sin permiso',
        'Porque el ayuntamiento planeaba construirla',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Cuánto medía la calle inventada?',
      opciones: ['Treinta metros', 'Cuarenta y dos metros', 'Sesenta metros', 'Cien metros'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué tipo de mapa publicó la editorial rival?',
      opciones: ['Un atlas escolar', 'Un plano de bolsillo', 'Un mapa turístico ilustrado', 'Un plano grabado en cobre'],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos años pasaron entre el plano de Real y el de la editorial rival?',
      opciones: ['Uno', 'Tres', 'Diez', 'Dieciocho'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué demostró que la editorial rival había copiado el plano?',
      opciones: [
        'Que usaba los mismos colores',
        'Que tenía la misma firma',
        'Que incluía la calle ficticia',
        'Que tenía el mismo número de hojas',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Quién ganó el juicio?',
      opciones: ['La editorial rival', 'Octavio Real', 'El ayuntamiento', 'Nadie: se llegó a un acuerdo'],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué la calle lleva hoy ese nombre?',
      opciones: [
        'Porque los vecinos votaron por él',
        'Porque el ayuntamiento lo encontró en los planos oficiales al urbanizar el solar',
        'Porque Real lo pidió en su testamento',
        'Porque la editorial rival lo propuso',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿De qué material es la placa de la calle?',
      opciones: ['Cobre', 'Hierro', 'Cerámica azul', 'Mármol blanco'],
      correcta: 2,
    },
  ],
}
