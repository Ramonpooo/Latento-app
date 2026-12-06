// Motor del ejercicio de Lectura: cortar el texto en líneas y medir tiempos.

export const PALABRAS_MAX = 10
export const PPM_MIN = 50
export const PPM_MAX = 1000

export const palabrasDe = (texto: string) => texto.split(/\s+/).filter(Boolean)

/** Segundos que se muestra una línea de `n` palabras a `ppm` palabras por minuto. */
export const intervalo = (n: number, ppm: number) => (n * 60) / ppm

/** Todas las líneas posibles con `n` palabras por línea (para calcular el tamaño de letra). */
export function lineas(palabras: string[], n: number): string[] {
  const out: string[] = []
  for (let i = 0; i < palabras.length; i += n) out.push(palabras.slice(i, i + n).join(' '))
  return out
}

/**
 * Tamaño de letra (px) para que la línea más larga del texto quepa en `ancho` px.
 * Así el tamaño no cambia de una línea a otra mientras se lee.
 */
export function tamanoQueCabe(textoLineas: string[], fuente: string, ancho: number, max: number): number {
  const ctx = document.createElement('canvas').getContext('2d')!
  ctx.font = `100px ${fuente}`
  const masLarga = Math.max(...textoLineas.map((l) => ctx.measureText(l).width))
  return Math.min(max, (100 * ancho) / masLarga)
}

export const mmss = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`
