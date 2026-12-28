// Plantillas de la libreta. Para cambiar preguntas o textos, editar solo este archivo.
//
// Inspiradas en las fichas diarias, semanales y mensuales de Ramón (dic. 2026).
// Dos momentos por periodo: «ahora» (la ficha completa) y «pasado» (un recuento breve,
// para cuando la información ya no está fresca y no se quiere perder el registro).

export type Periodo = 'dia' | 'semana' | 'mes'
export type Momento = 'ahora' | 'pasado'

export type Campo =
  | { tipo: 'linea'; etiqueta: string; pista?: string } // «Etiqueta: ____»
  | { tipo: 'casillas'; etiqueta?: string; n: number }  // lista de casillas por marcar
  | { tipo: 'libre'; n: number }                        // renglones para escribir

export interface Seccion {
  titulo?: string
  guia?: string
  campos: Campo[]
}

export interface Plantilla {
  titulo: string
  cuando: string // cuándo conviene usarla (se muestra en pantalla, no se copia)
  secciones: Seccion[]
}

export const PERIODOS: { id: Periodo; nombre: string }[] = [
  { id: 'dia', nombre: 'Día' },
  { id: 'semana', nombre: 'Semana' },
  { id: 'mes', nombre: 'Mes' },
]

export const MOMENTOS: Record<Periodo, Record<Momento, string>> = {
  dia: { ahora: 'El día de hoy', pasado: 'Un día que ya pasó' },
  semana: { ahora: 'La semana que empieza', pasado: 'Una semana que ya pasó' },
  mes: { ahora: 'El mes que empieza', pasado: 'Un mes que ya pasó' },
}

const linea = (etiqueta: string, pista?: string): Campo => ({ tipo: 'linea', etiqueta, pista })
const casillas = (n: number, etiqueta?: string): Campo => ({ tipo: 'casillas', n, etiqueta })
const libre = (n: number): Campo => ({ tipo: 'libre', n })

export const PLANTILLAS: Record<Periodo, Record<Momento, Plantilla>> = {
  dia: {
    ahora: {
      titulo: 'Mi día',
      cuando: 'Puedes empezarla por la mañana y dejar el cierre para la noche.',
      secciones: [
        {
          titulo: 'Anclaje',
          guia: 'Haz diez respiraciones conscientes.',
          campos: [linea('Fecha'), linea('Lugar')],
        },
        {
          titulo: 'Mi meteo personal',
          campos: [
            linea('Estado emocional'),
            linea('Energía', 'baja, media o alta'),
            linea('Concentración', 'baja, media o alta'),
          ],
        },
        { titulo: 'Lo que me apetece y pequeños pendientes', campos: [casillas(4)] },
        {
          titulo: 'Si salgo',
          campos: [
            linea('Destino'),
            linea('Llevar', 'llaves, cartera, teléfono, agua, ropa según el clima, algo extra'),
          ],
        },
        { titulo: 'Notas y reflexiones', campos: [libre(3)] },
        {
          titulo: 'Cierre',
          campos: [linea('Lo mejor del día'), linea('Quedó pendiente'), linea('Semilla para mañana')],
        },
      ],
    },
    pasado: {
      titulo: 'Recuento de un día',
      cuando: 'Para un día que se quedó sin registro. Se llena en un par de minutos.',
      secciones: [
        {
          guia: 'Unas palabras bastan. Lo que no recuerdes, déjalo en blanco.',
          campos: [linea('Fecha'), linea('Lugar')],
        },
        { titulo: 'Qué hice', campos: [libre(3)] },
        {
          titulo: 'Lo que queda de ese día',
          campos: [linea('Con quién estuve'), linea('Lo mejor del día'), linea('Algo que quiero retomar')],
        },
      ],
    },
  },

  semana: {
    ahora: {
      titulo: 'Mi semana',
      cuando: 'Va bien en un momento tranquilo, el domingo o el lunes.',
      secciones: [
        { guia: 'Haz diez respiraciones conscientes.', campos: [linea('Semana del'), linea('Al')] },
        {
          titulo: 'La semana que termina',
          campos: [
            linea('En pocas palabras'),
            linea('Mis mayores satisfacciones'),
            linea('Lo que me costó'),
            linea('Lo que me llevo para esta semana'),
          ],
        },
        {
          titulo: 'Lo importante de esta semana',
          campos: [casillas(3, 'Trabajo o estudios'), casillas(3, 'Casa y trámites')],
        },
        {
          titulo: 'Lo que quiero nutrir',
          guia: 'Cuerpo, amistades, familia, proyectos personales, creatividad.',
          campos: [casillas(3)],
        },
        { titulo: 'Para anticipar', guia: 'Citas y fechas límite de las próximas semanas.', campos: [libre(2)] },
        { titulo: 'Mi frase para la semana', campos: [libre(1)] },
      ],
    },
    pasado: {
      titulo: 'Recuento de una semana',
      cuando: 'También sirve cuando faltan varios días: una frase por día y listo.',
      secciones: [
        { campos: [linea('Semana del'), linea('Al')] },
        {
          titulo: 'Una frase por día',
          guia: 'Respira, cierra los ojos y visualiza cada día. Si alguno no aparece, sáltalo.',
          campos: ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map((d) => linea(d)),
        },
        {
          titulo: 'Lo que queda de esa semana',
          campos: [linea('Lo mejor'), linea('Algo que quiero retomar')],
        },
      ],
    },
  },

  mes: {
    ahora: {
      titulo: 'Mi mes',
      cuando: 'Va bien en un rato con calma, a finales o a principios de mes.',
      secciones: [
        { guia: 'Haz diez respiraciones largas y profundas.', campos: [linea('Mes'), linea('Fecha de hoy')] },
        {
          titulo: 'El mes que termina',
          campos: [
            linea('Mi mayor satisfacción'),
            linea('Lo que más energía me costó'),
            linea('Lo que aprendí de mí'),
          ],
        },
        {
          titulo: 'Lo que sigue pendiente',
          guia: 'Revisa la lista del mes pasado y trae solo lo que todavía importa.',
          campos: [casillas(3)],
        },
        {
          titulo: 'Para este mes',
          campos: [
            casillas(3, 'Trabajo o estudios'),
            casillas(3, 'Trámites'),
            casillas(3, 'Casa y vida personal'),
            casillas(2, 'Sin prisa'),
          ],
        },
        { titulo: 'Fechas importantes', campos: [libre(3)] },
        { titulo: 'Mi frase para el mes', campos: [libre(1)] },
      ],
    },
    pasado: {
      titulo: 'Recuento de un mes',
      cuando: 'Para recuperar el hilo sin reconstruirlo todo. Tus fotos y mensajes pueden ayudarte a recordar.',
      secciones: [
        { guia: 'No hace falta recordarlo todo.', campos: [linea('Mes'), linea('En pocas palabras')] },
        { titulo: 'Tres momentos que recuerdo', campos: [libre(3)] },
        {
          titulo: 'Lo que queda de ese mes',
          campos: [
            linea('Personas importantes'),
            linea('Lo que me costó'),
            linea('Lo que aprendí'),
            linea('Algo que quiero retomar'),
          ],
        },
      ],
    },
  },
}

