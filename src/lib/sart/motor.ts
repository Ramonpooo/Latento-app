// Motor de «Todos menos el 3» (tarea SART: tocar con cada dígito, menos con uno).

export interface Ajustes {
  prohibido: number     // 1..9
  cada: number          // orden al azar: el prohibido sale 1 de cada `cada` dígitos
  ritmo: number         // segundos entre un dígito y el siguiente
  visible: number       // segundos que se ve cada dígito (Infinity = todo el intervalo)
  secuencia: boolean    // 1, 2, 3… en vez de al azar
  variable: boolean     // el tamaño del dígito cambia
  minutos: number
  aviso: boolean        // avisar de los errores durante la sesión
}

// Valores que recorren los controles deslizantes.
export const CADA = [20, 15, 12, 9, 7, 5, 4, 3]   // de raro a frecuente
export const RITMOS = [0.6, 0.8, 1, 1.2, 1.5, 2, 2.5, 3, 4]
export const VISIBLES = [0.1, 0.15, 0.25, 0.4, 0.6, 1, 1.5, 2, Infinity]
export const MINUTOS = [1, 2, 3, 4, 5, 7, 10, 15]

export const INICIALES: Ajustes = {
  prohibido: 3, cada: 9, ritmo: 1.2, visible: 0.25, secuencia: false, variable: true, minutos: 3, aviso: false,
}

export interface Ensayo {
  digito: number
  escala: number        // tamaño relativo del dígito
  rt: number | null     // segundos hasta el toque; null = no se tocó
}

const azar = (n: number) => Math.floor(Math.random() * n)
const ESCALAS = [0.45, 0.6, 0.75, 0.9, 1]

function digitos(a: Ajustes, n: number): number[] {
  if (a.secuencia) return Array.from({ length: n }, (_, i) => (i % 9) + 1)
  // Un prohibido en cada bloque de `cada` dígitos, en un lugar al azar; nunca dos seguidos ni el primero.
  const lugares = new Set<number>()
  let ultimo = -1
  for (let b = 0; b + a.cada <= n; b += a.cada) {
    let i = b + azar(a.cada)
    while (i <= ultimo + 1) i++
    lugares.add(i)
    ultimo = i
  }
  const otros = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter((d) => d !== a.prohibido)
  const v: number[] = []
  for (let i = 0; i < n; i++) {
    if (lugares.has(i)) { v.push(a.prohibido); continue }
    // Sin repetir el anterior, para que siempre se note el cambio.
    const posibles = otros.filter((d) => d !== v[i - 1])
    v.push(posibles[azar(posibles.length)])
  }
  return v
}

export function crearSesion(a: Ajustes): Ensayo[] {
  const n = Math.round((a.minutos * 60) / a.ritmo)
  return digitos(a, n).map((digito) => ({ digito, escala: a.variable ? ESCALAS[azar(ESCALAS.length)] : 1, rt: null }))
}

/**
 * Anota un toque a los `rt` segundos de aparecer el ensayo `i`. Un toque casi inmediato (< 0,1 s) no
 * puede responder al dígito que acaba de salir: si el anterior quedó sin respuesta, es suyo.
 */
export function anotar(s: Ensayo[], i: number, rt: number, a: Ajustes) {
  const previo = s[i - 1]
  if (rt < 0.1 && previo && previo.rt === null && previo.digito !== a.prohibido) previo.rt = a.ritmo + rt
  else if (s[i].rt === null) s[i].rt = rt
}

export type Tipo = 'bien' | 'frenado' | 'escapado' | 'omitido'
export const tipoDe = (e: Ensayo, prohibido: number): Tipo =>
  e.digito === prohibido ? (e.rt === null ? 'frenado' : 'escapado') : e.rt === null ? 'omitido' : 'bien'

export function resumen(s: Ensayo[], prohibido: number) {
  const n: Record<Tipo, number> = { bien: 0, frenado: 0, escapado: 0, omitido: 0 }
  const rts: number[] = []
  for (const e of s) {
    const tipo = tipoDe(e, prohibido)
    n[tipo]++
    if (tipo === 'bien') rts.push(e.rt!)
  }
  const media = rts.length ? rts.reduce((x, y) => x + y, 0) / rts.length : null
  // Desviación estándar muestral de los tiempos de respuesta correctos.
  const variacion = media !== null && rts.length > 1
    ? Math.sqrt(rts.reduce((x, r) => x + (r - media) ** 2, 0) / (rts.length - 1))
    : null
  return { ...n, media, variacion }
}

export const seg = (s: number, d?: number) => `${(d === undefined ? String(s) : s.toFixed(d)).replace('.', ',')} s`
export const mmss = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`
