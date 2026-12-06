import type { Texto } from './tipos'

// Dificultad 2 · Longitud 2. Historia inventada.
export const texto: Texto = {
  id: 'd2-l2',
  dificultad: 2,
  longitud: 2,
  titulo: 'El vuelo del Albatros',
  cuerpo: `En el verano de 1897, tres viajeros intentaron cruzar en globo la cordillera de Sierra Blanca, una barrera de montañas que separaba dos regiones sin ningún camino directo entre ellas. Por tierra, el viaje rodeando la sierra duraba once días. Ellos querían hacerlo en uno.

El globo se llamaba Albatros. Lo había diseñado Ignacio Salaverría, un profesor de física de cuarenta y cuatro años, con la ayuda de su sobrina Teresa, que tenía diecinueve y sabía leer los mapas mejor que nadie. El tercer viajero era Matías Llorente, un fotógrafo que llevaba una cámara de placas de cristal y un trípode que pesaba casi tanto como él.

La tela del globo estaba hecha con seda barnizada, cosida en ciento veinte franjas de color crema y azul. Para llenarlo se usaron más de dos mil metros cúbicos de gas, que tardaron toda una noche en entrar. La barquilla, de mimbre, medía apenas dos metros por lado.

Despegaron el 14 de julio a las cinco y media de la mañana, desde una explanada junto al río. Durante las primeras horas todo salió bien: el viento los llevó hacia el sur, como esperaban, y subieron hasta los tres mil doscientos metros. Matías tomó veintiséis fotografías de los picos nevados, las primeras que se hicieron desde el aire en toda la región.

Al mediodía el viento cambió de dirección y empezó a empujarlos de vuelta. Teresa calculó que, si seguían así, se quedarían sin gas sobre las montañas. Ignacio decidió soltar lastre para subir más y buscar otra corriente. A cuatro mil metros encontraron un viento favorable, pero el frío era tan intenso que el agua de las cantimploras se congeló.

A las siete y cuarto de la tarde, el Albatros aterrizó en un campo de trigo al otro lado de la sierra. El dueño del campo, que nunca había visto un globo, pensó al principio que era una nube que se había caído.

El viaje había durado trece horas y cuarenta y cinco minutos. De las veintiséis fotografías, solo dieciocho sobrevivieron al aterrizaje. Hoy se conservan en el archivo de la ciudad, junto con el cuaderno de Teresa, en el que anotó cada cambio de viento con la hora exacta.`,
  preguntas: [
    {
      enunciado: '¿En qué año ocurrió el vuelo del Albatros?',
      opciones: ['1879', '1897', '1907', '1914'],
      correcta: 1,
    },
    {
      enunciado: '¿Cuántos días duraba el viaje por tierra rodeando la sierra?',
      opciones: ['Cinco', 'Siete', 'Once', 'Catorce'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué relación tenía Teresa con Ignacio Salaverría?',
      opciones: ['Era su hija', 'Era su sobrina', 'Era su alumna', 'Era su esposa'],
      correcta: 1,
    },
    {
      enunciado: '¿En cuántas franjas estaba cosida la tela del globo?',
      opciones: ['Veintiséis', 'Sesenta', 'Ciento veinte', 'Doscientas'],
      correcta: 2,
    },
    {
      enunciado: '¿A qué hora despegaron?',
      opciones: [
        'A las cinco y media de la mañana',
        'A las siete y cuarto de la mañana',
        'Al mediodía',
        'A las cinco y media de la tarde',
      ],
      correcta: 0,
    },
    {
      enunciado: '¿Cuántas fotografías tomó Matías durante el vuelo?',
      opciones: ['Dieciocho', 'Veintiséis', 'Treinta y dos', 'Cuarenta'],
      correcta: 1,
    },
    {
      enunciado: '¿Qué hizo Ignacio cuando el viento cambió de dirección?',
      opciones: [
        'Bajó para aterrizar',
        'Soltó lastre para subir y buscar otra corriente',
        'Dejó salir gas del globo',
        'Volvió al punto de partida',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué pasó con el agua de las cantimploras a cuatro mil metros?',
      opciones: ['Se evaporó', 'Se derramó', 'Se congeló', 'Se terminó'],
      correcta: 2,
    },
    {
      enunciado: '¿Qué pensó el dueño del campo al ver el globo?',
      opciones: [
        'Que era un pájaro gigante',
        'Que era una nube que se había caído',
        'Que era una tienda de circo',
        'Que eran soldados enemigos',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Cuánto duró el viaje?',
      opciones: [
        'Once horas',
        'Trece horas y cuarenta y cinco minutos',
        'Catorce horas y quince minutos',
        'Un día y medio',
      ],
      correcta: 1,
    },
  ],
}
