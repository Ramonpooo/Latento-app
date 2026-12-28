// Textos de «Cómo entrenar». Para cambiar los consejos, editar solo este archivo.
// Los nombres entre comillas son los de los ajustes, tal como se ven en cada ejercicio.

export const TIEMPOS: { tiempo: string; plan: string }[] = [
  { tiempo: '5 minutos', plan: 'Un ejercicio' },
  { tiempo: '10 minutos', plan: 'Dos ejercicios distintos' },
  { tiempo: '20 minutos', plan: 'Tres o cuatro, con una pausa a la mitad' },
]

export const SENSACIONES: { sensacion: string; consejo: string }[] = [
  { sensacion: 'Me sobró atención', consejo: 'Súbelo un poco.' },
  { sensacion: 'Me costó, pero seguí el hilo', consejo: 'Ahí está bien. Quédate unos días.' },
  { sensacion: 'Me perdí o me agobié', consejo: 'Bájalo un poco. También es entrenar.' },
]

// Por id de ejercicio (ver ejercicios.ts).
export const AJUSTES: Record<string, { suave: string; reto: string }> = {
  lectura: { suave: 'Baja la «Velocidad».', reto: 'Sube la «Velocidad», o elige un texto más complejo.' },
  'lectura-libre': { suave: 'Elige un texto más corto o más sencillo.', reto: 'Elige un texto más largo o más complejo.' },
  'todos-menos-uno': { suave: 'Más segundos en «Ritmo», o menos «Duración».', reto: 'Menos segundos en «Ritmo», o más «Duración».' },
  'color-palabra': { suave: 'Menos colores y «Tiempo para responder» sin límite.', reto: 'Acorta el «Tiempo para responder».' },
  schulte: { suave: 'Una tabla más pequeña.', reto: 'Una tabla más grande, o que los números encontrados sigan igual.' },
  'schulte-alternante': { suave: 'Una tabla más pequeña.', reto: 'Una tabla más grande, o que una serie suba y otra baje.' },
  'memoria-numeros': { suave: 'Una cifra menos.', reto: 'Una cifra más, o responde al revés.' },
  'memoria-patrones': { suave: 'Un cuadrado encendido menos.', reto: 'Un cuadrado más, o más espera antes de responder.' },
  'pasos-atras': { suave: 'Un paso atrás y más segundos en «Ritmo».', reto: 'Un paso más.' },
  cocina: { suave: 'Menos fogones, o «Sin receta».', reto: 'Un fogón más, o más ingredientes por plato.' },
}
