// Motor de La cocina: ajustes, tiempos de cada plato y estado de los fogones.
// Los tiempos `t` son segundos activos de partida (sin contar pausas).

import type { Detalles } from './recetas'

export type IdIngrediente = 'sal' | 'pimienta' | 'hierbas' | 'curry' | 'ajo' | 'comino' | 'limon'
export const INGREDIENTES: { id: IdIngrediente; nombre: string }[] = [
  { id: 'sal', nombre: 'Sal' },
  { id: 'pimienta', nombre: 'Pimienta' },
  { id: 'hierbas', nombre: 'Hierbas finas' },
  { id: 'curry', nombre: 'Curry' },
  { id: 'ajo', nombre: 'Ajo' },
  { id: 'comino', nombre: 'Comino' },
  { id: 'limon', nombre: 'Limón' },
]

export type ModoReceta = 'no' | 'leida' | 'escuchada' | 'ambas'

export interface Ajustes {
  fogones: number
  coccion: number      // segundos hasta que un plato está en su punto
  margen: number       // segundos que se mantiene en su punto antes de quemarse
  distintos: boolean   // cada plato tarda un tiempo diferente
  claras: boolean      // un anillo muestra el avance; si no, solo color y vapor
  sonido: boolean
  duracion: number     // segundos de partida (solo sin receta: con ella, dura lo que la receta)
  sazon: number        // ingredientes que pide cada plato (0 = sin sazonar)
  frascos: number      // ingredientes disponibles en el estante (nunca menos que `sazon`)
  receta: ModoReceta
  detalles: Detalles
  idReceta: string
  ppm: number          // velocidad de la receta, en palabras por minuto
  porLinea: number     // palabras por línea
  preguntas: number
}

export const FOGONES_MAX = 8
// Valores que recorren los controles deslizantes (en segundos).
export const COCCIONES = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 30, 45, 60]
export const MARGENES = [0.5, 0.75, 1, 1.5, 2, 3, 4, 5, 7, 10, 15, 20]
export const PPM_RECETA = { min: 30, max: 300 }
export const DURACIONES = [30, 60, 90, 120, 180, 300, 420, 600]

export const INICIALES: Ajustes = {
  fogones: 3, coccion: 20, margen: 7, distintos: true, claras: true, sonido: true, duracion: 60,
  sazon: 2, frascos: 7, receta: 'leida', detalles: 1, idReceta: 'pastel', ppm: 80, porLinea: 5, preguntas: 5,
}

export type Salida = 'punto' | 'crudo' | 'quemado'
export type Estado = 'crudo' | 'punto' | 'quemado'

export interface Fogon {
  inicio: number            // instante en que el plato entró al fuego
  coccion: number           // lo que tarda este plato en estar en su punto
  salida: Salida | null     // cómo acabó el plato, mientras se muestra el aviso
  hasta: number             // instante en que entra el plato siguiente
  cuenta: Record<Salida, number>
  faltan: IdIngrediente[]   // lo que aún pide este plato
  calidad: number           // calidad (0..1) del último plato que salió
  suma: number              // suma de calidades de todos sus platos
}

// Cuánto se ve el resultado de un plato antes de que entre el siguiente.
const AVISO: Record<Salida, number> = { punto: 0.7, crudo: 0.7, quemado: 1.5 }

const tiempoPlato = (a: Ajustes) => a.coccion * (a.distintos ? 0.6 + Math.random() * 0.9 : 1)

// Fisher-Yates
function mezclar<T>(v: T[]): T[] {
  for (let i = v.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[v[i], v[j]] = [v[j], v[i]]
  }
  return v
}

// Los frascos del estante: los primeros de la lista.
export const estanteDe = (a: Ajustes) => INGREDIENTES.slice(0, a.frascos)
const pedirSazon = (a: Ajustes) => mezclar(estanteDe(a).map((x) => x.id)).slice(0, a.sazon)

export function crearCocina(a: Ajustes): Fogon[] {
  // Los primeros platos entran con distinto avance, para que no salgan todos a la vez.
  // Si hay que sazonar, el avance es menor, para que dé tiempo.
  const tope = a.sazon ? 0.5 : 0.8
  const avances = mezclar(Array.from({ length: a.fogones }, (_, i) => (tope * i) / a.fogones))
  return avances.map((avance) => {
    const coccion = tiempoPlato(a)
    return { inicio: -avance * coccion, coccion, salida: null, hasta: 0, cuenta: { punto: 0, crudo: 0, quemado: 0 },
      faltan: pedirSazon(a), calidad: 0, suma: 0 }
  })
}

export function estadoDe(f: Fogon, t: number, margen: number): Estado {
  const s = t - f.inicio
  return s < f.coccion ? 'crudo' : s < f.coccion + margen ? 'punto' : 'quemado'
}

// Solo cuenta lo que sale en su punto, en proporción a los ingredientes que lleva.
function sacar(f: Fogon, salida: Salida, t: number, a: Ajustes) {
  f.calidad = salida !== 'punto' ? 0 : a.sazon ? 1 - f.faltan.length / a.sazon : 1
  f.suma += f.calidad
  f.salida = salida
  f.hasta = t + AVISO[salida]
  f.cuenta[salida]++
}

// Avanza la cocina hasta el instante t: quema lo que se pasó y pone platos nuevos.
export function avanzar(cocina: Fogon[], t: number, a: Ajustes) {
  for (const f of cocina) {
    if (f.salida) {
      if (t >= f.hasta) { f.salida = null; f.inicio = t; f.coccion = tiempoPlato(a); f.faltan = pedirSazon(a) }
    } else if (estadoDe(f, t, a.margen) === 'quemado') sacar(f, 'quemado', t, a)
  }
}

// Retira el plato. Devuelve los segundos que llevaba en su punto, o null si no lo estaba.
export function retirar(f: Fogon, t: number, a: Ajustes): number | null {
  if (f.salida) return null
  const estado = estadoDe(f, t, a.margen)
  sacar(f, estado, t, a)
  return estado === 'punto' ? t - f.inicio - f.coccion : null
}

// Añade un ingrediente. Devuelve false si el plato no lo pedía o ya lo tenía.
export function sazonar(f: Fogon, id: IdIngrediente): boolean {
  if (!f.faltan.includes(id)) return false
  f.faltan = f.faltan.filter((x) => x !== id)
  return true
}

// Número de columnas con el que los fogones quedan más grandes en ancho × alto.
export function columnas(n: number, ancho: number, alto: number): number {
  let mejor = 1
  let lado = 0
  for (let c = 1; c <= n; c++) {
    const l = Math.min(ancho / c, alto / Math.ceil(n / c))
    if (l > lado) { lado = l; mejor = c }
  }
  return mejor
}

export const seg = (s: number, d?: number) => `${(d === undefined ? String(s) : s.toFixed(d)).replace('.', ',')} s`
export const duracionTexto = (s: number) =>
  s < 60 ? `${s} s` : `${Math.floor(s / 60)} min${s % 60 ? ` ${s % 60} s` : ''}`
