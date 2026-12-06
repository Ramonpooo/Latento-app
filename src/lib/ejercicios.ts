// Catálogo de ejercicios del menú.
//
// Para añadir, quitar o renombrar un ejercicio basta con editar esta lista.
// Los nombres y números siguen el documento de fundamentos
// (../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.tex).
// `imagen`: ruta a una imagen en public/ (vacía por ahora: se muestra el espacio reservado).
// `disponible`: false = el cuadro aparece, pero lleva a la pantalla "en construcción".

export interface Ejercicio {
  id: string
  numero?: string
  nombre: string
  imagen?: string
  disponible: boolean
}

// Ejercicio destacado, arriba del menú.
export const RESPIRACION: Ejercicio = {
  id: 'respiracion',
  numero: '0',
  nombre: 'Laterespiración',
  disponible: true,
}

export const EJERCICIOS: Ejercicio[] = [
  { id: 'lectura', numero: '00', nombre: 'Lectura', disponible: true },
  { id: 'lectura-libre', numero: '00', nombre: 'Lectura a tu ritmo', disponible: true },
  { id: 'latencion-dividida', numero: '1', nombre: 'Latención dividida', disponible: false },
  { id: 'latencion-sostenida', numero: '2', nombre: 'Latención sostenida', disponible: false },
  { id: 'latencion-cambiante', numero: '3', nombre: 'Latención cambiante', disponible: false },
  { id: 'movimiento', numero: '4', nombre: 'Movimiento consciente', disponible: false },
  { id: 'matematicas', numero: '5', nombre: 'Cognición y matemáticas', disponible: false },
]

export const buscar = (id: string) =>
  id === RESPIRACION.id ? RESPIRACION : EJERCICIOS.find((e) => e.id === id)
