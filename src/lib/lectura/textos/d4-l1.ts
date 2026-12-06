import type { Texto } from './tipos'

// Dificultad 4 · Longitud 1. Historia inventada.
export const texto: Texto = {
  id: 'd4-l1',
  dificultad: 4,
  longitud: 1,
  titulo: 'El puente que cantaba',
  cuerpo: `Inaugurado en abril de 1926 sobre el estuario del Velmar, el puente colgante proyectado por la ingeniera Adela Montserrat —la primera mujer colegiada en la provincia— suscitó desde su primera semana una inquietud que los periódicos, con cierta ironía, bautizaron como «el canto del Velmar»: cuando el viento del suroeste superaba los cuarenta kilómetros por hora, los cables principales emitían un zumbido grave, perfectamente audible desde la orilla, que los vecinos interpretaron como presagio de derrumbe.

Montserrat, lejos de restarle importancia, instaló en los tirantes una veintena de instrumentos de medición y registró durante catorce meses la amplitud de las oscilaciones. Sus conclusiones, publicadas en 1928, resultaron tan tranquilizadoras como incómodas para sus detractores: el sonido no indicaba fatiga estructural, sino la formación periódica de remolinos a sotavento de los cables, y la oscilación máxima registrada, de apenas once milímetros, quedaba muy por debajo de los noventa que el diseño toleraba.

Aun así, para apaciguar a la opinión pública, añadió en 1930 unas espirales de alambre que desorganizaban esos remolinos. El puente enmudeció. Décadas después, varios ingenieros reconocerían en aquel recurso, entonces tenido por mero gesto cosmético, una solución que se generalizaría en estructuras de todo el mundo.`,
  preguntas: [
    {
      enunciado: '¿En qué año se inauguró el puente?',
      opciones: ['1924', '1926', '1928', '1930'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué tenía de particular Adela Montserrat?',
      opciones: [
        'Era la ingeniera más joven del país',
        'Era la primera mujer colegiada en la provincia',
        'Había diseñado otros puentes en el estuario',
        'Era también música profesional',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿En qué condiciones «cantaba» el puente?',
      opciones: [
        'Con viento del noroeste de más de 40 km/h',
        'Con viento del suroeste de más de 40 km/h',
        'Con cualquier viento de más de 90 km/h',
        'Cuando pasaban muchos vehículos',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cómo interpretaron los vecinos el sonido?',
      opciones: [
        'Como una atracción turística',
        'Como un presagio de derrumbe',
        'Como una señal de buena suerte',
        'Como un defecto de los cables nuevos',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Durante cuánto tiempo registró Montserrat las oscilaciones?',
      opciones: ['Once meses', 'Catorce meses', 'Dos años', 'Cuatro años'],
      correcta: 1,
    },
    {
      enunciado: 'Según sus conclusiones, ¿cuál era la causa del sonido?',
      opciones: [
        'La fatiga estructural del acero',
        'El roce de los cables con los tirantes',
        'La formación periódica de remolinos a sotavento de los cables',
        'La vibración producida por el tráfico',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Cuál fue la oscilación máxima registrada?',
      opciones: ['Once milímetros', 'Cuarenta milímetros', 'Noventa milímetros', 'Catorce centímetros'],
      correcta: 0,
    },
    {
      enunciado: '¿Por qué sus conclusiones fueron «incómodas para sus detractores»?',
      opciones: [
        'Porque demostraban que el puente era seguro',
        'Porque obligaban a cerrar el puente',
        'Porque revelaban errores en el cálculo de los cables',
        'Porque se publicaron en otro idioma',
      ],
      correcta: 0,
    },
    {
      enunciado: '¿Qué añadió Montserrat en 1930?',
      opciones: [
        'Nuevos cables más gruesos',
        'Amortiguadores de goma en los tirantes',
        'Espirales de alambre que desorganizaban los remolinos',
        'Una barrera contra el viento',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Qué se infiere del último párrafo sobre aquel añadido?',
      opciones: [
        'Que fue un error que hubo que corregir',
        'Que en su momento se subestimó, pero resultó ser una solución técnica valiosa',
        'Que solo tuvo un efecto estético',
        'Que se retiró poco después',
      ],
      correcta: 1,
    },
  ],
}
