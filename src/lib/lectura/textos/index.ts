// Banco de textos del ejercicio de Lectura: 4 dificultades × 4 longitudes = 16 textos.
//
// Todas las historias son INVENTADAS (personas, lugares, fechas y cifras): solo sirven
// para entrenar la lectura y la retención. Cada texto lleva 10 preguntas de opción múltiple.
//
// Criterios de dificultad (al escribir textos nuevos, seguir estos mismos):
//  1 · Sencilla   frases cortas, vocabulario cotidiano, relato en orden; preguntas literales.
//  2 · Media      frases más largas, más cifras y nombres; preguntas literales y de orden.
//  3 · Alta       vocabulario rico, subordinadas, saltos en el tiempo; algunas preguntas de causa e inferencia.
//  4 · Muy alta   sintaxis compleja, vocabulario culto o técnico, datos parecidos entre sí;
//                 varias preguntas de inferencia y distractores finos.
// Longitudes objetivo: 1 ≈ 200, 2 ≈ 400, 3 ≈ 600, 4 ≈ 1000 palabras (±15 %).

import type { Nivel, Texto } from './tipos'
import { texto as d1l1 } from './d1-l1'
import { texto as d1l2 } from './d1-l2'
import { texto as d1l3 } from './d1-l3'
import { texto as d1l4 } from './d1-l4'
import { texto as d2l1 } from './d2-l1'
import { texto as d2l2 } from './d2-l2'
import { texto as d2l3 } from './d2-l3'
import { texto as d2l4 } from './d2-l4'
import { texto as d3l1 } from './d3-l1'
import { texto as d3l2 } from './d3-l2'
import { texto as d3l3 } from './d3-l3'
import { texto as d3l4 } from './d3-l4'
import { texto as d4l1 } from './d4-l1'
import { texto as d4l2 } from './d4-l2'
import { texto as d4l3 } from './d4-l3'
import { texto as d4l4 } from './d4-l4'

export type { Nivel, Texto, Pregunta } from './tipos'

export const BANCO: Texto[] = [
  d1l1, d1l2, d1l3, d1l4,
  d2l1, d2l2, d2l3, d2l4,
  d3l1, d3l2, d3l3, d3l4,
  d4l1, d4l2, d4l3, d4l4,
]

export const DIFICULTADES = [
  { nombre: 'Dificultad 1', descripcion: 'sencilla' },
  { nombre: 'Dificultad 2', descripcion: 'media' },
  { nombre: 'Dificultad 3', descripcion: 'alta' },
  { nombre: 'Dificultad 4', descripcion: 'muy alta' },
]

export const LONGITUDES = [
  { nombre: 'Longitud 1', descripcion: 'corta (≈ 200 palabras)' },
  { nombre: 'Longitud 2', descripcion: 'media (≈ 400 palabras)' },
  { nombre: 'Longitud 3', descripcion: 'larga (≈ 600 palabras)' },
  { nombre: 'Longitud 4', descripcion: 'muy larga (≈ 1000 palabras)' },
]

export const buscarTexto = (dificultad: Nivel, longitud: Nivel): Texto =>
  BANCO.find((t) => t.dificultad === dificultad && t.longitud === longitud)!
