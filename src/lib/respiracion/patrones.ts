// Motor de Laterespiración: patrones respiratorios y cálculo del estado en el tiempo.
//
// Un patrón es una lista de fases. Cada fase lleva el "llenado" (0 = vacío, 1 = lleno)
// desde un valor a otro durante `dur` segundos. Las animaciones solo necesitan `v`.

export type TipoFase = 'inhala' | 'inhala-mas' | 'sosten' | 'exhala'

export interface Fase {
  tipo: TipoFase
  dur: number    // segundos
  desde: number  // llenado inicial (0..1)
  hasta: number  // llenado final (0..1)
}

export interface Patron {
  id: string
  nombre: string
  descripcion: string
  fases: Fase[]
}

export const PATRONES: Patron[] = [
  {
    id: '4-6',
    nombre: 'Calma 4 · 6',
    descripcion: 'Inhala 4 tiempos, exhala 6. Exhalación larga para bajar la activación.',
    fases: [
      { tipo: 'inhala', dur: 4, desde: 0, hasta: 1 },
      { tipo: 'exhala', dur: 6, desde: 1, hasta: 0 },
    ],
  },
  {
    id: '5-5',
    nombre: 'Coherencia 5 · 5',
    descripcion: 'Seis respiraciones por minuto, inhalación y exhalación iguales.',
    fases: [
      { tipo: 'inhala', dur: 5, desde: 0, hasta: 1 },
      { tipo: 'exhala', dur: 5, desde: 1, hasta: 0 },
    ],
  },
  {
    id: 'suspiro',
    nombre: 'Suspiro cíclico',
    descripcion: 'Doble inhalación por la nariz y exhalación larga por la boca. Ideal como bisagra.',
    fases: [
      { tipo: 'inhala', dur: 2.5, desde: 0, hasta: 0.78 },
      { tipo: 'inhala-mas', dur: 1, desde: 0.78, hasta: 1 },
      { tipo: 'exhala', dur: 6, desde: 1, hasta: 0 },
    ],
  },
]

export const ETIQUETAS: Record<TipoFase, string> = {
  inhala: 'Inhala',
  'inhala-mas': 'Un poco más',
  sosten: 'Sostén',
  exhala: 'Exhala',
}

/** Curva suave tipo seno: arranca y termina despacio, como una respiración real. */
export const suave = (p: number) => 0.5 - 0.5 * Math.cos(Math.PI * p)

export interface Estado {
  fase: Fase
  indiceFase: number
  progreso: number   // 0..1 dentro de la fase
  v: number          // llenado actual 0..1 (ya suavizado)
  restante: number   // segundos que quedan de la fase
  ciclo: number      // número de ciclo, desde 1
}

export function duracionCiclo(patron: Patron): number {
  return patron.fases.reduce((s, f) => s + f.dur, 0)
}

/** Estado de la respiración `t` segundos después de empezar. */
export function estadoEn(patron: Patron, t: number): Estado {
  const total = duracionCiclo(patron)
  const ciclo = Math.floor(t / total) + 1
  let resto = t % total
  for (let i = 0; i < patron.fases.length; i++) {
    const fase = patron.fases[i]
    if (resto < fase.dur || i === patron.fases.length - 1) {
      const progreso = Math.min(resto / fase.dur, 1)
      const v = fase.desde + (fase.hasta - fase.desde) * suave(progreso)
      return { fase, indiceFase: i, progreso, v, restante: fase.dur - resto, ciclo }
    }
    resto -= fase.dur
  }
  throw new Error('patrón vacío')
}
