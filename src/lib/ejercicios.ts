// Catálogo de ejercicios del menú.
//
// Para añadir, quitar o renombrar un ejercicio basta con editar esta lista.
// Los nombres siguen el documento de fundamentos (sin números: decisión de Ramón, 6 dic)
// (../ManifiestoYfundamentos/RefuerzoCognitivo/refuerzo-cognitivo.tex).
// `imagen`: ruta a una imagen en public/ (sin imagen: se muestra el espacio reservado).
// `capacidades`: capacidades que trabaja el ejercicio; se muestran como iconos (ver CAPACIDADES).
// `disponible`: false = el cuadro aparece, pero lleva a la pantalla "en construcción".

// Las capacidades no son ejercicios: son las etiquetas de los ejercicios.
// Son las cuatro latencias (atención) y, aparte, la memoria de trabajo.
// Iconos de las latencias: los mismos que la ficha del sitio (sitio-web/assets/iconos/).
export type Capacidad = 'focalizada' | 'sostenida' | 'alternante' | 'dividida' | 'memoria'

// El orden de esta lista es el orden de la leyenda y de las etiquetas.
export const CAPACIDADES: { id: Capacidad; nombre: string; leyenda: string; icono: string }[] = [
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
  {
    id: 'memoria', nombre: 'Memoria de trabajo', icono: 'imagenes/memoria-trabajo.svg',
    leyenda: 'Retener información en la mente y trabajar con ella.',
  },
]

export interface Ejercicio {
  id: string
  nombre: string
  imagen?: string
  capacidades?: Capacidad[]
  disponible: boolean
}

// Ejercicio destacado, arriba del menú.
export const RESPIRACION: Ejercicio = {
  id: 'respiracion',
  nombre: 'Laterespiración',
  capacidades: ['sostenida'],
  disponible: true,
}

// Segunda actividad sugerida al inicio de la sesión, debajo de Laterespiración.
// No es un ejercicio y por eso no lleva capacidades. Nombre provisional (antes, Latendario).
export const LIBRETA: Ejercicio = {
  id: 'libreta',
  nombre: 'Tu libreta',
  imagen: 'imagenes/libreta.svg',
  disponible: true,
}

export const EJERCICIOS: Ejercicio[] = [
  {
    id: 'lectura', nombre: 'Lectura a velocidad impuesta', imagen: 'imagenes/lectura-impuesta.svg',
    capacidades: ['focalizada', 'sostenida'], disponible: true,
  },
  {
    id: 'lectura-libre', nombre: 'Lectura a tu ritmo', imagen: 'imagenes/lectura-libre.svg',
    capacidades: ['focalizada', 'sostenida'], disponible: true,
  },
  {
    id: 'todos-menos-uno', nombre: 'Todos menos el 3', imagen: 'imagenes/todos-menos-uno.svg',
    capacidades: ['sostenida'], disponible: true,
  },
  {
    id: 'color-palabra', nombre: 'Color o palabra', imagen: 'imagenes/color-palabra.svg',
    capacidades: ['focalizada'], disponible: true,
  },
  {
    id: 'schulte', nombre: 'Tabla de Schulte', imagen: 'imagenes/schulte.svg',
    capacidades: ['focalizada'], disponible: true,
  },
  {
    id: 'schulte-alternante', nombre: 'Tabla de Schulte alternante', imagen: 'imagenes/schulte-alternante.svg',
    capacidades: ['alternante'], disponible: true,
  },
  {
    id: 'memoria-numeros', nombre: 'Memoria de números', imagen: 'imagenes/memoria-numeros.svg',
    capacidades: ['memoria'], disponible: true,
  },
  {
    id: 'memoria-patrones', nombre: 'Memoria de patrones', imagen: 'imagenes/memoria-patrones.svg',
    capacidades: ['memoria'], disponible: true,
  },
  {
    id: 'pasos-atras', nombre: 'Pasos atrás', imagen: 'imagenes/pasos-atras.svg',
    capacidades: ['memoria'], disponible: true,
  },
  {
    id: 'cocina', nombre: 'La cocina', imagen: 'imagenes/cocina.svg',
    capacidades: ['dividida'], disponible: true,
  },
]

export const buscar = (id: string) =>
  id === RESPIRACION.id ? RESPIRACION : EJERCICIOS.find((e) => e.id === id)
