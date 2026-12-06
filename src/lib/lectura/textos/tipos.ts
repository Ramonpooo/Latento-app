export type Nivel = 1 | 2 | 3 | 4

export interface Pregunta {
  enunciado: string
  opciones: string[]
  correcta: number // índice en `opciones`
}

export interface Texto {
  id: string          // 'd<dificultad>-l<longitud>'
  dificultad: Nivel
  longitud: Nivel
  titulo: string
  cuerpo: string      // párrafos separados por una línea en blanco
  preguntas: Pregunta[]
}
