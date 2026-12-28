// Motor de Memoria de números: límites de los ajustes, número al azar y corrección.

export type Orden = 'igual' | 'reves' | 'creciente'

export interface Ajustes {
  cifras: number
  porCifra: boolean   // false = el número entero a la vez; true = una cifra tras otra
  tiempo: number      // segundos en pantalla (del número entero, o de cada cifra)
  espera: number      // segundos de pantalla vacía antes de responder
  orden: Orden
}

export const CIFRAS_MAX = 30
// Valores que recorren los controles deslizantes (en segundos).
export const TIEMPOS = [0.1, 0.2, 0.3, 0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 7, 10, 15, 20, 30, 45, 60]
export const ESPERAS = [0, 1, 2, 3, 5, 10, 15, 20, 30, 45, 60]
// Pausa entre cifra y cifra cuando aparecen una a una.
export const HUECO = 0.25

export const INICIALES: Ajustes = { cifras: 5, porCifra: false, tiempo: 3, espera: 0, orden: 'igual' }

// Número al azar: no empieza por 0 y no repite la misma cifra dos veces seguidas.
export function crearNumero(cifras: number): string {
  let s = ''
  while (s.length < cifras) {
    const c = String(Math.floor(Math.random() * 10))
    if (c === s.at(-1) || (s === '' && c === '0')) continue
    s += c
  }
  return s
}

export function respuestaCorrecta(numero: string, orden: Orden): string {
  if (orden === 'reves') return [...numero].reverse().join('')
  if (orden === 'creciente') return [...numero].sort().join('')
  return numero
}

export const enSuSitio = (respuesta: string, correcta: string) =>
  [...correcta].filter((c, i) => respuesta[i] === c).length

export const seg = (s: number) => `${String(s).replace('.', ',')} s`
