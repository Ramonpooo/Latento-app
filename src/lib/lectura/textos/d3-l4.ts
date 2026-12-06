import type { Texto } from './tipos'

// Dificultad 3 · Longitud 4. Historia inventada.
export const texto: Texto = {
  id: 'd3-l4',
  dificultad: 3,
  longitud: 4,
  titulo: 'El correo de palomas de Arenal',
  cuerpo: `Quien visite hoy el puerto de Arenal encontrará, en lo alto del antiguo edificio de aduanas, un palomar de madera pintado de blanco que parece demasiado grande para un simple adorno. No lo es. Durante cuarenta y seis años, entre 1871 y 1917, aquel palomar fue la sede de la Compañía de Correo Aéreo de Arenal, una empresa que, mucho antes de que existieran los aviones, ya entregaba mensajes por el aire.

La idea surgió de una necesidad muy concreta. Arenal era entonces un puerto próspero pero aislado: la ciudad más cercana con telégrafo, San Esteban, estaba a ochenta y cinco kilómetros, al otro lado de una sierra que en invierno quedaba cortada por la nieve. Los comerciantes del puerto recibían noticias sobre los precios del algodón y del café con días de retraso, y esa demora les hacía perder dinero frente a sus competidores. Cuando un barco llegaba con mercancía, nadie sabía si convenía venderla de inmediato o esperar a que subieran los precios.

Fue un joven contable, Dámaso Ferrer, quien propuso la solución. Ferrer había criado palomas desde niño y sabía algo que muchos ignoraban: una paloma mensajera, liberada lejos de casa, regresa a su palomar con una precisión asombrosa, aunque no sepa ir a ningún otro sitio. Por eso el sistema funcionaba en un solo sentido. Para enviar mensajes desde San Esteban hasta Arenal, había que criar las palomas en Arenal, transportarlas en jaulas hasta San Esteban y soltarlas allí con los mensajes atados a una pata.

Los comerciantes, escépticos al principio, aceptaron financiar una prueba. En marzo de 1871, Ferrer envió doce palomas en una diligencia hasta la oficina de telégrafos de San Esteban. Un empleado recibió por telégrafo los precios de la bolsa de la capital, los copió en papel de seda con letra diminuta, enrolló cada mensaje dentro de un tubo de aluminio del tamaño de un dedal y soltó las aves. La primera llegó al palomar de Arenal una hora y cuarenta minutos después. La diligencia, por comparación, tardaba dos días y medio.

El éxito fue inmediato. En pocos meses la compañía contaba con doscientas palomas y un servicio regular: cada martes y cada viernes, una diligencia llevaba jaulas llenas hacia San Esteban, y cada día, a media mañana, las aves regresaban con la información fresca. Para evitar pérdidas, cada mensaje se enviaba por duplicado con dos palomas distintas, soltadas con diez minutos de diferencia. Si llegaban ambas, el segundo papel se archivaba; si llegaba solo una, el mensaje se daba igualmente por recibido.

No todo eran precios de mercancías. Con el tiempo, el correo de palomas empezó a transportar también mensajes privados, a un precio considerable: una peseta por cada diez palabras, cuando el jornal de un estibador del puerto apenas alcanzaba las tres pesetas. Los archivos de la compañía, que se conservan casi completos, incluyen anuncios de nacimientos, órdenes de compra, una petición de matrimonio y hasta un aviso de que un barco cargado de naranjas se había hundido frente a la costa, enviado con tal urgencia que el remitente no tuvo tiempo de firmar.

El episodio más célebre ocurrió en enero de 1889. Una epidemia de difteria se extendió por los barrios bajos del puerto, y el único suero disponible se encontraba en el hospital de San Esteban. La sierra estaba completamente cerrada por la nieve. El médico del puerto no podía pedir ayuda con una paloma, porque, como se recordará, las aves solo volaban hacia Arenal. Confió entonces su carta a un viajero que logró cruzar a pie por un paso secundario, llevando consigo una jaula con tres palomas del palomar del puerto. Cuando la carta llegó a San Esteban, el hospital no pudo enviar el suero por el aire, pero sí la respuesta: indicaciones precisas para preparar un tratamiento provisional y la ruta exacta por la que una expedición de rescate llegaría tres días después. Las indicaciones, según el informe del propio médico, salvaron a decenas de niños.

La paloma que trajo aquella respuesta se llamaba Centinela. Era una hembra de plumaje gris azulado que, según los registros, realizó doscientos treinta y un vuelos en nueve años de servicio sin extraviarse ni una sola vez. Tras su muerte, la compañía la hizo disecar, y hoy se exhibe en una vitrina del museo del puerto, junto a un tubo de aluminio y el cuaderno donde se anotaba la hora exacta de cada llegada.

La decadencia comenzó en 1905, cuando por fin se tendió una línea telegráfica entre San Esteban y Arenal. Durante algunos años las palomas siguieron utilizándose como respaldo, porque las tormentas derribaban con frecuencia los postes del telégrafo en la sierra. Pero el último gran cliente, una casa exportadora de café, canceló su contrato en 1916, y al año siguiente la compañía cerró definitivamente. Ferrer, ya anciano, liberó a las últimas cuarenta palomas desde la terraza de la aduana. Cuentan que, como no tenían otro lugar al que volver, siguieron durmiendo en el palomar durante años.

En 1998 el ayuntamiento restauró el palomar y lo incorporó al museo. Cada mes de marzo, en recuerdo del primer vuelo, un club de colombófilos suelta un grupo de palomas desde San Esteban. Ninguna lleva ya precios del algodón, pero los visitantes esperan en la terraza con el reloj en la mano, y casi siempre la primera llega en algo menos de dos horas, como en 1871.`,
  preguntas: [
    {
      enunciado: '¿Cuántos años funcionó la Compañía de Correo Aéreo de Arenal?',
      opciones: ['Treinta y cuatro', 'Cuarenta y uno', 'Cuarenta y seis', 'Ochenta y cinco'],
      correcta: 2,
    },
    {
      enunciado: '¿Por qué las noticias tardaban tanto en llegar a Arenal?',
      opciones: [
        'Porque no había periódicos en la ciudad',
        'Porque el telégrafo más cercano estaba a 85 km, tras una sierra que se cerraba en invierno',
        'Porque los barcos llegaban una vez al mes',
        'Porque el correo estaba prohibido en el puerto',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Por qué el sistema funcionaba en un solo sentido?',
      opciones: [
        'Porque las palomas solo saben regresar a su propio palomar',
        'Porque el viento siempre soplaba hacia Arenal',
        'Porque en San Esteban no había palomar',
        'Porque los comerciantes solo querían recibir noticias',
      ],
      correcta: 0,
    },
    {
      enunciado: '¿Cuánto tardó la primera paloma de la prueba de 1871?',
      opciones: ['Cuarenta minutos', 'Una hora y cuarenta minutos', 'Dos horas y media', 'Dos días y medio'],
      correcta: 1,
    },
    {
      enunciado: '¿Para qué se enviaba cada mensaje con dos palomas?',
      opciones: [
        'Para que llegara más rápido',
        'Para tener una copia para el archivo y otra para el cliente',
        'Para evitar que se perdiera si una paloma no llegaba',
        'Porque el mensaje no cabía en un solo tubo',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Cuánto costaba enviar un mensaje privado?',
      opciones: [
        'Una peseta por mensaje',
        'Una peseta por cada diez palabras',
        'Tres pesetas por cada diez palabras',
        'Era gratuito para los vecinos',
      ],
      correcta: 1,
    },
    {
      enunciado: 'En la epidemia de 1889, ¿cómo llegó el mensaje del médico a San Esteban?',
      opciones: [
        'Con una paloma que voló hasta San Esteban',
        'Por telégrafo',
        'Con un viajero que cruzó a pie por un paso secundario',
        'En un barco que rodeó la costa',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Qué trajo de vuelta la paloma Centinela en 1889?',
      opciones: [
        'El suero contra la difteria',
        'Indicaciones para un tratamiento provisional y la ruta del rescate',
        'Una lista de médicos disponibles',
        'La noticia de que la sierra estaba abierta',
      ],
      correcta: 1,
    },
    {
      enunciado: '¿Qué acontecimiento de 1905 inició la decadencia de la compañía?',
      opciones: [
        'La muerte de Centinela',
        'La llegada del ferrocarril',
        'Una línea telegráfica entre San Esteban y Arenal',
        'La quiebra de la casa exportadora de café',
      ],
      correcta: 2,
    },
    {
      enunciado: '¿Por qué las últimas palomas siguieron durmiendo en el palomar tras ser liberadas?',
      opciones: [
        'Porque Ferrer seguía dándoles de comer allí',
        'Porque no tenían otro lugar al que volver',
        'Porque estaban demasiado viejas para volar',
        'Porque el museo las retuvo',
      ],
      correcta: 1,
    },
  ],
}
