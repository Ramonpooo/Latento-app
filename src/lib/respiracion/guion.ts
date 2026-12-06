// Guion de Laterespiración (especificación de Ramón, 6 dic 2026).
//
//  1. Lleva la atención a tus fosas nasales
//  2. Siente el aire que entra
//  3. Siente el aire que sale
//     Aparecen las ondas · Mantén la mirada en las ondas
//  4–10. Diez respiraciones guiadas por las ondas (encima, una a una: Mantente atento. Tranquilo.
//        Muy atento. Muy tranquilo.):
//        «Inhala · siente el aire que entra» / «Exhala · siente el aire que sale»
//  11. Cierra los ojos y repite las diez respiraciones (un tono suave guía; campanita al terminar)
//  12. ¿Lograste mantenerte en las sensaciones o estuviste pensando? (escala 1–5)
//  13. ¿Quieres volverlo a intentar?
//
// Los pasos 1–11 forman una línea de tiempo. Su duración depende del ritmo elegido:
// `respiracion` = segundos de una respiración completa (inhalar = exhalar = la mitad).

export const RESPIRACIONES = 10

/** Palabras sobre las ondas: aparecen una a una, una por respiración, y vuelven a empezar. */
export const PALABRAS = ['Mantente atento.', 'Tranquilo.', 'Muy atento.', 'Muy tranquilo.']
export const RITMO_LENTO = 14   // segundos por respiración
export const RITMO_RAPIDO = 6
export const RITMO_INICIAL = 10

/** Curva suave tipo seno: arranca y termina despacio, como una respiración real. */
const suave = (p: number) => 0.5 - 0.5 * Math.cos(Math.PI * p)

export interface Paso {
  dur: number
  texto: string
  sub?: string
  ondas: boolean               // ¿se ven las ondas?
  ojos: 'abiertos' | 'cerrados'
  sonido: boolean              // ¿el tono sigue la respiración?
  respiracion?: number         // 1..10 en las respiraciones guiadas
  llenado: (p: number) => number // llenado de las ondas según el progreso 0..1 del paso
  alEmpezar?: 'campana'
}

const quieto = () => 0

function respiraciones(mitad: number, ojos: Paso['ojos']): Paso[] {
  const pasos: Paso[] = []
  for (let k = 1; k <= RESPIRACIONES; k++) {
    pasos.push({
      dur: mitad, texto: 'Inhala', sub: 'siente el aire que entra',
      ondas: true, ojos, sonido: ojos === 'cerrados', respiracion: k, llenado: suave,
    })
    pasos.push({
      dur: mitad, texto: 'Exhala', sub: 'siente el aire que sale',
      ondas: true, ojos, sonido: ojos === 'cerrados', respiracion: k, llenado: (p) => 1 - suave(p),
    })
  }
  return pasos
}

export function crearGuion(respiracion: number): Paso[] {
  const mitad = respiracion / 2
  return [
    { dur: 6, texto: 'Lleva la atención a tus fosas nasales', ondas: false, ojos: 'abiertos', sonido: false, llenado: quieto },
    { dur: Math.max(mitad, 4), texto: 'Siente el aire que entra', ondas: false, ojos: 'abiertos', sonido: false, llenado: quieto },
    { dur: Math.max(mitad, 4), texto: 'Siente el aire que sale', ondas: false, ojos: 'abiertos', sonido: false, llenado: quieto },
    { dur: 5, texto: 'Mantén la mirada en las ondas', ondas: true, ojos: 'abiertos', sonido: false, llenado: quieto },
    ...respiraciones(mitad, 'abiertos'),
    {
      dur: 8, texto: 'Cierra los ojos y repite las diez respiraciones',
      sub: 'Un sonido suave te guiará. Una campanita te avisará al terminar.',
      ondas: true, ojos: 'abiertos', sonido: false, llenado: quieto,
    },
    ...respiraciones(mitad, 'cerrados'),
    { dur: 4, texto: 'Puedes abrir los ojos', ondas: true, ojos: 'abiertos', sonido: false, llenado: quieto, alEmpezar: 'campana' },
  ]
}

export interface Momento {
  indice: number   // paso actual (=== guion.length al terminar)
  paso: Paso | undefined
  progreso: number // 0..1 dentro del paso
  v: number        // llenado de las ondas
}

/** Dónde estamos `t` segundos después de empezar. */
export function momentoEn(guion: Paso[], t: number): Momento {
  let resto = t
  for (let i = 0; i < guion.length; i++) {
    const paso = guion[i]
    if (resto < paso.dur) {
      const progreso = resto / paso.dur
      return { indice: i, paso, progreso, v: paso.llenado(progreso) }
    }
    resto -= paso.dur
  }
  return { indice: guion.length, paso: undefined, progreso: 1, v: 0 }
}

/** Llenado de unas ondas que respiran solas (vista previa del ritmo). */
export const llenadoLibre = (t: number, respiracion: number) => {
  const p = (t % respiracion) / respiracion
  return p < 0.5 ? suave(p * 2) : 1 - suave((p - 0.5) * 2)
}
