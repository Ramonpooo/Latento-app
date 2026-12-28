// Catálogo de ejercicios del menú.
//
// Para añadir, quitar o renombrar un ejercicio basta con editar esta lista.
// Los nombres siguen el documento de fundamentos (sin números: decisión de Ramón, 6 dic)
// (../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.tex).
// `imagen`: ruta a una imagen en public/ (sin imagen: se muestra el espacio reservado).
// `latencias`: capacidades que trabaja el ejercicio; se muestran como iconos (ver LATENCIAS).
// `disponible`: false = el cuadro aparece, pero lleva a la pantalla "en construcción".

// Las cuatro latencias no son ejercicios: son las etiquetas de los ejercicios.
// Iconos: los mismos que la ficha del sitio (sitio-web/assets/iconos/).
export type Latencia = 'focalizada' | 'sostenida' | 'alternante' | 'dividida'

// El orden de esta lista es el orden de la leyenda y de las etiquetas.
export const LATENCIAS: { id: Latencia; nombre: string; leyenda: string; icono: string }[] = [
  {
    id: 'focalizada', nombre: 'Latención focalizada', icono: 'imagenes/atencion-focalizada.svg',
    leyenda: 'Mantener un único foco a pesar de los estímulos que compiten por tu atención.',
  },
  {
    id: 'sostenida', nombre: 'Latención sostenida', icono: 'imagenes/atencion-sostenida.svg',
    leyenda: 'Mantener la atención en el tiempo.',
  },
  {
    id: 'alternante', nombre: 'Latención alternante', icono: 'imagenes/atencion-alternante.svg',
    leyenda: 'Cambiar de una tarea a otra sin perder el hilo.',
  },
  {
    id: 'dividida', nombre: 'Latención dividida', icono: 'imagenes/atencion-dividida.svg',
    leyenda: 'Mantener una atención global en varias tareas a la vez.',
  },
]

export interface Ejercicio {
  id: string
  nombre: string
  imagen?: string
  latencias?: Latencia[]
  disponible: boolean
}

// Ejercicio destacado, arriba del menú.
export const RESPIRACION: Ejercicio = {
  id: 'respiracion',
  nombre: 'Laterespiración',
  latencias: ['sostenida'],
  disponible: true,
}

export const EJERCICIOS: Ejercicio[] = [
  {
    id: 'lectura', nombre: 'Lectura a velocidad impuesta', imagen: 'imagenes/lectura.jpg',
    latencias: ['focalizada', 'sostenida'], disponible: true,
  },
  {
    id: 'lectura-libre', nombre: 'Lectura a tu ritmo', imagen: 'imagenes/lectura.jpg',
    latencias: ['focalizada', 'sostenida'], disponible: true,
  },
  {
    id: 'schulte', nombre: 'Tabla de Schulte', imagen: 'imagenes/schulte.svg',
    latencias: ['focalizada'], disponible: true,
  },
  {
    id: 'schulte-alternante', nombre: 'Tabla de Schulte alternante', imagen: 'imagenes/schulte-alternante.svg',
    latencias: ['alternante'], disponible: true,
  },
  { id: 'movimiento', nombre: 'Movimiento consciente', disponible: false },
  { id: 'matematicas', nombre: 'Cognición y matemáticas', disponible: false },
]

export const buscar = (id: string) =>
  id === RESPIRACION.id ? RESPIRACION : EJERCICIOS.find((e) => e.id === id)
