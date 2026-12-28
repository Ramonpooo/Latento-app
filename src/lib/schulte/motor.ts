// Motor de las tablas de Schulte: niveles, secuencias y colocación de las fichas.

export type Modo = 'clasica' | 'alternante'
export type Distractores = 'ninguno' | 'colores' | 'todo'

export interface Ajustes {
  lado: number                // tabla de lado × lado
  apagar: boolean             // los números encontrados se apagan
  descendente: boolean        // clásica: del mayor al menor
  distractores: Distractores  // clásica
  opuestas: boolean           // alternante: los azules suben y los naranjas bajan
}

export const LADO_MIN = 3
export const LADO_MAX = 7

const BASE: Ajustes = { lado: 4, apagar: true, descendente: false, distractores: 'ninguno', opuestas: false }

// Los cuatro niveles de cada ejercicio. Para cambiar la dificultad, editar aquí.
export const NIVELES: Record<Modo, Ajustes[]> = {
  clasica: [
    { ...BASE },
    { ...BASE, lado: 5 },
    { ...BASE, lado: 5, apagar: false, distractores: 'colores' },
    { ...BASE, lado: 6, apagar: false, descendente: true, distractores: 'todo' },
  ],
  alternante: [
    { ...BASE },
    { ...BASE, lado: 5 },
    { ...BASE, lado: 5, apagar: false, opuestas: true },
    { ...BASE, lado: 7, apagar: false, opuestas: true },
  ],
}

// Nivel (1–4) que corresponde a unos ajustes, o 0 si son personalizados.
export const nivelDe = (modo: Modo, a: Ajustes) =>
  NIVELES[modo].findIndex((n) => (Object.keys(n) as (keyof Ajustes)[]).every((k) => n[k] === a[k])) + 1

export interface Ficha {
  valor: number
  serie: 0 | 1   // alternante: 0 = azul, 1 = naranja. Clásica: siempre 0.
}

export interface Bloque {
  nombre: string
  instruccion: string
  secuencia: Ficha[]   // las fichas en el orden en que hay que tocarlas
}

const rango = (n: number, baja: boolean) =>
  Array.from({ length: n }, (_, i) => (baja ? n - i : i + 1))

export function crearBloques(modo: Modo, a: Ajustes, medirCoste: boolean): Bloque[] {
  const total = a.lado * a.lado
  if (modo === 'clasica') {
    return [{
      nombre: 'Tabla',
      instruccion: a.descendente
        ? `Toca los números en orden, del ${total} al 1.`
        : `Toca los números en orden, del 1 al ${total}.`,
      secuencia: rango(total, a.descendente).map((valor) => ({ valor, serie: 0 })),
    }]
  }

  // Si el total es impar, los azules (que empiezan) tienen uno más.
  const nA = Math.ceil(total / 2)
  const nB = total - nA
  const A: Ficha[] = rango(nA, false).map((valor) => ({ valor, serie: 0 }))
  const B: Ficha[] = rango(nB, a.opuestas).map((valor) => ({ valor, serie: 1 }))
  const [b1, b2] = [B[0].valor, B[nB - 1].valor]

  const alternando: Bloque = {
    nombre: 'Alternando',
    instruccion:
      `Alterna los colores: 1 azul, ${b1} naranja, 2 azul, ${B[1].valor} naranja… ` +
      `Los azules van del 1 al ${nA}; los naranjas, del ${b1} al ${b2}.`,
    secuencia: A.flatMap((f, i) => (B[i] ? [f, B[i]] : [f])),
  }
  // Tabla de referencia: las mismas fichas, sin alternar. Al tener el mismo número de toques
  // y de fichas que se van apagando, la diferencia de tiempo es el coste de cambio.
  const porSeries: Bloque = {
    nombre: 'Por series',
    instruccion: `Primero todos los azules, del 1 al ${nA}. Después todos los naranjas, del ${b1} al ${b2}.`,
    secuencia: [...A, ...B],
  }
  return medirCoste ? [porSeries, alternando] : [alternando]
}

export interface Celda {
  ficha: Ficha
  paso: number     // posición de la ficha en la secuencia
  color: number    // distractores: color (0..4), o -1
  escala: number
  giro: number     // grados; nunca tanto como para confundir 6 y 9
}

export function crearTabla(secuencia: Ficha[], distractores: Distractores): Celda[] {
  const celdas = secuencia.map((ficha, paso) => ({
    ficha,
    paso,
    color: distractores === 'ninguno' ? -1 : Math.floor(Math.random() * 5),
    escala: distractores === 'todo' ? 0.6 + Math.random() * 0.7 : 1,
    giro: distractores === 'todo' ? Math.random() * 70 - 35 : 0,
  }))
  // Fisher-Yates
  for (let i = celdas.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[celdas[i], celdas[j]] = [celdas[j], celdas[i]]
  }
  return celdas
}

export const suma = (v: number[]) => v.reduce((a, b) => a + b, 0)
export const seg = (s: number, d = 1) => `${s.toFixed(d).replace('.', ',')} s`
