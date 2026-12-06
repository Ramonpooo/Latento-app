import type { Texto } from './tipos'

// Dificultad 1 · Longitud 3. Historia inventada.
export const texto: Texto = {
  id: 'd1-l3',
  dificultad: 1,
  longitud: 3,
  titulo: 'El tren del valle Alto',
  cuerpo: `El valle Alto está rodeado de montañas. Antes de que llegara el tren, para ir del valle a la ciudad había que caminar dos días por un camino de piedras. Las familias bajaban a vender queso, lana y manzanas, y volvían muy cansadas.

En 1909 se terminó la vía del tren. Era una vía estrecha, de apenas un metro de ancho, porque las curvas de la montaña eran muy cerradas. El tren tenía una locomotora de vapor de color verde oscuro y tres vagones de madera. Lo llamaron «el Trenecito», aunque era bastante fuerte.

El viaje completo duraba cuatro horas y media. El tren paraba en doce estaciones. La más alta se llamaba Puerto Frío y estaba a mil ochocientos metros de altura. Allí el tren se detenía veinte minutos para cargar agua, y los viajeros bajaban a tomar un chocolate caliente en una cantina pequeña.

En 1931 llegó una nueva conductora, Rosa Méndez. Era la primera mujer que conducía un tren en toda la región. Tenía treinta y dos años y había aprendido el oficio con su padre, que también fue maquinista. Al principio algunos viajeros no querían subir. Pocas semanas después, todos decían que con Rosa el tren nunca llegaba tarde.

Rosa conocía cada curva de la vía. Sabía dónde había que ir despacio y dónde se podía acelerar un poco. En el invierno, cuando la niebla tapaba las montañas, tocaba el silbato tres veces antes de cada túnel. Así avisaba a los pastores que cruzaban la vía con sus ovejas.

El invierno de 1947 fue el más duro que se recuerda. Cayó tanta nieve que la vía quedó enterrada cerca de Puerto Frío. El tren se quedó atrapado con cuarenta y seis pasajeros. Rosa organizó a todos: los hombres y las mujeres más fuertes quitaban nieve con palas, y los demás cuidaban a los niños en el vagón más caliente. Tardaron dos días en abrir el camino. Ningún pasajero se enfermó, y la cantina de Puerto Frío les regaló chocolate durante todo ese tiempo.

Rosa condujo el Trenecito durante veintiocho años. Cuando se jubiló, en 1959, los vecinos del valle le regalaron una campana de bronce con su nombre grabado.

En 1974 el tren dejó de funcionar. Se construyó una carretera, y los autobuses hacían el viaje en solo dos horas. La locomotora verde se quedó guardada en un almacén durante mucho tiempo, cubierta de polvo.

El último viaje fue un domingo de octubre. Ese día el tren iba lleno. Subieron familias enteras, maestros con sus alumnos y muchas personas mayores que habían viajado en él toda su vida. Algunos llevaban fotografías antiguas. Otros llevaban comida para compartir. En cada una de las doce estaciones, los vecinos esperaban en el andén con flores y pañuelos. En Puerto Frío, la cantina repartió chocolate gratis por última vez. Cuando el tren llegó a la ciudad, el conductor tocó el silbato tres veces, muy despacio. Mucha gente lloró. Un niño preguntó a su abuelo por qué estaban tristes, si el autobús era más rápido. El abuelo le respondió que el autobús llegaba antes, pero que el tren llegaba mejor.

En 2003, un grupo de voluntarios decidió repararla. Trabajaron los fines de semana durante cinco años. Cambiaron piezas, pintaron los vagones y limpiaron once kilómetros de vía. En 2008 el Trenecito volvió a funcionar, aunque ahora solo hace un pequeño recorrido turístico entre la estación del valle y Puerto Frío.

Cada verano lo usan unas veinte mil personas. En la estación del valle hay un pequeño museo. Allí se pueden ver fotografías antiguas, el uniforme de Rosa y la campana de bronce. Antes de cada salida, el conductor toca el silbato tres veces, como hacía ella.`,
  preguntas: [
    {
      enunciado: '¿Cuánto se tardaba en ir a pie del valle a la ciudad antes del tren?',
      opciones: ['Medio día', 'Un día', 'Dos días', 'Una semana'],
      correcta: 2,
    },
    {
      enunciado: '¿En qué año se terminó la vía del tren?',
      opciones: ['1899', '1909', '1931', '1947'],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué la vía era tan estrecha?',
      opciones: [
        'Porque no había dinero',
        'Porque las curvas de la montaña eran muy cerradas',
        'Porque el tren era de juguete',
        'Porque había mucha nieve',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿En cuántas estaciones paraba el tren?',
      opciones: ['Seis', 'Nueve', 'Doce', 'Veinte'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué tomaban los viajeros en Puerto Frío?',
      opciones: ['Café', 'Té de montaña', 'Chocolate caliente', 'Sopa'],
      correcta: 2,
    },
    {
      enunciado: '¿Quién enseñó el oficio a Rosa Méndez?',
      opciones: ['Su madre', 'Su padre', 'Su abuelo', 'Un maquinista de la ciudad'],
      correcta: 1,
    },
    {
      enunciado: '¿Para qué tocaba Rosa el silbato tres veces antes de cada túnel?',
      opciones: [
        'Para saludar a la cantina',
        'Para avisar a los pastores que cruzaban con sus ovejas',
        'Para despertar a los pasajeros',
        'Para anunciar la llegada a la ciudad',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos pasajeros quedaron atrapados en la nevada de 1947?',
      opciones: ['Veintiocho', 'Treinta y dos', 'Cuarenta y seis', 'Sesenta'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué le regalaron los vecinos a Rosa cuando se jubiló?',
      opciones: ['Un reloj de oro', 'Una campana de bronce', 'Un silbato de plata', 'Un cuadro del tren'],
      correcta: 1,
    },
    {
      enunciado: '¿En qué año volvió a funcionar el Trenecito?',
      opciones: ['1974', '2003', '2008', '2013'],
      correcta: 2,
    },
  ],
}
