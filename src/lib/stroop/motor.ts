// Motor de «Color o palabra» (tarea Stroop): palabras de colores escritas en tinta de otro color.

export type IdColor = 'rojo' | 'azul' | 'amarillo' | 'verde' | 'morado' | 'naranja'
// Pensados para fondo oscuro. Los tres primeros son los más fáciles de distinguir con daltonismo.
export const COLORES: { id: IdColor; hex: string }[] = [
  { id: 'rojo', hex: '#ff4b4b' },
  { id: 'azul', hex: '#4d8dff' },
  { id: 'amarillo', hex: '#ffd93b' },
  { id: 'verde', hex: '#35c463' },
  { id: 'morado', hex: '#c07bff' },
  { id: 'naranja', hex: '#ff9433' },
]

export interface Ajustes {
  regla: 'color' | 'palabra'       // a qué hay que responder
  colores: number                  // 2..6
  conflicto: number                // % de palabras cuya tinta no coincide
  botones: 'palabras' | 'colores'
  limite: number                   // segundos para responder (Infinity = sin límite)
  cantidad: number
  aviso: boolean
}

export const LIMITES = [0.8, 1, 1.5, 2, 3, 4, 5, 8, Infinity]
export const CANTIDADES = [10, 20, 30, 40, 60, 80, 100, 150]
export const INICIALES: Ajustes = {
  regla: 'color', colores: 4, conflicto: 50, botones: 'palabras', limite: Infinity, cantidad: 30, aviso: false,
}

export interface Ensayo {
  palabra: IdColor
  tinta: IdColor
  respuesta: IdColor | null
  rt: number | null       // segundos
}

const azar = (n: number) => Math.floor(Math.random() * n)

export function crearSesion(a: Ajustes): Ensayo[] {
  const ids = COLORES.slice(0, a.colores).map((c) => c.id)
  const nConflicto = Math.round((a.cantidad * a.conflicto) / 100)
  const conflicto = Array.from({ length: a.cantidad }, (_, i) => i < nConflicto)
  for (let i = conflicto.length - 1; i > 0; i--) {
    const j = azar(i + 1)
    ;[conflicto[i], conflicto[j]] = [conflicto[j], conflicto[i]]
  }
  const s: Ensayo[] = []
  for (const c of conflicto) {
    // Con tres colores o más, la tinta cambia siempre de una palabra a la siguiente.
    const tintas = ids.length > 2 ? ids.filter((x) => x !== s.at(-1)?.tinta) : ids
    const tinta = tintas[azar(tintas.length)]
    const otras = ids.filter((x) => x !== tinta)
    s.push({ palabra: c ? otras[azar(otras.length)] : tinta, tinta, respuesta: null, rt: null })
  }
  return s
}

export const correcta = (e: Ensayo, a: Ajustes) => (a.regla === 'color' ? e.tinta : e.palabra)

export function resumen(s: Ensayo[], a: Ajustes) {
  const grupo = (v: Ensayo[]) => {
    const bien = v.filter((e) => e.respuesta === correcta(e, a))
    return {
      total: v.length,
      bien: bien.length,
      sin: v.filter((e) => e.respuesta === null).length,
      media: bien.length ? bien.reduce((x, e) => x + e.rt!, 0) / bien.length : null,
    }
  }
  const iguales = grupo(s.filter((e) => e.palabra === e.tinta))
  const distintas = grupo(s.filter((e) => e.palabra !== e.tinta))
  return {
    todo: grupo(s), iguales, distintas,
    // Coste de interferencia: cuánto más se tarda cuando palabra y tinta no coinciden.
    coste: iguales.media !== null && distintas.media !== null ? distintas.media - iguales.media : null,
  }
}

export const seg = (s: number, d?: number) => `${(d === undefined ? String(s) : s.toFixed(d)).replace('.', ',')} s`
