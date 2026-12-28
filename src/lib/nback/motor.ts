// Motor de «Pasos atrás» (tarea N-Back): detectar si lo que se ve es igual a lo de N pasos antes.

export type Canal = 'posicion' | 'letra'
export type Modo = Canal | 'ambas'

export interface Ajustes {
  pasos: number           // N
  modo: Modo
  ritmo: number           // segundos entre un elemento y el siguiente
  visible: number         // segundos que se ve (Infinity = todo el intervalo)
  cantidad: number        // elementos que se pueden responder (se añaden N al principio)
  coincidencias: number   // % de esos elementos que coinciden, en cada canal
  aviso: boolean
}

export const PASOS_MAX = 6
export const RITMOS = [1, 1.5, 2, 2.5, 3, 4, 5, 7, 10]
export const VISIBLES = [0.2, 0.5, 1, 1.5, 2, 3, Infinity]
export const CANTIDADES = [10, 15, 20, 30, 40, 60, 80, 100]
export const COINCIDENCIAS = [10, 20, 30, 40, 50]
export const LETRAS = ['C', 'F', 'H', 'K', 'M', 'P', 'R', 'T']
export const INICIALES: Ajustes = {
  pasos: 1, modo: 'posicion', ritmo: 2.5, visible: 0.5, cantidad: 20, coincidencias: 30, aviso: false,
}

export const canalesDe = (m: Modo): Canal[] => (m === 'ambas' ? ['posicion', 'letra'] : [m])

export interface Paso {
  valor: Record<Canal, number>        // casilla 0..8 · índice de letra
  coincide: Record<Canal, boolean>
  tocado: Record<Canal, boolean>
}

const azar = (n: number) => Math.floor(Math.random() * n)

function canal(a: Ajustes, opciones: number) {
  const n = a.pasos + a.cantidad
  const quedan = Array.from({ length: a.cantidad }, (_, i) => i + a.pasos)
  const elegidos = new Set<number>()
  const k = Math.round((a.cantidad * a.coincidencias) / 100)
  while (elegidos.size < k) elegidos.add(quedan.splice(azar(quedan.length), 1)[0])
  const v: number[] = []
  for (let i = 0; i < n; i++) {
    if (elegidos.has(i)) { v.push(v[i - a.pasos]); continue }
    let x = azar(opciones)
    while (i >= a.pasos && x === v[i - a.pasos]) x = azar(opciones)
    v.push(x)
  }
  return { v, elegidos }
}

export function crearSesion(a: Ajustes): Paso[] {
  const p = canal(a, 9)
  const l = canal(a, LETRAS.length)
  return p.v.map((_, i) => ({
    valor: { posicion: p.v[i], letra: l.v[i] },
    coincide: { posicion: p.elegidos.has(i), letra: l.elegidos.has(i) },
    tocado: { posicion: false, letra: false },
  }))
}

export function resumen(s: Paso[], c: Canal, pasos: number) {
  const v = s.slice(pasos)
  const si = v.filter((x) => x.coincide[c])
  const no = v.filter((x) => !x.coincide[c])
  return {
    coincidencias: si.length,
    detectadas: si.filter((x) => x.tocado[c]).length,
    otras: no.length,
    falsas: no.filter((x) => x.tocado[c]).length,
  }
}

export const seg = (s: number) => `${String(s).replace('.', ',')} s`
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
