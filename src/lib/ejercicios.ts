// Catálogo de ejercicios del menú.
//
// Para añadir, quitar o renombrar un ejercicio basta con editar esta lista.
// Los nombres siguen el documento de fundamentos (sin números: decisión de Ramón, 6 dic)
// (../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.tex).
// `imagen`: ruta a una imagen en public/ (sin imagen: se muestra el espacio reservado).
// Iconos de atención: los mismos que la ficha del sitio (sitio-web/assets/iconos/).
// `disponible`: false = el cuadro aparece, pero lleva a la pantalla "en construcción".

export interface Ejercicio {
  id: string
  nombre: string
  imagen?: string
  disponible: boolean
}

// Ejercicio destacado, arriba del menú.
export const RESPIRACION: Ejercicio = {
  id: 'respiracion',
  nombre: 'Laterespiración',
  disponible: true,
}

export const EJERCICIOS: Ejercicio[] = [
  { id: 'lectura', nombre: 'Lectura', imagen: 'imagenes/lectura.jpg', disponible: true },
  { id: 'lectura-libre', nombre: 'Lectura a tu ritmo', imagen: 'imagenes/lectura.jpg', disponible: true },
  { id: 'latencion-dividida', nombre: 'Latención dividida', imagen: 'imagenes/atencion-dividida.svg', disponible: false },
  { id: 'latencion-sostenida', nombre: 'Latención sostenida', imagen: 'imagenes/atencion-sostenida.svg', disponible: false },
  { id: 'latencion-focalizada', nombre: 'Latención focalizada', imagen: 'imagenes/atencion-focalizada.svg', disponible: false },
  { id: 'latencion-alternante', nombre: 'Latención alternante', imagen: 'imagenes/atencion-alternante.svg', disponible: false },
  { id: 'movimiento', nombre: 'Movimiento consciente', disponible: false },
  { id: 'matematicas', nombre: 'Cognición y matemáticas', disponible: false },
]

export const buscar = (id: string) =>
  id === RESPIRACION.id ? RESPIRACION : EJERCICIOS.find((e) => e.id === id)