// Aparte de los periodos: para acompañar el entrenamiento. No distingue momentos.
const ejercicio = (titulo: string): Seccion => ({
  titulo,
  campos: [
    linea('Cuál'),
    linea('Ajustes'),
    linea('Resultado'),
    linea('Cómo lo sentí', 'fácil, en su punto o demasiado'),
  ],
})
export const EJERCICIOS_HOY: Plantilla = {
  titulo: 'Mis ejercicios de hoy',
  cuando: 'Elige tus ejercicios antes de entrenar y completa cada uno al terminarlo. Con uno ya es suficiente.',
  secciones: [
    {
      titulo: 'Antes de empezar',
      campos: [
        linea('Fecha'),
        linea('Tiempo que tengo'),
        linea('Energía', 'baja, media o alta'),
        linea('Hoy me apetece algo', 'tranquilo, exigente o al límite'),
      ],
    },
    ejercicio('Primer ejercicio'),
    ejercicio('Segundo ejercicio'),
    ejercicio('Tercer ejercicio'),
    { titulo: 'Cierre', campos: [linea('Algo que noté'), linea('La próxima vez cambiaré', 'una sola cosa')] },
  ],
}

/** Texto listo para pegar en una aplicación de notas, simple o con formato Markdown. */
export function aTexto(p: Plantilla, markdown: boolean): string {
  const renglones: string[] = [markdown ? `# ${p.titulo}` : p.titulo.toUpperCase()]
  for (const s of p.secciones) {
    renglones.push('')
    if (s.titulo) renglones.push(markdown ? `## ${s.titulo}` : s.titulo.toUpperCase())
    if (s.guia) renglones.push(markdown ? `> ${s.guia}` : `(${s.guia})`)
    if (markdown && (s.titulo || s.guia)) renglones.push('')
    for (const c of s.campos) {
      if (c.tipo === 'linea') {
        const pista = c.pista ? ` (${c.pista})` : ''
        renglones.push(markdown ? `- **${c.etiqueta}**${pista}: ` : `${c.etiqueta}${pista}: `)
      } else if (c.tipo === 'casillas') {
        if (c.etiqueta) renglones.push(...(markdown ? ['', `**${c.etiqueta}**`, ''] : [`${c.etiqueta}:`]))
        for (let i = 0; i < c.n; i++) renglones.push(markdown ? '- [ ] ' : '☐ ')
      } else {
        for (let i = 0; i < c.n; i++) renglones.push('- ')
      }
    }
  }
  return renglones.join('\n').replace(/\n{3,}/g, '\n\n') + '\n'
}
